import type { ZoneMethod } from '../types'
import { frielRunHr } from './friel-run-hr'
import { frielRunPace } from './friel-run-pace'
import { frielBikeHr } from './friel-bike-hr'
import { karvonen } from './karvonen'

export const methods: ZoneMethod[] = [karvonen, frielRunHr, frielBikeHr, frielRunPace]