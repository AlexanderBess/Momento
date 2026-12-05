import { BookOpen, Camera, Gamepad2, Images } from '@lucide/vue'
import { findService } from '~/config/services'
import type { ServiceSlug, ServiceTheme } from '~/types/service'

// Editorial presentation only. Titles, destinations and availability belong to the catalog.
const posters = [
  { slug: 'personal-adventures', theme: 'games', image: 'personal-games', icon: Gamepad2, subtitle: 'Проживать необычное', deep: '#202A3D', soft: '#DFE5ED' },
  { slug: 'photography', theme: 'photography', image: 'photography', icon: Camera, subtitle: 'Останавливать мгновения', deep: '#89634E', soft: '#F6EFE5' },
  { slug: 'photobooks', theme: 'photobooks', image: 'photobooks', icon: BookOpen, subtitle: 'Сохранять истории', deep: '#3B493B', soft: '#F6F3ED' },
  { slug: 'photo-gifts', theme: 'printing', image: 'photo-printing', icon: Images, subtitle: 'Придавать воспоминаниям форму', deep: '#8D5559', soft: '#F5E7E7' },
] satisfies { slug: ServiceSlug; theme: ServiceTheme; image: string; icon: typeof Camera; subtitle: string; deep: string; soft: string }[]

export const worlds = posters.flatMap((poster) => {
  const service = findService(poster.slug)
  return service ? [{ ...poster, service }] : []
})

export type HomeWorld = typeof worlds[number]
