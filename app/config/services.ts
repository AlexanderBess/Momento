import type { ImageAsset, OrderServiceSlug, Service, ServiceSlug } from '~/types/service'

/**
 * Service catalogue. Images are `null` until real photos are added
 * to /public/images/services (see docs/IMAGES.md) — a clearly marked
 * placeholder is rendered instead.
 */
export const services: Service[] = [
  {
    slug: 'booth',
    availability: 'disabled',
    title: 'AI-фотобудка',
    summary: 'Снимки гостей в новых образах с помощью AI.',
    href: '/services/booth',
    featured: true,
    image: { src: null, alt: 'AI-фотобудка на мероприятии', width: 1200, height: 1500 },
  },
  {
    slug: 'photography',
    availability: 'available',
    title: 'Фотосессии',
    summary: 'Портретные и семейные фотосессии, Love Story и репортажи.',
    href: '/services/photography',
    image: { src: null, alt: 'Фотограф снимает праздничное событие', width: 1200, height: 1500 },
  },
  {
    slug: 'photozones',
    availability: 'disabled',
    title: 'Фотозоны',
    summary: 'Стильные декорации для любого формата',
    href: '/services/photozones',
    image: { src: null, alt: 'Оформленная фотозона с декором', width: 1200, height: 1500 },
  },
  {
    slug: 'photobooks',
    availability: 'available',
    title: 'Фотокниги',
    summary: 'Персональные фотокниги и выпускные альбомы.',
    href: '/services/photobooks',
    image: { src: null, alt: 'Раскрытая печатная фотокнига', width: 1200, height: 1500 },
  },
  {
    slug: 'photo-gifts',
    availability: 'development',
    title: 'Фотопечать',
    summary: 'Фотоотпечатки, фотомагниты и фотокалендари.',
    href: '/services/photo-gifts',
    image: { src: null, alt: '', width: 1200, height: 1500 },
  },
  {
    slug: 'personal-adventures',
    availability: 'development',
    title: 'Персональные игры',
    summary: 'Браузерные игры, в которых ваши близкие становятся главными героями.',
    href: '/services/personal-games',
    image: { src: null, alt: '', width: 1200, height: 1500 },
  },
]

/** Development placeholders are linked only in development. */
export const publicServices = services.filter(({ availability }) =>
  availability === 'available' || (availability === 'development' && import.meta.dev),
)

export function findPublicService(slug: string): Service | undefined {
  return publicServices.find((service) => service.slug === slug)
}

export function isOrderableService(slug: unknown): slug is OrderServiceSlug {
  return services.some((service) => service.slug === slug && service.availability === 'available')
}

/** Generated demonstration images for editorial service cards. */
export const serviceCardImages: Partial<Record<ServiceSlug, ImageAsset>> = {
  booth: { src: '/images/shared/services/ai-photobooth.webp', alt: 'Белая AI-фотобудка на тёмно-синем фоне', width: 1254, height: 1254 },
  photography: { src: '/images/shared/services/photography.webp', alt: 'Фотоаппарат с портретом на дисплее', width: 1254, height: 1254 },
  photobooks: { src: '/images/shared/services/photobooks.webp', alt: 'Открытая фотокнига и стопка книг', width: 1086, height: 1448 },
  'photo-gifts': { src: '/images/shared/services/printing.webp', alt: 'Композиция из печатных фотоподарков', width: 1448, height: 1086 },
  'personal-adventures': { src: '/images/shared/services/personal-games.webp', alt: 'Иллюстрация персональной игры на экране', width: 1448, height: 1086 },
}

export function findService(slug: string): Service | undefined {
  return services.find((service) => service.slug === slug)
}
