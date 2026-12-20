import type { CSSProperties, ReactNode } from 'react'
import { AbsoluteFill, Audio, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig, Easing } from 'remotion'
import { STORIES, type Story } from './stories'
import { body, C, display, DURATION, FPS } from './theme'

// Branschvideorna för /tandvard och /bemanning. Samma upplägg och formspråk
// som hero-videon (Hero.tsx), men med manus ur stories.ts. 18 s i loop.
// 0–3 s ringer · 3–9,6 s samtalet · 9,6–13 s mejlet · 13–16 s översikten · 16–18 s avslut.
// Sista halvsekunden tonar tillbaka till första bilden så att loopen inte hackar.

const s = (sec: number) => Math.round(sec * FPS)
const ease = Easing.bezier(0.2, 0.8, 0.2, 1)

function fade(frame: number, from: number, to: number, len = 10) {
  return interpolate(frame, [from, from + len, to - len, to], [0, 1, 1, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })
}

export const Niche = ({ storyId }: { storyId: Story['id'] }) => {
  const story = STORIES[storyId]
  const frame = useCurrentFrame()
  const { width, height } = useVideoConfig()
  const portrait = height > width
  const u = Math.min(width, height * 1.2) / 1000 // en "enhet" som skalar med formatet

  // Loopen: scen 1 ligger kvar under och tonar in igen på slutet.
  const loopIn = interpolate(frame, [DURATION - s(0.5), DURATION], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })

  return (
    <AbsoluteFill style={{ background: C.bg, color: C.ink, fontFamily: body }}>
      <Glow u={u} />
      <Audio src={staticFile(`${story.id}/samtal.mp3`)} />

      <Layer opacity={Math.max(fade(frame, -20, s(3.2), 8), loopIn)}>
        <Split portrait={portrait} u={u} title="Ni hinner inte svara." eyebrow="Någon ringer">
          <Phone story={story} u={portrait ? u * 1.3 : u} frame={frame >= DURATION - s(0.5) ? 0 : frame} ringing />
        </Split>
      </Layer>

      <Layer opacity={fade(frame, s(3), s(9.8))}>
        <Split portrait={portrait} u={u} title="Receptionisten svarar." eyebrow="Digital receptionist">
          <Phone story={story} u={portrait ? u * 1.3 : u} frame={frame} big={portrait} />
        </Split>
      </Layer>

      <Layer opacity={fade(frame, s(9.6), s(13.2))}>
        <Split portrait={portrait} u={u} title="Ni får ärendet på mejl." eyebrow="Direkt efter samtalet">
          <Mail story={story} u={u} frame={frame - s(9.6)} />
        </Split>
      </Layer>

      <Layer opacity={fade(frame, s(13), s(16.2))}>
        <Split portrait={portrait} u={u} title="Allt samlat på ett ställe." eyebrow="Översikt">
          <Dashboard story={story} u={u} frame={frame - s(13)} portrait={portrait} />
        </Split>
      </Layer>

      <Layer opacity={fade(frame, s(16), DURATION + 10) * (1 - loopIn)}>
        <Outro story={story} u={u} frame={frame - s(16)} />
      </Layer>
    </AbsoluteFill>
  )
}

const Layer = ({ opacity, children }: { opacity: number; children: ReactNode }) =>
  opacity <= 0 ? null : <AbsoluteFill style={{ opacity }}>{children}</AbsoluteFill>

const Glow = ({ u }: { u: number }) => (
  <AbsoluteFill
    style={{
      background: `radial-gradient(${700 * u}px ${500 * u}px at 75% 30%, rgba(167,139,250,0.22), transparent 70%), radial-gradient(${600 * u}px ${400 * u}px at 15% 85%, rgba(109,40,217,0.06), transparent 70%)`,
    }}
  />
)

function Split({ portrait, u, title, eyebrow, children }: { portrait: boolean; u: number; title: string; eyebrow: string; children: ReactNode }) {
  return (
    <AbsoluteFill
      style={{
        flexDirection: portrait ? 'column' : 'row',
        alignItems: 'center',
        justifyContent: 'center',
        gap: (portrait ? 36 : 120) * u,
        padding: 60 * u,
      }}
    >
      <div style={{ width: portrait ? '100%' : 560 * u, textAlign: portrait ? 'center' : 'left' }}>
        <div style={{ color: C.accent, fontWeight: 700, letterSpacing: 2.5 * u, textTransform: 'uppercase', fontSize: 20 * u }}>{eyebrow}</div>
        <div style={{ fontFamily: display, fontWeight: 500, fontSize: (portrait ? 68 : 72) * u, lineHeight: 1.05, marginTop: 14 * u, letterSpacing: -1 * u }}>{title}</div>
      </div>
      <div>{children}</div>
    </AbsoluteFill>
  )
}

