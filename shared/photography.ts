import { LIMITS } from './lead'
import {
  availablePhotographyExtras,
  photographyDirections,
  photographyPackages,
  type PhotographyExtraId,
  type PhotographyFormatId,
  type PhotographyPackageId,
} from './photographyCatalog'

export const PHOTOGRAPHY_MIN_HOURS = 1
export const PHOTOGRAPHY_MAX_HOURS = 8
export const PHOTOGRAPHY_QUOTE = 'Стоимость по запросу'

export const photographyLocations = {
  studio: 'Студия',
  outdoor: 'Улица',
  other: 'Другая',
  discuss: 'Обсудим',
} as const

export const photographyProjects = {
  graduation: 'Школьная и выпускная съёмка',
  custom: 'Индивидуальный проект',
} as const

export type PhotographyLocation = keyof typeof photographyLocations
export type PhotographyProject = keyof typeof photographyProjects

interface LegacyPhotographyConfig {
  mode?: undefined
  package: PhotographyPackageId | null
  direction: PhotographyFormatId | null
  extras: PhotographyExtraId[]
}

interface PhotographyBookingFields {
  package: null
  extras: PhotographyExtraId[]
  location: PhotographyLocation
  locationDetails: string
  notes: string
}

export type PhotographyBookingConfig = PhotographyBookingFields & (
  | { mode: 'hourly'; direction: PhotographyFormatId; durationHours: number; projectKind: null }
  | { mode: 'project'; direction: null; durationHours: null; projectKind: PhotographyProject }
)

export type PhotographyConfig = LegacyPhotographyConfig | PhotographyBookingConfig
export type PhotographyChoice = Pick<Extract<PhotographyBookingConfig, { mode: 'hourly' }>, 'mode' | 'direction'>
  | Pick<Extract<PhotographyBookingConfig, { mode: 'project' }>, 'mode' | 'projectKind'>

export const emptyPhotographyConfig = (): LegacyPhotographyConfig => ({ package: null, extras: [], direction: null })

export function validPhotographyHours(value: unknown): value is number {
  return typeof value === 'number' && Number.isInteger(value)
    && value >= PHOTOGRAPHY_MIN_HOURS && value <= PHOTOGRAPHY_MAX_HOURS
}

function knownKey<T extends object>(record: T, key: unknown): key is keyof T {
  return typeof key === 'string' && Object.hasOwn(record, key)
}

const supportedExtras = (legacy: boolean) => availablePhotographyExtras.filter(extra => legacy || extra.id !== 'extra-hour')

/** Strict for incoming requests. The persisted-cart reader below supplies safe fallbacks. */
export function normalizePhotographyConfig(raw: Record<string, unknown>): PhotographyConfig | null {
  if (Array.isArray(raw)) return null
  const legacy = raw.mode === undefined || raw.mode === 'legacy'
  const eligible = supportedExtras(legacy)
  const requested = raw.extras === undefined && legacy ? [] : raw.extras
  if (!Array.isArray(requested) || requested.length > eligible.length || new Set(requested).size !== requested.length
    || requested.some(id => !eligible.some(extra => extra.id === id))) return null
  const extras = eligible.map(extra => extra.id).filter(id => requested.includes(id))
  const direction = photographyDirections.find(option => option.id === raw.direction)?.id

  if (legacy) {
    if (['durationHours', 'location', 'locationDetails', 'notes', 'projectKind'].some(key => key in raw)) return null
    const pkg = photographyPackages.find(option => option.id === raw.package)?.id
    if ((raw.package != null && !pkg) || (raw.direction != null && !direction)) return null
    return { package: pkg ?? null, extras, direction: direction ?? null }
  }

  const { location, locationDetails, notes, durationHours, projectKind } = raw
  if (raw.package !== null || !knownKey(photographyLocations, location)
    || typeof locationDetails !== 'string' || locationDetails.length > LIMITS.text
    || typeof notes !== 'string' || notes.length > LIMITS.long) return null
  const fields = {
    package: null,
    extras,
    location,
    locationDetails: location === 'other' ? locationDetails.trim() : '',
    notes: notes.trim(),
  }
  if (raw.mode === 'hourly' && direction && validPhotographyHours(durationHours) && projectKind === null) {
    return { ...fields, mode: 'hourly', direction, durationHours, projectKind }
  }
  if (raw.mode === 'project' && raw.direction === null && durationHours === null && knownKey(photographyProjects, projectKind)) {
    return { ...fields, mode: 'project', direction: null, durationHours, projectKind }
  }
  return null
}

