import { createServerClient } from '@supabase/ssr'
import { NextResponse, type NextRequest } from 'next/server'
import { isAllowedEmail } from '@/lib/admin'
import { RATE_LIMITS, overRateLimit } from '@/lib/rate-limit'
import {
  evaluateAccess,
  trialEndsAtFromNow,
  type BillingProfile,
} from '@/lib/subscription'

// Session gate for the dashboard.
//
// Everything under the (dashboard) route group requires a Supabase session; the
// public marketing pages and the customer-facing share links stay completely
// untouched. The (dashboard) group is invisible in URLs, so the paths are listed
// explicitly below rather than inferred.

/** Pages under app/(dashboard). Kept in sync with the folders in that group. */
const PROTECTED_PAGES = [
  '/ai-agents',
  '/ai-audit-maker',
  '/aktiva-klienter',
  '/booked-meetings',
  '/bos',
  '/clients',
  '/cold-call',
  '/community',
  '/crm',
  '/dashboard',
  '/kop-minuter',
  '/lead-finder',
  '/marknadsfor',
  '/master-demo',
  '/nummer',
  '/profile',
  '/proposals',
  '/review-automation',
  '/rostval',
  '/skicka-betalningar',
  '/speed-to-lead',
  '/utbildning',
]

// API routes only ever called from dashboard pages. These are the ones that
// spend money or reach into the account — Anthropic and Google Places credits,
// ElevenLabs voice imports, and Twilio number purchases — so leaving them open
// while gating the UI would only hide the problem, not fix it.
//
// Deliberately NOT listed, because non-dashboard callers depend on them:
//   /api/public-agent/*        public share links (/prova, /master)
//   /api/loopr-demo/voice      the voice demo on the public /om-loopr page
//   /api/twilio/incoming-call  Twilio's webhook for live inbound calls
//   /api/webhooks/[token]      inbound call data, authenticated by its own token
//   /api/46elks/[token]/incoming-call
//                              46elks voice_start for the Swedish number,
//                              authenticated by an unguessable token + their
//                              documented IPs (lib/elks-callback.ts — weaker
//                              than an HMAC; they sign nothing)
//   /api/webhooks/elevenlabs/conversation-init/[token]
//                              ElevenLabs asks who the agent is, per call
//   /api/webhooks/elevenlabs/post-call
//                              ElevenLabs' post-call webhook, authenticated by
//                              its HMAC signature (lib/elevenlabs-signature.ts)
//   /api/webhooks/elevenlabs/sales/[token]/*
//                              säljlinjens verktyg (lib/sales-tools.ts), samma
//                              token + hemlig header som conversation-init
const PROTECTED_API = [
  // Cal.com via vår nyckel. Bara dashboardens Kalender-flik anropar dem;
  // agenternas bokning går genom /api/webhooks/elevenlabs/sales med egen
  // autentisering. Öppna hade vem som helst kunnat boka i kalendern.
  '/api/cal-com',
  // Admin-only lookups used by otherwise-public pages. These must stay gated:
  // /api/admin/agent-by-share resolves an agent's internal id, which the public
  // master-demo payload deliberately never exposes.
  '/api/admin',
  '/api/ai-fix',
  '/api/airtable',
  '/api/create-conversation',
  '/api/elevenlabs',
  '/api/generate-agent-prompt',
  '/api/generate-audit',
  '/api/generate-icp',
  '/api/search-leads',
  '/api/twilio/owned-numbers',
  '/api/twilio/purchase-number',
  '/api/twilio/release-number',
  '/api/twilio/search-numbers',
  '/api/webhooks/generate',
]

// Protected, but exempt from the paywall. A blocked account still needs
// somewhere to land that is not a dead end: /profile shows their details and
// carries the sign-out button. /uppgradera is not listed here because it is not
// in PROTECTED_PAGES at all — putting the paywall's own destination behind the
// paywall would redirect it to itself.
const PAYWALL_EXEMPT = ['/profile']

/** Prefix match on whole path segments, so '/master-demo' never matches '/master/abc'. */
function matchesPrefix(pathname: string, prefixes: string[]): boolean {
  return prefixes.some((p) => pathname === p || pathname.startsWith(p + '/'))
}

/**
 * Is there a Supabase auth cookie at all?
 *
 * Purely a cost check, not a security one — the cookie's contents are never
 * trusted. It exists so the landing page, which is mostly visited by anonymous
 * traffic, does not pay for a getUser() round-trip on every hit. Anyone
 * carrying a cookie gets the real validation below.
 *
 * @supabase/ssr names these `sb-<project-ref>-auth-token`, and chunks large
 * ones as `.0`, `.1`, so the match is deliberately loose.
 */
function hasAuthCookie(request: NextRequest): boolean {
  return request.cookies.getAll().some(
    (c) => c.name.startsWith('sb-') && c.name.includes('auth-token')
  )
}