// ---------- Telefonen: ringer, sedan chatt i takt med ljudet ----------

function Phone({ story, u, frame, ringing = false, big = false }: { story: Story; u: number; frame: number; ringing?: boolean; big?: boolean }) {
  const { caller: CALLER, company: COMPANY } = story
  const w = 380 * u
  const h = 640 * u
  const shake = ringing ? Math.sin(frame * 1.6) * 3 * u * (Math.floor(frame / 12) % 2 === 0 ? 1 : 0) : 0
  const t = frame / FPS
  const elapsed = Math.max(0, t - 3)

  return (
    <div style={{ position: 'relative', width: w, height: h, transform: `translateX(${shake}px)` }}>
      {ringing && [0, 1, 2].map(i => {
        const p = ((frame + i * 15) % 45) / 45
        return (
          <div key={i} style={{ position: 'absolute', left: '50%', top: 190 * u, width: 150 * u, height: 150 * u, marginLeft: -75 * u, marginTop: -75 * u, borderRadius: '50%', border: `${3 * u}px solid ${C.accent}`, opacity: 1 - p, transform: `scale(${1 + p * 1.6})` }} />
        )
      })}
      <div style={{ position: 'absolute', inset: 0, borderRadius: 52 * u, background: C.paper, border: `${2 * u}px solid ${C.line}`, boxShadow: `0 ${30 * u}px ${80 * u}px -${20 * u}px ${C.shadow}`, overflow: 'hidden', padding: 26 * u, display: 'flex', flexDirection: 'column' }}>
        <div style={{ alignSelf: 'center', width: 110 * u, height: 26 * u, borderRadius: 20 * u, background: '#000', marginBottom: 22 * u }} />
        {ringing ? (
          <div style={{ textAlign: 'center', marginTop: 40 * u }}>
            <div style={{ width: 110 * u, height: 110 * u, borderRadius: '50%', background: C.accentSoft, color: C.accent, margin: '0 auto', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 44 * u, fontWeight: 700 }}>{CALLER.initials}</div>
            <div style={{ color: C.muted, fontSize: 20 * u, marginTop: 34 * u }}>Inkommande samtal</div>
            <div style={{ fontSize: 34 * u, fontWeight: 700, marginTop: 8 * u }}>{CALLER.phone}</div>
            <div style={{ color: C.muted, fontSize: 20 * u, marginTop: 6 * u }}>till {COMPANY}</div>
            <div style={{ display: 'flex', justifyContent: 'space-around', marginTop: 150 * u }}>
              <Round u={u} bg="#fdecec" fg={C.urgent} label="Missat" />
              <Round u={u} bg="#e8f7ee" fg="#15803d" label="Svara" dim />
            </div>
          </div>
        ) : (
          <>
            <div style={{ display: 'flex', alignItems: 'center', gap: 12 * u, paddingBottom: 16 * u, borderBottom: `${1 * u}px solid ${C.line}` }}>
              <div style={{ width: 14 * u, height: 14 * u, borderRadius: '50%', background: '#16a34a' }} />
              <div style={{ fontWeight: 700, fontSize: 20 * u }}>Digital receptionist</div>
              <div style={{ marginLeft: 'auto', color: C.muted, fontSize: 18 * u, fontVariantNumeric: 'tabular-nums' }}>
                00:{String(Math.floor(elapsed)).padStart(2, '0')}
              </div>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 16 * u, marginTop: 24 * u }}>
              {story.lines.map((l, i) => <Bubble key={i} story={story} u={u} line={l} t={t} big={big} />)}
            </div>
          </>
        )}
      </div>
    </div>
  )
}

