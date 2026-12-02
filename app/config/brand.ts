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
  url: string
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
    phone: null,
    email: null,
    city: null,
    workingHours: null,
  },
  socials: [],
  legal: {
    companyName: null,
    inn: null,
    ogrn: null,
  },
}
