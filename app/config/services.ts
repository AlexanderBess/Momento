import type { ImageAsset, Service, ServiceSlug } from '~/types/service'

/**
 * Service catalogue. Images are `null` until real photos are added
 * to /public/images/services (see docs/IMAGES.md) — a clearly marked
 * placeholder is rendered instead.
 */
export const services: Service[] = [
  {
    slug: 'booth',
    title: 'AI-фотобудка',
    summary: 'Снимки гостей в новых образах с помощью AI.',
    href: '/services/booth',
    featured: true,
    image: { src: null, alt: 'AI-фотобудка на мероприятии', width: 1200, height: 1500 },
  },
  {
    slug: 'photography',
    title: 'Фотосъёмка',
    summary: 'Репортажи и портреты на частных и корпоративных событиях.',
    href: '/services/photography',
    image: { src: null, alt: 'Фотограф снимает праздничное событие', width: 1200, height: 1500 },
  },
  {
    slug: 'photozones',
    title: 'Фотозоны',
    summary: 'Стильные декорации для любого формата',
    href: '/services/photozones',
    image: { src: null, alt: 'Оформленная фотозона с декором', width: 1200, height: 1500 },
  },
  {
    slug: 'photobooks',
    title: 'Фотокниги',
    summary: 'Персональные фотокниги и выпускные альбомы.',
    href: '/services/photobooks',
    image: { src: null, alt: 'Раскрытая печатная фотокнига', width: 1200, height: 1500 },
  },
]

/** Public discovery. Legacy services remain in the catalogue for saved positions and direct routes. */
export const publicServices = services.filter(({ slug }) => slug !== 'photozones')

/** Generated demonstration images for editorial service cards. */
export const serviceCardImages: Partial<Record<ServiceSlug, ImageAsset>> = {
  booth: { src: '/images/shared/services/ai-photobooth.webp', alt: 'Белая AI-фотобудка на тёмно-синем фоне', width: 1254, height: 1254 },
  photography: { src: '/images/shared/services/photography.webp', alt: 'Фотоаппарат с портретом на дисплее', width: 1254, height: 1254 },
  photobooks: { src: '/images/shared/services/photobooks.webp', alt: 'Открытая фотокнига и стопка книг', width: 1086, height: 1448 },
}

export function findService(slug: string): Service | undefined {
  return services.find((service) => service.slug === (slug as ServiceSlug))
}
