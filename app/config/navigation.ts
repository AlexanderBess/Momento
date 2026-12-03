import type { NavGroup, NavItem, NavLink } from '~/types/navigation'
import { publicServices } from './services'

const categoryLinks: Partial<Record<(typeof publicServices)[number]['slug'], NavLink[]>> = {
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

const servicesNavigation: NavItem[] = publicServices
  .filter(({ availability }) => availability === 'available')
  .map(({ slug, title, href }) => ({
    label: title,
    to: href,
    children: categoryLinks[slug],
  }))

// Portfolio, FAQ and Contacts remain available by direct URL until their content is ready.
const aboutLink: NavLink = { label: 'О нас', to: '/about' }

export const mainNavigation: NavItem[] = [
  ...servicesNavigation,
  aboutLink,
]

/** Opens the shared request form; with an empty selection it suggests the services first. */
export const primaryCta: NavLink = { label: 'Создать заявку', to: '/checkout' }

/** The header indicator opens the selection drawer; `to` is the full request form. */
export const cartLink: NavLink = { label: 'Моя заявка', to: '/checkout' }

export const footerNavigation: NavGroup[] = [
  {
    title: 'Услуги',
    links: servicesNavigation,
  },
  {
    title: 'Компания',
    links: [aboutLink],
  },
]

export const legalLinks: NavLink[] = [{ label: 'Политика обработки персональных данных', to: '/privacy' }]
