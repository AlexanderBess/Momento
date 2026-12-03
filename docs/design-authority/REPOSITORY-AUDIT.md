# MD-00 Repository Audit

Audited 2 December 2026 on `feature/momento-v3-production`, tracking the same-named origin branch. The baseline had 11 modified tracked files, 29 untracked files and no staged changes. This audit covers the working tree, including in-progress home, navigation and catalog work and newly generated assets. Target is 4 December 2026, with 5 December reserved for blocking fixes and release. Design Authority v1.0 is approved and locked. The current candidate is **NO-GO** under the [release checklist](RELEASE-CHECKLIST.md).

## Page readiness

| Route | Current source and release gap |
| --- | --- |
| `/` | `app/pages/index.vue` assembles the hero, four direction cards, games banner, occasion recommendations, approach, graduation and final CTA. The hero has responsive crops and a high-priority image. It still uses “The Art of Giving” as H1. Change to “Подарите особенное.”, reuse the composition, turn icon cards into visual collection links and align block order and signature CTA. Two cards are labelled in development in production. Occasion recommendations already filter against public availability and use real photography and photobook destinations. |
| `/services/photography` | Dedicated hero, formats, process, pricing, extras, photographer, FAQ and CTAs in `app/pages/services/photography.vue` and `app/components/photography/`. Working request entry point in source. Move pricing ahead of process, make studio/outdoor/individual/school routes or anchors clear, and replace empty hero, format and photographer frames with approved assets. Confirm packages, studio rental and turnaround. |
| `/services/photobooks` | Overview has hero, personal/graduation links, quality/material and process sections. Reuse `app/pages/services/photobooks/index.vue`, `app/components/photobook/PhotobooksHero.vue` and `PhotobooksLocalNav.vue`. Update the approved theme and use realistic product assets where available. |
| `/services/photobooks/personal` | Existing collection cards, book guide, FAQ and quote paths. Reuse collection and guide builders and preserve advanced studio/project compatibility, including the legacy `#studio` redirect. Fill product-example gaps and confirm purchasable sizes, finishes and materials. |
| `/services/photobooks/graduation` | Templates, school/kindergarten group order, quantity fields, process, FAQ and add action already exist. Template image entries are empty. Confirm approved collections, package contents, participant pricing or quote policy and minimum run. |
| Photo printing | `/services/photo-gifts` has a development-only catch-all stub titled «Фотоподарки». There is no dedicated «Фотопечать» page or order type. Confirm the public path and build the Rose Atelier page and shared request entry for photos, magnets and calendars. |
| `/services/personal-games` | Catalog points here. The only current page file, `app/pages/services/personal-adventures.vue`, issues a 301 here and preserves query and hash. The destination is a catch-all stub in dev and fails the production route validator. Build the Midnight Stories page and shared request entry at the existing destination. |
| `/about` | Existing hero, story, approach and final CTA in `app/components/about/`. Reuse them with confirmed geography, publication rights and monitored contacts. |
| `/checkout` | Multi-item selection, quantity/edit/remove, totals and quote labels, contact/event details, comment, consent and empty/sending/failure/receipt states exist. Align «Моя заявка» naming and complete the privacy, recovery and transport gates below. `/order` redirects here. |
| Supporting and hidden routes | `/contacts`, `/privacy`, `/faq` and `/portfolio` use the noindex `app/components/ui/PageStub.vue`. Contacts needs real details and privacy is already linked from checkout and footer. FAQ and portfolio can stay unpromoted. Booth and photozones retain code, are disabled in the catalog and gated on direct routes. There is no `/services` index. |

## Shared design and navigation

