import type { ImageAsset, ServiceSlug } from '~/types/service'
import { photographyDirections, type PhotographyFormatId } from '#shared/photographyCatalog'

export { photographyExtras, photographyPackages } from '#shared/photographyCatalog'
export type { PhotographyExtraId, PhotographyFormatId, PhotographyPackage, PhotographyPackageId } from '#shared/photographyCatalog'

interface EditorialPhoto {
  image: ImageAsset
  position?: string
  label?: string
}

const root = '/images/pages/photography'

export const photographyHero = {
  family: {
    image: { src: `${root}/hero/family-story.webp`, alt: 'Родители обнимают ребёнка', width: 1122, height: 1402 },
    position: '50% 38%',
    label: 'Иллюстрация услуги',
  },
  couple: {
    image: { src: `${root}/hero/love-story.webp`, alt: 'Пара на прогулке', width: 1323, height: 2048 },
    position: '50% 37%',
  },
  portrait: {
    image: { src: `${root}/hero/personal-story.webp`, alt: 'Женский портрет в тёплом свете', width: 1152, height: 2048 },
    position: '50% 31%',
  },
} satisfies Record<string, EditorialPhoto>

const storyPhotos: Record<PhotographyFormatId, EditorialPhoto> = {
  portraits: {
    image: { src: `${root}/stories/individual.webp`, alt: 'Индивидуальный портрет', width: 1152, height: 2048 },
    position: '56% 66%',
  },
  'love-stories': {
    image: { src: `${root}/stories/love-story.webp`, alt: 'Пара держится за руки на прогулке', width: 2048, height: 1365 },
    position: '44% 49%',
  },
  family: {
    image: { src: `${root}/stories/family.webp`, alt: 'Семья вместе', width: 2048, height: 1152 },
    position: '32% 62%',
  },
  events: {
    image: { src: `${root}/stories/events.webp`, alt: 'Гости на празднике', width: 1536, height: 1024 },
    position: '50% 44%',
    label: 'Иллюстрация услуги',
  },
  business: {
    image: { src: `${root}/stories/personal-brand.webp`, alt: 'Мужской портрет', width: 1365, height: 2048 },
    position: '50% 29%',
    label: 'Пример лайфстайл-съёмки',
  },
}

export const photographyStories = photographyDirections.map(direction => ({ ...direction, ...storyPhotos[direction.id] }))

export const photographyGraduation: EditorialPhoto = {
  image: { src: '/images/pages/home/sections/graduation-memories.webp', alt: 'Выпускной альбом с фотографиями', width: 1536, height: 1024 },
  label: 'Иллюстрация услуги',
}

export const photographer = {
  name: 'Александр',
  photo: { src: `${root}/behind/photographer.webp`, alt: 'Александр, фотограф MOMENTO', width: 1365, height: 2048 },
  position: '50% 32%',
  approach: 'Для меня фотография — это возможность сохранить живые эмоции, естественный свет и детали, из которых складывается история.',
  collaboration: 'Перед съёмкой мы обсуждаем идею, место и настроение. В процессе я помогу чувствовать себя свободнее в кадре.',
}

export const photographySteps = [
  { title: 'Знакомство', text: 'Обсуждаем идею, дату и место съёмки.' },
  { title: 'Подготовка', text: 'Подбираем формат, образы и продолжительность, обсуждаем условия аренды студии.' },
  { title: 'Фотосессия', text: 'Встречаемся на выбранной локации и снимаем.' },
  { title: 'Обработка', text: 'Отбираем и обрабатываем фотографии.' },
  { title: 'Воспоминания', text: 'Передаём готовые фотографии через онлайн-галерею.' },
] as const

export const photographyFaq = [
  { question: 'Что, если я не умею позировать?', answer: 'Во время съёмки я подскажу, как расположиться и куда смотреть.' },
  { question: 'Как подготовиться к фотосессии?', answer: 'Заранее обсудим идею, локацию, настроение и подходящие образы.' },
  { question: 'Входит ли аренда студии в стоимость?', answer: 'Условия аренды и итоговую стоимость согласуем при выборе студии.' },
  { question: 'Сколько фотографий я получу?', answer: 'Количество обработанных фотографий зависит от формата и продолжительности съёмки. Согласуем его заранее.' },
  { question: 'Когда будут готовы фотографии?', answer: 'Срок зависит от объёма работы. Точную дату готовности согласуем до съёмки.' },
  { question: 'Как я получу готовые фотографии?', answer: 'Через онлайн-галерею. По ссылке можно посмотреть и скачать готовые кадры.' },
  { question: 'Можно ли перенести фотосессию?', answer: 'Перенос возможен по договорённости. Сообщите заранее.' },
  { question: 'Можно ли заказать фотокнигу после съёмки?', answer: 'Да, обсудим персональную фотокнигу из ваших кадров.' },
]

export interface PhotographyCrossSell {
  service: ServiceSlug
  title: string
  description: string
}

/** Small product image comes from config/services.ts (`image`) — one source for all pages. */
export const photographyCrossSell: PhotographyCrossSell[] = [
  {
    service: 'photobooks',
    title: 'Фотокниги',
    description: 'Печатные фотокниги, которые сохранят ваши истории не только в цифровом формате.',
  },
  {
    service: 'photozones',
    title: 'Photo Zones',
    description: 'Индивидуальные фотозоны для свадеб, праздников и мероприятий.',
  },
  {
    service: 'booth',
    title: 'AI Photo Booth',
    description: 'Интерактивная фотобудка, которая подарит гостям необычный опыт и яркие воспоминания.',
  },
]
