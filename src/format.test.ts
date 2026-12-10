import { describe, it, expect } from 'vitest'
import { formatBound, formatPace, parsePace } from './format'

describe('parsePace', () => {
  it('parses m:ss to seconds', () => {
    expect(parsePace('4:30')).toBe(270)
    expect(parsePace('4:05')).toBe(245)
  })
  it('returns NaN for junk', () => {
    expect(Number.isNaN(parsePace('abc'))).toBe(true)
  })
})

describe('formatPace', () => {
  it('formats seconds to m:ss', () => {
    expect(formatPace(270)).toBe('4:30')
    expect(formatPace(245)).toBe('4:05')
  })
  it('rounds without producing :60', () => {
    expect(formatPace(269.6)).toBe('4:30')
  })
})

describe('formatBound', () => {
  it('formats pace as m:ss, bpm as a plain number, undefined as empty', () => {
    expect(formatBound(270, 'pace')).toBe('4:30')
    expect(formatBound(150, 'bpm')).toBe('150')
    expect(formatBound(undefined, 'bpm')).toBe('')
  })
})