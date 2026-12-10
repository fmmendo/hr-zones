import type { ZoneUnit } from './types'

// "4:30" -> 270 seconds. NaN if malformed.
export function parsePace(text: string): number {
  const m = text.trim().match(/^(\d+):([0-5]?\d)$/)
  return m ? Number(m[1]) * 60 + Number(m[2]) : NaN
}

// 270 -> "4:30"
export function formatPace(totalSeconds: number): string {
  const t = Math.round(totalSeconds)
  return `${Math.floor(t / 60)}:${(t % 60).toString().padStart(2, '0')}`
}

// Format one zone bound by unit. undefined -> '' (open-ended).
export function formatBound(value: number | undefined, unit: ZoneUnit): string {
  if (value === undefined) return ''
  return unit === 'pace' ? formatPace(value) : String(value)
}