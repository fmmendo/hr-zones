import { describe, it, expect } from 'vitest'
import { frielRunPace } from './friel-run-pace'

describe('friel running pace', () => {
  it('scales threshold pace, faster = fewer seconds, ends open', () => {
    const zones = frielRunPace.compute({ thresholdPace: 240 }) // 4:00/km
    expect(zones).toHaveLength(7)

    const z4 = zones.find((z) => z.label === 'Zone 4')!
    expect(z4.lowerBound).toBe(240) // 1.00 × 240
    expect(z4.upperBound).toBe(254) // round(1.06 × 240)

    expect(zones[0].upperBound).toBeUndefined() // Zone 1 open at the slow end
    expect(zones[6].lowerBound).toBeUndefined() // Zone 5c open at the fast end
    expect(zones[0].unit).toBe('pace')
  })
})