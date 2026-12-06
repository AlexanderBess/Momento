# DA2-P01.6 — Photography implementation authority
Owner-approved design direction and proposed implementation rules, 2026-12-06. Target: `feature/design-authority-v2`, `/services/photography`, release target 2026-12-08. Remote Git tree inspected: `c609dc4b44dbe65d0d4eba64a5bd012c7efc5bd8` (tree identifier, not commit). All ten new asset paths present remotely; local status not inferred.

## Read order
1. `AGENTS.md`, task-relevant existing design lock / decision log, then this file, `PHOTOGRAPHY.md`, `BOOKING-CONTRACT.md`, `ACCEPTANCE.md`, `ASSET-MANIFEST.json` and `REFERENCES.md`.
2. Use homepage DA2 shared authority for shell, Contact Panel and MP-07. No broad repository audit. Inspect only mapped sources and direct callers. Visual references are artistic authority, not exact text, prices, photos or CSS. Latest owner decisions supersede old page-specific v1 rules only for photography. New technical choices in this package are proposed implementation defaults, subject to owner review; do not invent business conditions.
3. Implement in one scoped session with internal checkpoints: commercial contract and editor/server, page and styles, focused QA. Read original references individually as needed, not every large composite. No new dependency, asset generation, site-wide refactor, checkout redesign, pricing approval, new service, deployment, commit or push.

## Source audit and reuse map
| Current source | Action |
|---|---|
| `app/pages/services/photography.vue` | Keep SEO, service meta, route lifecycle; replace composition with seven sections, page-local modal; preserve cart hydration and reset. |
| `app/components/photography/PhotographyHero.vue` | Rewrite layout, use three production images. |
| `PhotographyFormats.vue` | Evolve into editorial five-direction gallery + graduation; retain anchor compatibility. |
| `PhotographyPricing.vue` | Remove from page render; reuse useful order logic in new `PhotographyBookingModal.vue`. No standalone package grid. |
| `PhotographyExtras.vue` | Replace old cross-sell with Beyond the Frame (e.g. `PhotographyBeyond.vue`). |
| `PhotographerIntroduction.vue`, `PhotographyProcess.vue`, `PhotographyFaq.vue`, `PhotographyCta.vue` | Evolve existing sections. |
| `PhotographyStickyCta.vue` | Stop rendering; retain file unless truly necessary to remove. |
| `PhotographyFrame.vue`, `ui/PhotoFrame.vue` | Reuse image handling where suitable; support object-position and actual dimensions without changing unrelated consumers. |
| `app/config/photography.ts` | Consolidate images, five directions, nullable hourly rates, FAQ, copy; retain legacy package definitions/IDs. |
| `app/lib/selection.ts` | Extend only photography config reader and item builder; keep stable cart key and generic rebuild dispatch. |
| `app/composables/usePhotographyOrder.ts` | Extend page draft; existing hydration, addToSelection, submit and reset. |
| `app/components/selection/editors/PhotographyEditor.vue` | Share new fields/validation with booking modal; preserve legacy edit support. `ItemEditor.vue` remains shared host. |
| `app/components/ui/BaseDialog.vue` | Native dialog, scroll lock, slots and guarded closing. Add opt-in variant if needed; defaults for other consumers unchanged. |
| `app/components/ui/FaqAccordion.vue` | Currently multiple open; add opt-in exclusive group (unique name via useId or tested equivalent). Preserve default behavior. |
| `app/layouts/default.vue`, `AppHeader`, `AppFooter`, `ContactPanel`, `useContactPanel` | Reuse unchanged, final CTA calls openContact. |
| `app/components/decor/LivingCanvasWave.vue`, `useLivingFlow.ts`, `app/plugins/reveal.ts`, `app/components/home/ServiceCard.vue` | Reuse motion engine and existing reveal/hover patterns; no forced waves at boundaries. |
| `app/assets/css/tokens.css`, `fonts.css`, `home.css` | Local Noto Serif Display/Manrope exist. Scope new styles to photography, no homepage style changes. |
| `app/config/services.ts`, `app/config/navigation.ts`, `app/pages/services/[slug].vue` | Registry authority for live links; preserve #formats/#examples/#pricing/#school-example/#custom-request deep links or equivalent aliases. Printing is development-only. |
| `app/composables/useCart.ts`, `useSelection.ts`, `app/pages/checkout.vue`, `app/lib/leads.ts` | Reuse existing cart and checkout. Cart key photography is single-position, confirmation before replacement, outcome can be cancelled. No checkout redesign. |
| `shared/lead.ts`, `server/utils/leadMessage.ts`, `server/api/leads.post.ts` | Existing checkout sends config/details. Server presently rebuilds commercial photobooks only, trusts photography client price snapshot. Add narrowly scoped photography normalizer and validate new fields, rebuild canonical details/quote. Keep explicit consent, delivery, idempotency and other services unchanged. |

## Documentation
Add a minimal photography scope pointer to existing AGENTS.md / Design Authority overview and decision log if required by repository guidance; record Section Continuity as global principle, without retroactively altering homepage or other pages. Preserve v1 history. No duplicate general documentation.

## Known blockers
No approved hourly prices, counts, delivery dates or studio inclusion policy in current config; keep null/quote wording. Printing route `/services/photo-gifts` is dev-only, never link a production 404 or change availability. PH-BEHIND-02 deferred. Real photo permission/rights (especially child photo), photographer's final first-person copy, final pricing, legal/delivery release checks pending. The Beyond HTML prototype did not establish actual full product/fabric compatibility; check in browser. Do not claim production readiness from this page task alone.