export async function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl

  const isProtectedPage = matchesPrefix(pathname, PROTECTED_PAGES)
  const isProtectedApi = matchesPrefix(pathname, PROTECTED_API)
  // The landing page is public, but a signed-in visitor should land in the
  // dashboard rather than on the sales pitch. Handled here rather than in
  // app/page.tsx so every session decision in the app stays in one file.
  const isRoot = pathname === '/'

  // Publika data-routes (BOS-länken, /audit, /forslag, /demo): rate limiting
  // per IP (lib/rate-limit.ts). Första gruppen vars prefix matchar gäller.
  const limit = RATE_LIMITS.find(g => matchesPrefix(pathname, [g.prefix]))
  if (limit && await overRateLimit(request, limit)) {
    return NextResponse.json(
      { error: 'För många förfrågningar. Försök igen om en stund.' },
      { status: 429, headers: { 'retry-after': String(limit.windowSeconds) } },
    )
  }

  // Public route: hand it straight through, untouched and unslowed.
  if (!isProtectedPage && !isProtectedApi && !isRoot) {
    return NextResponse.next()
  }

  // Anonymous visitor to the landing page: the common case, and it should cost
  // nothing. Bail out before creating a client or calling Supabase.
  if (isRoot && !hasAuthCookie(request)) {
    return NextResponse.next()
  }

  let response = NextResponse.next({ request })

  const supabase = createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      cookies: {
        getAll: () => request.cookies.getAll(),
        setAll: (cookiesToSet) => {
          cookiesToSet.forEach(({ name, value }) => request.cookies.set(name, value))
          response = NextResponse.next({ request })
          cookiesToSet.forEach(({ name, value, options }) =>
            response.cookies.set(name, value, options)
          )
        },
      },
    }
  )

  // getUser(), not getSession(): this revalidates the JWT against Supabase Auth
  // instead of trusting whatever the cookie claims, so a forged or expired
  // cookie cannot walk past this check.
  const {
    data: { user },
  } = await supabase.auth.getUser()

  // Landing page with a real session → straight to the dashboard. A stale or
  // invalid cookie leaves `user` null, and that visitor simply sees the landing
  // page rather than being bounced to a login they did not ask for.
  //
  // No allow-list or paywall check here on purpose: /dashboard runs both a
  // moment later, so bouncing off them is decided in exactly one place.
  if (isRoot) {
    if (user) {
      const dash = request.nextUrl.clone()
      dash.pathname = '/dashboard'
      dash.search = ''
      const redirect = NextResponse.redirect(dash)
      response.cookies.getAll().forEach((cookie) => redirect.cookies.set(cookie))
      return redirect
    }
    return response
  }

  if (!user) {
    if (isProtectedApi) {
      return NextResponse.json(
        { error: 'Inloggning krävs.' },
        { status: 401 }
      )
    }

    const loginUrl = request.nextUrl.clone()
    loginUrl.pathname = '/login'
    loginUrl.search = ''
    loginUrl.searchParams.set('next', pathname + request.nextUrl.search)

    const redirect = NextResponse.redirect(loginUrl)
    // Carry over any cookies Supabase refreshed while we were checking, so a
    // rotated refresh token isn't dropped on the floor by the redirect.
    response.cookies.getAll().forEach((cookie) => redirect.cookies.set(cookie))
    return redirect
  }

  // Signed in, but not on the allow-list.
  if (!isAllowedEmail(user.email)) {
    if (isProtectedApi) {
      return NextResponse.json({ error: 'Kontot saknar behörighet.' }, { status: 403 })
    }
    const deniedUrl = request.nextUrl.clone()
    deniedUrl.pathname = '/login'
    deniedUrl.search = ''
    deniedUrl.searchParams.set('denied', '1')
    return NextResponse.redirect(deniedUrl)
  }

  // ── Paywall ───────────────────────────────────────────────────────────────
  // Third and last gate, after "is there a session" and "is this account
  // allowed at all". Everything protected is behind it except /profile, which
  // stays reachable so a blocked account can still see its details and sign
  // out instead of being stuck with nowhere to go.
  if (matchesPrefix(pathname, PAYWALL_EXEMPT)) {
    return response
  }

  const { data: billing } = await supabase
    .from('profile')
    .select('subscription_status, trial_ends_at, billing_bypass')
    .eq('user_id', user.id)
    .maybeSingle()

  let profile = billing as BillingProfile | null

  // No row yet: this is a brand-new account, so start its trial rather than
  // turning it away. Existing accounts were backfilled as 'active' by
  // 025_subscription_paywall.sql, so this path only ever runs for genuine
  // sign-ups. Failing to write is not fatal — evaluateAccess still sees the
  // in-memory row and lets them in, and the next request retries the insert.
  if (!profile) {
    const fresh: BillingProfile = {
      subscription_status: 'trialing',
      trial_ends_at: trialEndsAtFromNow(),
      billing_bypass: false,
    }
    await supabase.from('profile').insert({ user_id: user.id, ...fresh })
    profile = fresh
  }

  const access = evaluateAccess(profile)

  if (!access.allowed) {
    if (isProtectedApi) {
      return NextResponse.json(
        { error: 'Kontot saknar aktiv prenumeration.', reason: access.reason },
        { status: 402 }
      )
    }
    const upgradeUrl = request.nextUrl.clone()
    upgradeUrl.pathname = '/uppgradera'
    upgradeUrl.search = ''
    upgradeUrl.searchParams.set('reason', access.reason)
    const redirect = NextResponse.redirect(upgradeUrl)
    response.cookies.getAll().forEach((cookie) => redirect.cookies.set(cookie))
    return redirect
  }

  return response
}

export const config = {
  // Skip static assets and image files; everything else reaches the function,
  // which then early-returns for public routes.
  matcher: ['/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp|ico)$).*)'],
}
