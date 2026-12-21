/**
 * Publik adress för länkar som människor klickar på (mejl, notiser).
 *
 * Skild från APP_BASE_URL med flit: APP_BASE_URL används för att kontrollera
 * webhook-signaturer och måste matcha URL:en som 46elks/Twilio/ElevenLabs har
 * (www.tryloopr.se). Länkar i mejl ska däremot gå till huvudadressen.
 */
export function publicBaseUrl(): string | undefined {
  const raw = process.env.PUBLIC_SITE_URL?.trim() || process.env.APP_BASE_URL?.trim()
  return raw ? raw.replace(/\/$/, '') : undefined
}
