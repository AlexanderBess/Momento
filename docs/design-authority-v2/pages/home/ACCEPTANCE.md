# DA2-06 implementation acceptance and evidence

## Scope gate / before changes
Check branch and working tree; preserve user edits. Verify all manifest paths and hashes (15 new files); reused files exist. Existing remote tree inspection found 15 paths, not remote byte verification. Confirm current source for component names, existing theme tokens, catalog availability and consent. Reconcile authority in AGENTS/docs without deleting historical rules. Do not rerun whole repository audit. If assets missing or unexpected conflicts, report specific issue, no replacement generation. Current DA2-05 approval is for design/spec prep; execution starts when owner sends Codex prompt.

## Visual acceptance
- V01 Exact section order, no extra sections; all eight approved components recognizable against individual references, not a reimagined design. All copy/controls HTML, correct fonts and original 17 assets.
- V02 Seamless Editorial Flow is P0: no hard hero bottom, harsh occasion photo-to-surface join or sudden lavender CTA band; warm ivory base (not white); coherent, subtle depth; intentional crisp plum Footer. Compare at 1440 and 390 plus 1920, 1024, 320; include cropped transition captures. Owner visual review required; machine check alone cannot prove aesthetics.
- V03 Hero desktop/mobile art variants correct; face, book, text, CTA visible, no foreground collision; no double CTA.
- V04 Four poster designs / order, 4 desktop and 2×2 phone, consistent alignment/contrast, touch no hover animation, correct availability treatment.
- V05 Philosophy asymmetric desktop, larger center, alternating mobile, no numbered labels or CTA, natural sleeve edge and no visible alpha halos.
- V06 Occasions default gift, all six real pictures, accurate copy and ordered valid recommendations; desktop stable panel; no horizontal selector scroll; no masked faces or objects.
- V07 CTA quiet, asymmetrical ribbons without text overlap, global plum Footer on home and at least photography/photobooks; actual logo/links validated or explicit deviations.
- V08 Form desktop modal/mobile sheet, no clipping with keyboard or zoom; state/error/success consistent.

## Functional / accessibility
- F01 Header initial/floating state, menu click/keyboard/outside/Escape, route change, focus restore; no header jumps or inaccessible nav. Mobile menu and selection drawer never fight for overlay/focus.
- F02 Hero anchor works on mouse/keyboard, direct hash and reduced motion, heading not hidden under header.
- F03 All six tabs switch rapidly, selected state, keyboard, consistent art+content+links, no stale response or auto-switch; validate all live route destinations and hashes in prod preview. No inaccessible dev-only pages or false orderability. Full four actionable services is a later launch gate, not permission to bypass availability in homepage PR.
- F04 Real selection count, drawer, mixed currently supported services, checkout, reload persistence and saved photobook project reopen. Existing routes, data and form compatibility preserved.
- F05 Consultation all four methods with required contact and optional fields, unchecked consent, invalid inputs, repeated submit, keyboard, cancel, retry; mock success only after server response; mock transport failure/missing config/network error show retained values; direct server request with false/missing consent rejected in both APIs. Rate limiting and honeypot verified; secrets not sent client-side. No live send without authorization.
- F06 Tab order, visible focus, semantic landmarks/headings, accessible names, contrast (4.5:1 normal text, 3:1 large/UI as appropriate), touch controls, 200% zoom, reduced motion. No autoplay or focus traps outside open dialogs. No JS error/hydration mismatch or horizontal overflow.

## Test matrix
Browser screenshots at 1440×900 and 390×844 full-page, plus 1920×1080, 1024×768, 768×1024, 360×640, 320×640 and short landscape 844×390; capture header menu, all occasion states, contact initial/error/success on desktop/mobile, transition crops and at least two service pages shell. Browser dev then built Nitro smoke. Test image loading (network no duplicate hero eager downloads, correct lazy behavior and no broken asset). Use local mock receiver, not real credentials. Run targeted lint/typecheck during work then `npm run check` once at end (lint/typecheck/build), `git diff --check`. If a command cannot run, state why, don't mark passed. No adding unrelated testing dependencies. Existing QA JSON reflects standalone HTML only, not Nuxt verification. Save screenshots in ignored cache or owner-designated artifact location; provide paths and summary, not huge checked-in screenshots of every test.

## Release gates (not a deploy instruction)
Owner final visual acceptance, all 4 dedicated service pages and routes genuinely available, commercial data and coverage approved, legal operator/privacy/consent verified, real monitored contact and authorized live operator receipt, hosting/runtime/security/rollback checks. No production release in DA2-06. If MAX URL/actual logo/consent text/real delivery remain unknown, report them explicitly. Keep original assets and unrelated pages. No unapproved new offers/prices or phantom links.

## Final report template
Summary; changes grouped by shell/home/contact; comparison screenshots and deviations; actual checks and pass/fail; unresolved blockers; working tree state; next owner review. Do not claim production ready merely because build passes. No commit/push/deploy without request.
