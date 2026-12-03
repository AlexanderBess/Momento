import type { ImageAsset } from '#shared/imageAsset'

export type { ImageAsset } from '#shared/imageAsset'

export type OrderServiceSlug = 'booth' | 'photography' | 'photozones' | 'photobooks'
export type ServiceSlug = OrderServiceSlug | 'photo-gifts' | 'personal-adventures'

export type Service = (
  | { slug: OrderServiceSlug; availability: 'available' | 'disabled' }
  | { slug: Exclude<ServiceSlug, OrderServiceSlug>; availability: 'development' }
) & {
  title: string
  /** One-line card caption. */
  summary: string
  href: string
  image: ImageAsset
  /** Priority business direction gets a highlighted treatment. */
  featured?: boolean
}

/**
 * Visual theme of a page. Set via `definePageMeta({ service: '…' })`.
 */
export type ServiceTheme = 'photozones' | 'photography' | 'photobooks' | 'printing' | 'games' | 'photobooth'

/** Page transition preset: the destination page's theme, or `neutral` for every other page. */
export type TransitionPreset = ServiceTheme | 'neutral'