export function readPhotographyConfig(raw: Record<string, unknown>): PhotographyConfig {
  const normalized = normalizePhotographyConfig(raw)
  if (normalized) return normalized
  if (raw.mode !== undefined && raw.mode !== 'legacy') return emptyPhotographyConfig()
  const requested = Array.isArray(raw.extras) ? raw.extras : []
  return {
    package: photographyPackages.find(option => option.id === raw.package)?.id ?? null,
    direction: photographyDirections.find(option => option.id === raw.direction)?.id ?? null,
    extras: supportedExtras(true).map(extra => extra.id).filter(id => requested.includes(id)),
  }
}

export function choosePhotography(current: PhotographyConfig, choice: PhotographyChoice): PhotographyBookingConfig {
  const fields = {
    package: null,
    extras: supportedExtras(false).map(extra => extra.id).filter(id => current.extras.includes(id)),
    location: current.mode ? current.location : 'discuss' as const,
    locationDetails: current.mode && current.location === 'other' ? current.locationDetails : '',
    notes: current.mode ? current.notes : '',
  }
  return choice.mode === 'hourly'
    ? { ...fields, ...choice, durationHours: current.mode === 'hourly' ? current.durationHours : PHOTOGRAPHY_MIN_HOURS, projectKind: null }
    : { ...fields, ...choice, direction: null, durationHours: null }
}

export function photographyHours(hours: number) {
  return `${hours} ${hours === 1 ? 'час' : hours <= 4 ? 'часа' : 'часов'}`
}

export function describePhotography(config: PhotographyConfig) {
  const extras = supportedExtras(!config.mode).filter(extra => config.extras.includes(extra.id))
  const direction = photographyDirections.find(option => option.id === config.direction)
  const pkg = photographyPackages.find(option => option.id === config.package)
  const subtitle = config.mode === 'project' ? photographyProjects[config.projectKind]
    : config.mode === 'hourly' ? direction?.title ?? 'Направление обсудим'
    : direction ? `${direction.legacyTitle} · ${direction.legacyLabel.toLowerCase()}` : 'Направление обсудим'
  const hourlyRate: number | null = direction?.hourlyRate ?? null
  let base: number | null = null
  if (config.mode === 'hourly' && hourlyRate !== null) base = hourlyRate * config.durationHours
  if (!config.mode && pkg) base = pkg.price
  const price = base === null ? null : extras.reduce((total, extra) => total + (extra.price ?? 0), base)
  const details = config.mode
    ? [
        ...(config.mode === 'hourly' ? [`Продолжительность: ${photographyHours(config.durationHours)}`] : ['Продолжительность согласуем']),
        `Локация: ${photographyLocations[config.location]}`,
        ...extras.map(extra => extra.title),
      ]
    : [pkg ? `Пакет ${pkg.name} — ${pkg.title}` : 'Пакет подберём вместе', ...extras.map(extra => extra.title)]

  return { title: 'Фотосъёмка', subtitle, details, price, pricePartial: price !== null && extras.some(extra => extra.price === null), quantity: 1 }
}

export function photographyFreeText(config: PhotographyConfig): string[] {
  if (!config.mode) return []
  const lines = []
  if (config.locationDetails) lines.push(`Подробности о месте: ${config.locationDetails}`)
  if (config.notes) lines.push(`Пожелания: ${config.notes}`)
  return lines
}

/** Bound each line in the cart while keeping the original text intact in config. */
export function photographyTextDetails(config: PhotographyConfig): string[] {
  // A backtracking boundary keeps UTF-16 surrogate pairs together.
  return photographyFreeText(config).flatMap(line => line.match(/[\s\S]{1,200}(?![\uDC00-\uDFFF])/g) ?? [])
}
