# Homepage composition and exact content

Order: shared Header → Signature Hero → Four Creative Worlds → The Art of Moments → Moments & Occasions → Signature CTA → shared Footer. Keep semantic `main`, skip link and headings. No standalone games/graduation banners, FAQ, portfolio, pricing section or extra promotions on homepage. Preserve separate service pages and old assets. All art is image-only; copy, buttons, icons and gradients are HTML/CSS/SVG.

## Header / Editorial Signature
Reuse sentinel-driven state and cart counter/drawer. At top of home, integrated visually with hero, not a solid floating card; after scroll compact floating warm-ivory surface with subtle shadow and stable header geometry (no layout jump). On non-home pages use safe existing surface unless equivalent integration verified. Logo on left, desktop «Услуги» disclosure with compact 2×2 colored service tiles, «О студии» (existing /about), «Контакты» (working contact action; see START-HERE), «Моя заявка» + existing count. No separate /services destination. Tiles: games/gamepad, photography/camera, books/book, printing/images; concise catalog-derived summary, no prices. Availability rules in START-HERE apply to actual links. Menu closes on Escape, outside click, route changes, selection; focus return unless navigation takes focus. Mobile compact [M] MOMENTO, labelled request icon + count and menu button. Menu immediately displays same 2×2 directions + studio/contact/request actions, no extra nested category screen required; preserve existing service page subnavigation if used elsewhere. Reuse dialog/scroll lock; avoid simultaneous overlays. No fake cart icon or second basket. Header must not obscure anchors, focused elements or short viewport content.

## Signature Hero / Hybrid Cinematic Composition
Reference `hero-approved.png`. Desktop 2-column optical layout with text left, original artwork right (art already has calm left), not two visibly rectangular panels. Layers: ivory base, desktop/mobile art, transparent foreground (photos/ribbon), HTML copy and shared header. Photo full-bleed within controlled hero with responsive crop; foreground scaled/positioned independently, no collision. H1 «Для моментов, которые важны.» (second phrase italic lavender), eyebrow «The Art of Moments», body «От живых эмоций до воспоминаний, которые можно держать в руках.», one CTA «Найти свою идею» → `#occasions`, not services or checkout. Natural anchor, scroll-margin for header, reduced-motion instant, focus target heading as needed. Desktop starting art 16:9, flexible hero ~640–810px at 1440; no fixed 100vh. At 390 mobile use separate 4:5 artwork; text/CTA first, then image blended into canvas. Keep face/book visible; foreground modest, may omit/reduce on very narrow screens if necessary to protect content (implementation proposal; report if used). No second CTA. Use actual production assets only.

## Four Creative Worlds / Cinematic Poster
`section#services`, H2 «Наши направления». Exactly 4 portrait 2:3 full-bleed poster cards in order below; desktop 4 across, mobile 2×2 including 320, tablet 2×2 when four would be cramped. Gap desktop ~16–24px, mobile 10–12px, radius restrained ~12–18px. Consistent lower overlay gradient and typography alignment. White titles, gold line icons and circle-arrow on actionable cards; enough contrast over artwork. Whole available card is one link. Use ordered local presentation metadata keyed to registry slugs, not duplicated catalog truth; new home image paths from manifest, existing shared image assets untouched. No hover description expansion. On mobile static imagery, title always visible; hide emotional subtitle where needed to avoid overcrowding, consistent with accepted QA. No pointer-only affordance. Unavailable cards keep visual poster but use accurate noninteractive status on production, no fake arrows; see release gate.

| Registry slug | Title | Subtitle | Icon |
|---|---|---|---|
| personal-adventures | Персональные игры | Проживать необычное | gamepad |
| photography | Фотосессии | Останавливать мгновения | camera |
| photobooks | Фотокниги | Сохранять истории | book-open |
| photo-gifts | Фотопечать | Придавать воспоминаниям форму | images |

MP-01 Glossy Lift on hover-capable desktop only; focus has equivalent visible affordance, no need to animate keyboard. Do not move objects outside card or reveal extra text. Keep visual focus and avoid compass crossing lower text (tune overlay/crop, no asset alteration).

