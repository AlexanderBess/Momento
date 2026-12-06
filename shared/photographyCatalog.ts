export type PhotographyFormatId = 'portraits' | 'love-stories' | 'family' | 'events' | 'business'

export type PhotographyPackageId = 'basic' | 'standard' | 'extended'

export interface PhotographyPackage {
  id: PhotographyPackageId
  name: string
  title: string
  /** Shooting time, hours ("до N часов"). */
  durationHours: number
  /** Fixed price in RUB. `null` — not confirmed yet, shown as «по запросу». */
  price: number | null
  /** Number of processed photos. `null` — not shown as a number. */
  photos: number | null
  /** Delivery time in days. `null` — «фиксируем при бронировании». */
  deliveryDays: number | null
  /** Confirmed inclusions besides duration / photos / delivery (no numbers here). */
  includes: string[]
  /**
   * Marks the package as recommended («Рекомендуем»). Turn on only if it matches the real
   * commercial strategy.
   */
  recommended?: boolean
}

export const photographyPackages: PhotographyPackage[] = [
  {
    id: 'basic',
    name: 'Basic',
    title: 'Короткая история',
    durationHours: 1,
    price: null,
    photos: null,
    deliveryDays: null,
    includes: ['Обработка фотографий', 'Онлайн-галерея'],
  },
  {
    id: 'standard',
    name: 'Standard',
    title: 'Полная история',
    durationHours: 3,
    price: null,
    photos: null,
    deliveryDays: null,
    includes: ['Расширенная серия фотографий', 'Обработка фотографий', 'Онлайн-галерея'],
    recommended: false,
  },
  {
    id: 'extended',
    name: 'Extended',
    title: 'Большая история',
    durationHours: 6,
    price: null,
    photos: null,
    deliveryDays: null,
    includes: ['Расширенная серия фотографий', 'Обработка фотографий', 'Онлайн-галерея'],
  },
]

export type PhotographyExtraId = 'extra-hour' | 'photobook' | 'custom-terms' | 'urgent'

export interface PhotographyExtra {
  id: PhotographyExtraId
  title: string
  description: string
  /** Price in RUB; `null` — «по запросу». */
  price: number | null
  /** Set to `false` to hide an option that is not offered (e.g. urgent processing). */
  available: boolean
}

export const photographyExtras: PhotographyExtra[] = [
  {
    id: 'extra-hour',
    title: 'Дополнительный час',
    description: 'Если событие идёт дольше пакета.',
    price: null,
    available: true,
  },
  {
    id: 'photobook',
    title: 'Фотокнига',
    description: 'Печатная книга из фотографий съёмки.',
    price: null,
    available: true,
  },
  {
    id: 'custom-terms',
    title: 'Индивидуальные условия',
    description: 'Особые пожелания к съёмке, обработке или передаче фото.',
    price: null,
    available: true,
  },
  {
    id: 'urgent',
    title: 'Срочная обработка',
    description: 'Ускоренная подготовка фотографий.',
    price: null,
    available: true,
  },
]

export const photographyDirections = [
  { id: 'portraits', title: 'Индивидуальные фотосессии', legacyTitle: 'Портреты', legacyLabel: 'Индивидуальные и художественные портреты', hourlyRate: null },
  { id: 'love-stories', title: 'Love Story', legacyTitle: 'Съёмка для пары', legacyLabel: 'Романтические съёмки пар', hourlyRate: null },
  { id: 'family', title: 'Семейные фотосессии', legacyTitle: 'Семейные фотосессии', legacyLabel: 'Семейная съёмка', hourlyRate: null },
  { id: 'events', title: 'Мероприятия и события', legacyTitle: 'Репортаж', legacyLabel: 'Съёмка мероприятий', hourlyRate: null },
  { id: 'business', title: 'Бизнес и личный бренд', legacyTitle: 'Съёмка для брендов', legacyLabel: 'Бизнес и бренды', hourlyRate: null },
] satisfies { id: PhotographyFormatId; title: string; legacyTitle: string; legacyLabel: string; hourlyRate: number | null }[]

export const availablePhotographyExtras = photographyExtras.filter(extra => extra.available)
