import { format, parseISO } from 'date-fns'
import { fr } from 'date-fns/locale'

export { euros } from './store/calculs'

/** Jour de visite : « samedi 6 décembre ». */
export const jourVisite = (iso: string) => format(parseISO(iso), 'EEEE d MMMM', { locale: fr })
/** Date courte : 06/12/2026. */
export const dateCourte = (iso: string) => format(parseISO(iso), 'dd/MM/yyyy')
export const heure = (iso: string) => format(parseISO(iso), 'HH:mm')

export const pluriel = (n: number, mot: string, motPluriel = `${mot}s`) => `${n} ${n > 1 ? motPluriel : mot}`