## The Art of Moments / Signature Composition
`section#philosophy`. Eyebrow «THE ART OF MOMENTS»; H2 «У каждого момента своя история.» (second part italic); three principles H3 + descriptions:
- «Создаём.» — «Особенное рождается из личного.» (create.webp)
- «Проживаем.» — «Настоящие эмоции.» (experience.webp)
- «Сохраняем.» — «Воспоминания, которые остаются.» (preserve.webp)
Closing ornament and «Искусство создавать особенные моменты.» No numbering, no CREATE/EXPERIENCE/PRESERVE UI labels, no CTA, no borders or individual cards. Desktop editorial grid ~3:4:3, side copy above images, central image above its copy, center visual ~25–30% larger. Maintain DOM order create/experience/preserve; text remains in flow. Transparent artwork with contact shadows, shared canvas and soft sleeve-edge fade. Mobile alternating image/text rows (create image left, experience right, preserve left), narrow widths stack if readability demands; no decorative motion. Tablet gracefully collapse. MP-03 on desktop. This supersedes earlier draft blueprint mobile text-first stacks and technical numbering.

## Moments & Occasions / Editorial Showcase
`section#occasions` H2 «Для особенных моментов.» (italic accent), supporting «У каждого повода есть своя история.» Default gift. One shared structure, six selector buttons, one image slot left and copy/right recommendations, no grid of occasion posters. Desktop split ~56/44, image 4:3, tune crop/feather per art. Selectors one row when fits; mobile 2 columns × 3 rows, no horizontal scroll; image then copy then compact link rows. Keep desktop stable height for longest copy and 3 recommendations, no fixed clipping; mobile natural height. One coherent state; no autoplay, cart change or URL query needed. Recommendations derive from registry; verified deep link `/services/photobooks/graduation` and `/services/photobooks/personal` as relevant. Gate unavailable entries; no dead links or falsely available offerings. See interaction spec.

| ID / tab | Heading (normal / italic accent) | Description | Ordered recommendations |
|---|---|---|---|
| birthday / День рождения | Больше, / чем подарок. | Удивите близкого человека чем-то действительно личным. Создайте новый момент или сохраните историю, которая уже произошла. | games, photography, personal photobooks |
| couple / Для двоих | Только / ваша история. | Первое свидание, годовщина или просто желание побыть вместе. Превратите ваши чувства в особенное воспоминание. | photography, games, photobooks |
| family / Семья | То, что / останется с нами. | Детство, семейные встречи и искренние улыбки. Сохраните близость, которую невозможно измерить временем. | photography, photobooks, printing |
| graduation / Выпускной | Начало / новой главы. | Первые друзья, любимые учителя и годы взросления. Создайте память о времени, которое больше не повторится. | graduation albums, photography |
| gift / В подарок | Подарок / с вашей историей. | Для человека, у которого уже всё есть. Подарите ему нечто, созданное специально для него. | games, photobooks, printing |
| everyday / Без повода | Просто потому, / что жизнь прекрасна. | Не обязательно ждать праздника, чтобы создать новое воспоминание. Иногда самые важные моменты происходят в обычный день. | photography, printing, photobooks |

Use actual birthday/graduation images in manifest, not missing-file placeholders from QA HTML. Gift art is an editorial illustration, not a promise of package contents. Generated imagery is illustrative, not real client portfolio; avoid misleading claims and use unobtrusive disclosure as appropriate.

## Signature CTA / The Quiet Moment
Centered two-line H2 «У каждой истории есть начало.» with italic lavender second phrase, star, description «Расскажите нам о своей идее, а мы поможем превратить её в особенный момент.», single button «Обсудить идею» opens global contact panel. Airy pale lavender flowing from previous section (see DESIGN-SYSTEM), same shared ribbon asset used twice via CSS rotation/mirroring/scale, asymmetric placement at edges, less visible on phones. No generated UI and no photo background. MP-03 desktop. No checkout redirection or external social selection in CTA.

## Global Footer / Plum Signature
Deep Plum #352637 on all pages, light wordmark and typography, restrained gold headings. Desktop four columns: brand (logo, positioning, philosophy, Новосибирск и Бердск); directions; studio (О студии, Контакты, Моя заявка opens existing drawer or checkout consistent with existing behavior); contacts (phone, Telegram/VK, MAX if usable). Mobile brand, two navigation columns, contact block, legal/copyright; no accordion. Links use actual brand/nav config. Preserve policy link /privacy, real operator fields if provided, current year; no newsletter or unapproved URLs. Footer remains distinct from soft page flow. Provide accessible names for social icons; phone `tel:`. MAX has no verified direct URL: don't invent one. Do not promote placeholder contacts page or unsupported services as working links. Report pending owner verification.
