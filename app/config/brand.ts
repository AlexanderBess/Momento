/**
 * Brand and company data.
 *
 * MOMENTO is the final brand name. It is still defined only here: `name`
 * drives the logo, page titles, meta tags and footer.
 *
 * Contact, social and legal fields stay `null` / empty until real data exists.
 * Empty fields are simply not rendered — never put placeholder numbers here.
 */

export type SocialNetwork = 'telegram' | 'vk' | 'whatsapp' | 'instagram' | 'max'

export interface SocialLink {
  network: SocialNetwork
  label: string
  handle: string
  /** Leave null until the public profile has been verified. */
  url: string | null
}

export interface BrandConfig {
  name: string
  positioning: string
  tagline: string
  description: string
  region: string
  contacts: {
    phone: string | null
    email: string | null
    /** City-level location shown in the footer, e.g. "Новосибирск". */
    city: string | null
    workingHours: string | null
  }
  socials: SocialLink[]
  legal: {
    /** e.g. «ИП Иванов И. И.» */
    companyName: string | null
    inn: string | null
    ogrn: string | null
  }
}

export const brand: BrandConfig = {
  name: 'MOMENTO',
  positioning: 'Студия персональных подарков и впечатлений',
  tagline: 'Для тех, кому хочется подарить особенное',
  description: 'MOMENTO — студия персональных подарков и впечатлений в Новосибирске и Бердске.',
  region: 'Новосибирск · Бердск',
  contacts: {
    phone: '+7 995 011-51-13',
    email: null,
    city: null,
    workingHours: null,
  },
  socials: [
    { network: 'telegram', label: 'Telegram', handle: '@momento_nsk', url: 'https://t.me/momento_nsk' },
    { network: 'vk', label: 'ВКонтакте', handle: '@momento_nsk', url: 'https://vk.com/momento_nsk' },
    { network: 'instagram', label: 'Instagram', handle: '@momento_nsk', url: 'https://www.instagram.com/momento_nsk/' },
    { network: 'max', label: 'MAX', handle: '@momento_nsk', url: null },
  ],
  legal: {
    companyName: null,
    inn: null,
    ogrn: null,
  },
}
