# OPT-06.1 — Homepage & Design Foundation

Implement the approved homepage and both foundational standards in one task. Read AGENTS.md, docs/MOMENTO_DESIGN_SYSTEM.md and docs/ASSET_ARCHITECTURE.md. These documents and this specification supersede earlier homepage prompts and asset paths. Attached mockup is a composition reference only; explicit requirements prevail.

## Workflow
Verify branch feature/design-system-optimization and git status; preserve user changes. Inspect only relevant app/ components, styles, configs, assets and package scripts. Reuse existing architecture. No repeated audit, separate plan, unrelated refactor, commit, push or deploy. If branch differs, report before switching. Add concise links to both standards in AGENTS.md without duplicating them.

## Foundation and assets
Integrate tokens and fonts into existing styling, no duplicate system. Apply shared header/footer and foundation; do not redesign internal pages. Verify actual font loading. Use supplied nine images at paths below; do not regenerate or recompress. Inspect actual files and existing logo. External logo reference is not a production asset; use approved existing SVG if available, otherwise report missing production logo. Update affected references, avoid duplicates, preserve unrelated assets. Remove old paths only after checking references. Do not migrate unrelated pages or photozones.

## Homepage
1. Header: original logo, accessible services dropdown with AI-фотобудка, Фотосъёмка, Фотокниги; О нас, existing selection/cart and purple inquiry CTA. Hide photozones from public navigation and homepage discovery, preserve implementation and saved selections. Do not expose future events or unconfirmed contacts. Preserve Escape, focus and mobile navigation.
2. Hero: asymmetric editorial composition, eyebrow «ФОТОУСЛУГИ ДЛЯ ВАШИХ СОБЫТИЙ», H1 «Сохраняем ваши главные моменты», purple genuine italic on «моменты», concise description of three services, «Выбрать услуги», «Новосибирск · Бердск». Main birthday image plus graduation and corporate secondary images. Printed-photo layering, restrained rotations, subtle lines; no wedding-dominant replacement. Adapt mobile composition.
3. Services: three vertical image-first cards on desktop, approved imagery, title, concise description and accessible link to existing routes. Individual atmospheric accents, consistent layout; no invented prices.
4. AI feature: eyebrow «AI-ФОТОБУДКА», heading «Новый взгляд на ваши фото», concise AI transformation explanation, approved booth and AI prints image, ink-blue atmosphere, purple «Подробнее» linking to existing service. Preserve rental, operator and printing terms; no unconfirmed capabilities.
5. Approach: replace generic Why Us, eyebrow «ПОДХОД MOMENTO», heading «Внимание к каждому моменту», purple italic «моменту», approved image and concise brand copy. Principles: «Индивидуальный подход», «Внимание к деталям», «Воспоминания на годы». No fabricated achievements.
6. Graduation: eyebrow «ВЫПУСКНЫЕ АЛЬБОМЫ», heading «Истории, с которых всё начинается», school and kindergarten description, approved two-album image, muted olive atmosphere secondary to brand, purple «Подробнее» linking to existing photobooks page or existing graduation anchor. No invented routes or prices.
7. Final CTA: «У каждого момента своя история», «Давайте создадим вашу вместе», purple «Создать заявку» using existing inquiry flow, service area, brand star and subtle lines; no extra photo.
8. Footer: original logo, three active service links, About, verified existing contact channels only, service area, privacy link and copyright. No invented legal details.

## Asset manifest
All nine images are generated demonstration imagery, not client work. Preserve visible appropriate disclosure. Alt suggestions below should be checked against actual images; decorative duplicates may use empty alt. Dimensions are actual file dimensions, not upscaling targets. Hero and section images are page-specific; shared service images are reusable.

| Path | Actual pixels | Russian alt suggestion | Loading |
|---|---|---|---|
| `public/images/pages/home/hero/birthday.webp` | 1535×1025 | Семейный праздник с именинницей и тортом | Hero; prioritize only actual LCP |
| `public/images/pages/home/hero/graduation.webp` | 1535×1025 | Выпускники на улице | Hero; prioritize only actual LCP |
| `public/images/pages/home/hero/corporate.webp` | 1199×1312 | Гости корпоративного мероприятия | Hero; prioritize only actual LCP |
| `public/images/shared/services/ai-photobooth.webp` | 1254×1254 | Белая AI-фотобудка MOMENTO | Lazy below fold |
| `public/images/shared/services/photography.webp` | 1254×1254 | Фотоаппарат на штативе со стороны дисплея | Lazy below fold |
| `public/images/shared/services/photobooks.webp` | 1086×1448 | Открытая фотокнига и стопка книг | Lazy below fold |
| `public/images/pages/home/sections/ai-photobooth-feature.webp` | 1536×1024 | Фотобудка и примеры AI-портретов | Lazy below fold |
| `public/images/pages/home/sections/momento-approach.webp` | 1536×1024 | Фотоаппарат и напечатанные фотографии | Lazy below fold |
| `public/images/pages/home/sections/graduation-albums.webp` | 1536×1024 | Школьный и детсадовский выпускные альбомы | Lazy below fold |

## Exclusions
No portfolio, testimonials, Collections, event organization, new prices, commercial terms, cart contracts, checkout changes, Nitro delivery, Telegram, photobook configurator changes, new dependencies or speculative frameworks. Preserve existing routes and hidden photozone functionality. No real customer inquiry submissions.

## Validation and acceptance
Follow AGENTS.md. Check 360, 390, 768, 1024, 1440 and 1920px widths where browser tooling is available: no overflow, readable Cyrillic, intentional cropping, spacing, touch targets, no image-related layout shifts. Verify all nine assets, original logo, actual fonts, purple primary CTAs, links, dropdown, mobile navigation, keyboard focus, reduced motion, selection/cart and inquiry routing. Smoke-check shared layout on internal pages, no unintended redesign. Search stale migrated references and broken image requests. Run focused lint and typecheck when relevant; broader checks when justified by shared changes. Do not repeat successful checks unless invalidated. Report unavailable tooling or font access explicitly.

## Final report
Concise summary, changed files, token/font integration, asset path changes, documentation links, actual validation results, desktop/mobile screenshots if available, remaining blockers and legacy directories, git status. Stop for owner review. No commit, push, deploy or next phase.