const Round = ({ u, bg, fg, label, dim }: { u: number; bg: string; fg: string; label: string; dim?: boolean }) => (
  <div style={{ textAlign: 'center', opacity: dim ? 0.5 : 1 }}>
    <div style={{ width: 78 * u, height: 78 * u, borderRadius: '50%', background: bg, border: `${2 * u}px solid ${fg}` }} />
    <div style={{ color: C.muted, fontSize: 16 * u, marginTop: 8 * u }}>{label}</div>
  </div>
)

function Bubble({ story, u, line, t, big = false }: { story: Story; u: number; line: Story['lines'][number]; t: number; big?: boolean }) {
  const ms = t * 1000
  const words = story.captions.filter(c => c.timestampMs !== null && c.timestampMs >= line.from * 1000 && c.timestampMs <= line.to * 1000)
  const shown = words.filter(c => c.startMs <= ms)
  if (!shown.length) return null
  const mine = line.who === 'receptionist'
  const appear = Math.min(1, (ms - shown[0].startMs) / 200)
  return (
    <div style={{ alignSelf: mine ? 'flex-start' : 'flex-end', maxWidth: big ? '94%' : '86%', opacity: appear, transform: `translateY(${(1 - appear) * 10 * u}px)` }}>
      <div style={{ color: C.muted, fontSize: 14 * u, marginBottom: 6 * u, textAlign: mine ? 'left' : 'right' }}>{mine ? 'Receptionisten' : story.callerLabel}</div>
      <div style={{ background: mine ? C.accent : C.accentSoft, color: mine ? C.accentInk : C.ink, padding: `${14 * u}px ${18 * u}px`, borderRadius: 20 * u, borderTopLeftRadius: mine ? 6 * u : 20 * u, borderTopRightRadius: mine ? 20 * u : 6 * u, fontSize: (big ? 25 : 22) * u, lineHeight: 1.3, fontWeight: mine ? 600 : 400 }}>
        {shown.map(c => c.text).join('').trim()}
      </div>
    </div>
  )
}

// ---------- Mejlet ----------

function Mail({ story, u, frame }: { story: Story; u: number; frame: number }) {
  const { company: COMPANY, mail: M } = story
  const { fps } = useVideoConfig()
  const inP = spring({ frame, fps, config: { damping: 18, stiffness: 120 } })
  const badge = spring({ frame: frame - 18, fps, config: { damping: 12, stiffness: 180 } })
  const row = (i: number) => interpolate(frame, [10 + i * 6, 22 + i * 6], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: ease })
  const field: CSSProperties = { display: 'grid', gridTemplateColumns: `${120 * u}px 1fr`, padding: `${14 * u}px 0`, borderTop: `${1 * u}px solid ${C.lightLine}`, fontSize: 22 * u }
  return (
    <div style={{ width: 620 * u, background: '#fff', border: `${1.5 * u}px solid ${C.line}`, color: C.lightInk, borderRadius: 22 * u, padding: 34 * u, boxShadow: `0 ${30 * u}px ${80 * u}px -${20 * u}px ${C.shadow}`, transform: `translateY(${(1 - inP) * 80 * u}px)`, opacity: inP }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 14 * u }}>
        <div style={{ width: 48 * u, height: 48 * u, borderRadius: 14 * u, background: C.lightAccent, color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 700, fontSize: 22 * u }}>L</div>
        <div>
          <div style={{ fontWeight: 700, fontSize: 20 * u }}>Loopr</div>
          <div style={{ color: C.lightMuted, fontSize: 17 * u }}>till {COMPANY} · nu</div>
        </div>
        <div style={{ marginLeft: 'auto', background: M.urgent ? C.lightUrgent : C.lightSoft, color: M.urgent ? '#fff' : C.lightAccent, fontWeight: 700, fontSize: 17 * u, padding: `${6 * u}px ${14 * u}px`, borderRadius: 999, transform: `scale(${badge})` }}>{M.badge}</div>
      </div>
      <div style={{ fontWeight: 700, fontSize: 28 * u, margin: `${24 * u}px 0 ${12 * u}px` }}>{M.title}</div>
      {M.fields.map(([k, v], i) => (
        <div key={k} style={{ ...field, opacity: row(i), transform: `translateX(${(1 - row(i)) * 16 * u}px)` }}>
          <span style={{ color: C.lightMuted }}>{k}</span>
          <span style={{ fontWeight: 600 }}>{v}</span>
        </div>
      ))}
    </div>
  )
}

// ---------- Översikten (dashboard) ----------

