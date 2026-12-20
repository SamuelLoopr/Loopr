// Ett telefonnummer med bara de fyra sista siffrorna synliga, för adminvyer och loggar.
export function maskNumber(raw: string): string {
  const digits = raw.replace(/\D/g, '')
  return digits.length <= 4 ? '••••' : `•••• ${digits.slice(-4)}`
}
