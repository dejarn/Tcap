import { addDays, subDays, startOfDay } from 'date-fns'

// Dates relatives : la démo reste juste quel que soit le jour (CLAUDE.md).
export const dans = (jours: number) => startOfDay(addDays(new Date(), jours)).toISOString()
export const ilYA = (jours: number) => startOfDay(subDays(new Date(), jours)).toISOString()