function Dashboard({ story, u, frame, portrait }: { story: Story; u: number; frame: number; portrait: boolean }) {
  const { company: COMPANY, caller: CALLER, dash: D } = story
  const tone = D.tone === 'urgent' ? C.lightUrgent : '#15803d'
  const { fps } = useVideoConfig()
  const inP = spring({ frame, fps, config: { damping: 20, stiffness: 120 } })
  const newRow = spring({ frame: frame - 14, fps, config: { damping: 16, stiffness: 140 } })
  const w = portrait ? 900 * u : 760 * u
  const rowH = 74 * u
  const cell: CSSProperties = { display: 'grid', gridTemplateColumns: '1.1fr 1.8fr 0.9fr', alignItems: 'center', gap: 12 * u, padding: `0 ${22 * u}px`, height: rowH, fontSize: 19 * u, borderTop: `${1 * u}px solid ${C.lightLine}` }
  return (
    <div style={{ width: w, background: C.lightBg, border: `${1.5 * u}px solid ${C.line}`, color: C.lightInk, borderRadius: 22 * u, overflow: 'hidden', boxShadow: `0 ${30 * u}px ${80 * u}px -${20 * u}px ${C.shadow}`, opacity: inP, transform: `scale(${0.96 + inP * 0.04})` }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 16 * u, padding: `${20 * u}px ${22 * u}px`, background: '#fff' }}>
        <div style={{ fontWeight: 800, fontSize: 24 * u, color: C.lightAccent }}>Loopr</div>
        <div style={{ fontWeight: 700, fontSize: 20 * u }}>Ärenden</div>
        <div style={{ marginLeft: 'auto', color: C.lightMuted, fontSize: 17 * u }}>{COMPANY}</div>
      </div>
      <div style={{ ...cell, height: 46 * u, color: C.lightMuted, fontSize: 15 * u, fontWeight: 700, textTransform: 'uppercase', letterSpacing: 1 * u }}>
        <span>Vem</span><span>Ärende</span><span>När</span>
      </div>
      <div style={{ height: rowH * newRow, overflow: 'hidden' }}>
        <div style={{ ...cell, background: C.lightSoft, borderLeft: `${5 * u}px solid ${tone}` }}>
          <span style={{ fontWeight: 700 }}>{CALLER.name}</span>
          <span style={{ display: 'flex', alignItems: 'center', gap: 10 * u, minWidth: 0 }}>
            <span style={{ background: tone, color: '#fff', fontWeight: 700, fontSize: 14 * u, padding: `${3 * u}px ${10 * u}px`, borderRadius: 999, flexShrink: 0 }}>{D.badge}</span>
            <span style={{ whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{D.what}</span>
          </span>
          <span style={{ fontWeight: 600 }}>nu</span>
        </div>
      </div>
      {D.rows.map(r => (
        <div key={r.name} style={{ ...cell, background: '#fff' }}>
          <span style={{ fontWeight: 600 }}>{r.name}</span>
          <span style={{ color: C.lightMuted }}>{r.what}</span>
          <span style={{ color: C.lightMuted }}>{r.when}</span>
        </div>
      ))}
    </div>
  )
}

// ---------- Avslut ----------

function Outro({ story, u, frame }: { story: Story; u: number; frame: number }) {
  const { fps } = useVideoConfig()
  const a = spring({ frame, fps, config: { damping: 18, stiffness: 120 } })
  const b = spring({ frame: frame - 8, fps, config: { damping: 14, stiffness: 160 } })
  return (
    <AbsoluteFill style={{ alignItems: 'center', justifyContent: 'center', textAlign: 'center', padding: 60 * u }}>
      <div style={{ fontFamily: display, fontWeight: 500, fontSize: 96 * u, lineHeight: 1.05, letterSpacing: -1.5 * u, opacity: a, transform: `translateY(${(1 - a) * 24 * u}px)` }}>
        {story.outro[0]}<span style={{ fontStyle: 'italic', color: C.accent }}>{story.outro[1]}</span>
      </div>
      <div style={{ marginTop: 44 * u, background: C.accent, color: C.accentInk, fontWeight: 700, fontSize: 30 * u, padding: `${22 * u}px ${44 * u}px`, borderRadius: 999, transform: `scale(${b})` }}>
        Få en gratis demo
      </div>
    </AbsoluteFill>
  )
}