- Reuse `app/config/services.ts` and `app/config/navigation.ts` across home, header and footer. Production discovery and orderability include photography and photobooks only. The desktop sticky shell, bag counter and native mobile dialog are reusable. Both menus still nest services under «Услуги». Use direct category links with separate submenu toggles where needed, then verify Escape, focus return, route dismissal and a fixed row height. The footer already uses shared catalog links and conditional contact fields. Relevant components live in `app/components/layout/`.
- Reuse `app/assets/css/tokens.css` and `main.css`, the 1440 px container, and local Manrope and Noto Serif Display in `app/assets/fonts/`. Existing roles differ from locked values (background `#f6f3ed` vs `#F5F1E9`, primary `#72549a` vs `#715293`, desktop header 72 px vs 76 px). Map all brand roles and four approved service palettes to existing variables. Photography and photobooks have legacy palettes. Printing and games have no theme selectors.
- Reuse `BaseButton.vue`, `SectionHeading.vue`, `PhotoFrame.vue`, `FaqAccordion.vue`, `BaseDialog.vue` and `ToastHost.vue` in `app/components/ui/`. Verify card and CTA geometry, typography, grid, overspill and touch targets against [Design System](DESIGN-SYSTEM.md). Recover the existing original star for signature CTAs. The inspected `AppLogo.vue` is a text wordmark.
- `app/assets/css/transitions.css` uses route veil/reveal and timings longer than the locked 180 ms fade. Reuse reduced-motion handling and simplify motion on the commercial path. `PageLoader.vue` renders a non-interactive progress strip. Contrast, focus, reduced motion, text/CTA visibility and responsive layout need candidate verification.

## Catalog, checkout and delivery

- Photography package and extra prices are `null` in `app/config/photography.ts`. Current personal and graduation photobook request builders use an individual quote. `app/config/photobook/pricing.ts` still has a separate demo estimate for the advanced studio. Keep demo values out of public offers and check legacy cart display. Print and games lack orderable types in `app/types/service.ts`, builders, checkout editors and verified commercial terms.
- Reuse `app/composables/useCart.ts`, `useSelection.ts`, `useRequestDraft.ts`, `app/lib/selection.ts`, shared selection components and `shared/lead.ts`. Preserve saved selections and project formats. Add the two missing order types through the same request path. Keep customer edits and drafts available on recoverable errors.
- `app/lib/leads.ts` posts to `/api/leads`. `server/api/leads.post.ts` sanitizes and validates, then uses private Nitro runtime settings to call Telegram `sendMessage`. The normal success path returns a reference after Telegram accepts every part. Missing configuration and transport failures have explicit responses. Historical checks used a local stub. Current host configuration, actual recipient and live receipt are unverified.
- Before launch, require explicit consent at the server boundary. The sanitizer currently supplies consent as true and the handler validates with true. Commercial photobook lines are rebuilt server-side, while other lines can retain client-supplied prices and options. Validate new catalog entries and authoritative offer fields server-side. Resolve or qualify the retry promise against process-local idempotency and partial multipart sends. Verify recovery, fallback contact, and that the honeypot path cannot display a receipt for a legitimate request without delivery.

## Asset inventory

| Use | Reuse and outstanding evidence |
| --- | --- |
| Home hero and editorial | Use `public/images/pages/home/hero/hero-{desktop,mobile}.webp`, `sections/{momento-memories,graduation-memories,personal-games}.webp` and `decor/lilac-ribbon.webp`. These are the current source paths under `public/images/pages/home/`. Confirm rights, crops and concept labels. The games banner image is a candidate illustration. |
| Four collection cards and photography | `public/images/shared/services/{photography,photobooks}.webp` are existing demonstration card candidates. Confirm card art for print and games and obtain approved hero, shoot examples and photographer portrait. The photography card art does not establish a shoot portfolio. |
| Photobooks and About | Reuse `public/images/photobooks/hero/open-book.webp` and the four `closed-*.webp` covers, plus relevant `public/images/about/*.webp`. Confirm founder and subject consent. Fill or approve alternatives for personal and graduation examples, templates and product materials. |
| Print, games and mark | No dedicated print hero or photo/magnet/calendar set, distinct three-world game media, or publishable Operation Iskra example was identified. Confirm the original star source, real game permissions and anonymization, or obtain an explicit owner-approved replacement. Label the three world concepts and other illustrations visibly. |

