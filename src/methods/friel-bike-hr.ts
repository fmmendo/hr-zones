import type { InputValues, Zone, ZoneMethod } from '../types'

// ⚠️ Standard published Friel cycling zones (% of bike LTHR). Verify vs your sheet.
const ZONE_BANDS = [
  { label: 'Zone 1',  description: 'Recovery',           low: undefined, high: 0.81 },
  { label: 'Zone 2',  description: 'Aerobic',            low: 0.81, high: 0.9 },
  { label: 'Zone 3',  description: 'Tempo',              low: 0.9,  high: 0.94 },
  { label: 'Zone 4',  description: 'SubThreshold',       low: 0.94, high: 1.0 },
  { label: 'Zone 5a', description: 'SuperThreshold',     low: 1.0,  high: 1.03 },
  { label: 'Zone 5b', description: 'Aerobic Capacity',   low: 1.03, high: 1.07 },
  { label: 'Zone 5c', description: 'Anaerobic Capacity', low: 1.07, high: undefined },
]

export const frielBikeHr: ZoneMethod = {
  id: 'friel-bike-hr',
  name: 'Joe Friel - Cycling (HR)',
  discipline: 'bike',
  requires: ['lthr'],
  compute(values: InputValues): Zone[] {
    const { lthr } = values
    const bpm = (pct: number | undefined) =>
      pct === undefined ? undefined : Math.round(pct * lthr)
    return ZONE_BANDS.map((band): Zone => ({
      label: band.label,
      description: band.description,
      lowerBound: bpm(band.low),
      upperBound: bpm(band.high),
      unit: 'bpm',
    }))
  },
}