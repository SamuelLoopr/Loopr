import { readFile } from 'node:fs/promises'
import path from 'node:path'
import { NextResponse } from 'next/server'
import { VOICE_OPTIONS } from '@/lib/voices'

// Röstprover för den interna sidan /rostval. Skyddad av middleware.ts
// (/api/admin kräver inloggning med tillåten e-post).
export const runtime = 'nodejs'

export async function GET(_req: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  if (!VOICE_OPTIONS.some(v => v.id === id)) return NextResponse.json({ error: 'Not found' }, { status: 404 })
  try {
    const buf = await readFile(path.join(process.cwd(), 'private', 'rostprov', `${id}.mp3`))
    return new NextResponse(new Uint8Array(buf), {
      headers: { 'content-type': 'audio/mpeg', 'cache-control': 'private, max-age=3600' },
    })
  } catch {
    return NextResponse.json({ error: 'Not found' }, { status: 404 })
  }
}
