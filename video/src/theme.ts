// Sajtens ljusa tokens (app/components/v2/v2.module.css, .page).
import { loadFont as loadFraunces } from '@remotion/google-fonts/Fraunces'
import { loadFont as loadInter } from '@remotion/google-fonts/Inter'

export const FPS = 30
export const DURATION = 18 * FPS

export const C = {
  bg: '#faf8f4',
  paper: '#ffffff',
  ink: '#17151c',
  muted: '#55505e',
  line: '#e7e2d9',
  accent: '#6d28d9',
  accent2: '#a78bfa',
  accentInk: '#ffffff',
  accentSoft: '#f1ebfd',
  urgent: '#b91c1c',
  shadow: 'rgba(23,21,28,0.16)',
  // Ljusa tokens för mejlet och dashboarden (sajtens ljusa bas).
  lightBg: '#faf8f4',
  lightInk: '#17151c',
  lightMuted: '#55505e',
  lightLine: '#e7e2d9',
  lightAccent: '#6d28d9',
  lightSoft: '#f1ebfd',
  lightUrgent: '#b91c1c',
}

loadFraunces('italic', { weights: ['500'], subsets: ['latin'] })
export const display = loadFraunces('normal', { weights: ['500'], subsets: ['latin'] }).fontFamily
export const body = loadInter('normal', { weights: ['400', '600', '700'], subsets: ['latin'] }).fontFamily
