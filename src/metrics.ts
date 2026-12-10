export interface MetricSpec {
  key: string
  label: string
  unit: string
  min?: number
  max?: number
  help?: string
}

export const METRICS: MetricSpec[] = [
  { key: 'maxHr', label: 'Maximum heart rate', unit: 'bpm', min: 100, max: 230 },
  { key: 'restingHr', label: 'Resting heart rate', unit: 'bpm', min: 30, max: 120 },
  {
    key: 'lthr',
    label: 'Lactate threshold heart rate',
    unit: 'bpm',
    min: 100,
    max: 220,
    help: 'Avg HR over the last 20 min of a 30-min time trial',
  },
]