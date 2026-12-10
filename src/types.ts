export type ZoneUnit = 'bpm' | 'pace'
export type Discipline = 'run' | 'bike' | 'swim' | 'general'

export interface Zone {
    label: string
    description?: string 
    lowerBound?: number
    upperBound?: number
    unit: ZoneUnit
    color?: string
}

export type InputValues = Record<string, number>

export interface ZoneMethod {
    id: string
    name: string
    discipline?: Discipline
    requires: string[]
    compute(values: InputValues): Zone[]
}