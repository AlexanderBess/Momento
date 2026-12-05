import type { NavLink } from '~/types/navigation'
import type { ServiceSlug } from '~/types/service'

export const categoryLinks: Partial<Record<ServiceSlug, NavLink[]>> = {
  photography: [
    { label: 'Форматы съёмки', to: '/services/photography#formats' },
    { label: 'Виды и примеры', to: '/services/photography#examples' },
    { label: 'Тарифы', to: '/services/photography#pricing' },
  ],
  photobooks: [
    { label: 'Персональные фотокниги', to: '/services/photobooks/personal' },
    { label: 'Выпускные альбомы', to: '/services/photobooks/graduation' },
  ],
}

export const aboutLink: NavLink = { label: 'О студии', to: '/about' }
export const primaryCta: NavLink = { label: 'Создать заявку', to: '/checkout' }
export const cartLink: NavLink = { label: 'Моя заявка', to: '/checkout' }
export const legalLinks: NavLink[] = [{ label: 'Политика обработки персональных данных', to: '/privacy' }]
