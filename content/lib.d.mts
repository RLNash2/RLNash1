import type { Pages, Service, Settings, TeamMember } from '../src/lib/types'

export const ROOT: string
export const SITE_HOST: string
export const SITE_URL: string
export function loadSettings(): Settings
export function loadTeam(): TeamMember[]
export function loadServices(): Service[]
export function loadPages(): Pages
