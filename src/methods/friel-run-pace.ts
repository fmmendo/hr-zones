import type { InputValues, Zone, ZoneMethod } from '../types'

const ZONE_BANDS = [
  { label: 'Zone 1',  description: 'Recovery',           low: 1.29, high: undefined },
  { label: 'Zone 2',  description: 'Aerobic',            low: 1.14, high: 1.29 },
  { label: 'Zone 3',  description: 'Tempo',              low: 1.06, high: 1.14 },
  { label: 'Zone 4',  description: 'SubThreshold',       low: 1.0,  high: 1.06 },
  { label: 'Zone 5a', description: 'SuperThreshold',     low: 0.97, high: 1.0 },
  { label: 'Zone 5b', description: 'Aerobic Capacity',   low: 0.9,  high: 0.97 },
  { label: 'Zone 5c', description: 'Anaerobic Capacity', low: undefined, high: 0.9 },
]

export const frielRunPace: ZoneMethod = {
  id: 'friel-run-pace',
  name: 'Joe Friel — Running (Pace)',
  discipline: 'run',
  requires: ['thresholdPace'],
  compute(values: InputValues): Zone[] {
    const { thresholdPace } = values // seconds per km
    const sec = (pct: number | undefined) =>
      pct === undefined ? undefined : Math.round(pct * thresholdPace)

    return ZONE_BANDS.map((band): Zone => ({
      label: band.label,
      description: band.description,
      lowerBound: sec(band.low),
      upperBound: sec(band.high),
      unit: 'pace',
    }))
  },
}