SHA-256 matched every same-name pair across the two directories. Each file below also exists under `public/images/hero/`. No `/images/hero/` use was found in the inspected app/shared source.

| Folder under `public/images/pages/home/` | Byte-identical pairs |
| --- | --- |
| `hero/` | `hero-desktop.webp`, `hero-mobile.webp` |
| `sections/` | `graduation-memories.webp`, `momento-memories.webp`, `momento-approach.webp`, `personal-games.webp` |
| `decor/` | `lilac-ribbon.webp` |

`sections/momento-approach.webp` is a duplicate candidate outside the current home composition. All copies remain in place.

## Release priorities and implementation order

**P0.** Complete all four discoverable, orderable directions and their agreed content and imagery. Obtain owner approval for service coverage, prices/units or individual-quote terms, packages and materials, production and delivery times, print source requirements and pickup, and game device/delivery terms. Publish approved operator/privacy/consent copy and a monitored contact on Contacts, footer and checkout recovery. Confirm rights or agree replacements. Verify the shared request across mixed orders, server validation, retry/recovery and real private-group receipt. Close responsive, accessibility, preview, runtime and rollback gates with candidate evidence. Reducing the four-direction scope requires explicit owner approval.

**P1.** Defer extra occasion variants, secondary illustrations and decorative hover polish where the owner accepts the simpler launch. Revisit legacy image copies only after confirming references and receiving separate approval.

| Package | Minimal next work after owner review |
| --- | --- |
| MD-01 | Map the locked brand and four service themes onto the existing CSS tokens and local fonts. |
| MD-02 | Align shared header, footer, direct category links and submenus, collection cards, signature CTA and motion. Use one catalog source and keep unavailable routes out of public discovery. |
| MD-03 | Align home hero copy and section order, wire the existing images and four linked visual cards, and keep only working occasion recommendations. |
| MD-04 | Keep photography’s existing layout, clarify approved formats, bring pricing forward and connect approved imagery and terms. |
| MD-05 | Update photobook overview, personal and graduation pages with approved product visuals and terms. Preserve existing order builders and saved projects. |
| MD-06 | Ship print route, categories and quote or approved price fields. Connect its item builder and validator to the shared request. |
| MD-07 | Ship games route at the current destination, approved media and offer terms, plus the shared request entry. Verify the compatibility redirect. |
| MD-08 | Finish About, Contacts, policy and checkout, including edits for new items, server-side consent validation and failure recovery. |
| MD-09 | Confirm the commercial decisions, run candidate QA and authorized preview verification, obtain real operator receipt and owner go/no-go, then run smoke after an authorized deployment. Follow the [locked roadmap](RELEASE-PLAN.md) and [release checklist](RELEASE-CHECKLIST.md). |

Owner content, rights, terms and operator decisions can progress alongside MD-01/02. Agree catalog and request data shapes before wiring MD-06/07 into MD-08.

## Validation and deployment

`package.json` provides `dev`, `lint`, `typecheck`, `build`, `check` (lint → typecheck → build), `preview` and `generate`. Use npm, `package-lock.json` and Node `24.22.2` from `.nvmrc`. No automated test script or deployment script was identified in the inspected paths. `scripts/recolor-cover.cjs` is asset tooling. Use the Node-capable Nitro artifact (`node .output/server/index.mjs`) for preview and production intake. Static `generate` cannot deliver inquiries. Confirm target host, private configuration, HTTPS, monitoring and rollback using the [operational checklist](../PRODUCTION_CHECKLIST.md).

MD-00 performed static route/component/config inspection, focused asset path and reference checks, SHA-256 comparison of the seven pairs, and Git/documentation checks. No browser, runtime, lint, typecheck, build, transport, preview or deployment checks ran. Stop here for owner review.
