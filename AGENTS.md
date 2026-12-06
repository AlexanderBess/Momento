# Working on MOMENTO

MOMENTO is a Russian-language event-services site for Novosibirsk and Berdsk. Consult [MVP scope](docs/MVP_SCOPE.md), [project status](docs/PROJECT_STATUS.md) and the [backlog](docs/BACKLOG.md) selectively when relevant to the task, product scope, business requirements, or release planning. For localized UI changes, inspect only relevant components, styles, and design references. The 22 November deep audit and older architectural notes are historical. Verify current behavior in source.

Follow the [MOMENTO design system](docs/MOMENTO_DESIGN_SYSTEM.md) for UI changes and the [asset architecture](docs/ASSET_ARCHITECTURE.md) for imagery and asset paths.

## Design Authority

- For the homepage, shared shell and consultation panel, follow the owner-approved [Design Authority v2 homepage package](docs/design-authority-v2/pages/home/START-HERE.md). It supersedes v1 in that scope. Checkout continues to use the cart and lead handler. Consultation has a separate private Nitro endpoint.

- For Photography, follow the owner-approved [DA2 Photography package](docs/design-authority-v2/pages/photography/START-HERE.md). Section Continuity applies to new service-page work. Preserve previously implemented pages.

- Before any UI, UX, catalog or public-content change, read the [Design Authority overview](docs/design-authority/README.md), [Design Lock](docs/design-authority/DESIGN-LOCK.md) and task-relevant authority documents. Design Authority v1.0 is owner-approved and locked. If guidance conflicts, follow the latest confirmed decision in the [Decision Log](docs/design-authority/DECISION-LOG.md).
- Reuse existing tokens and components. Get explicit owner approval and record the decision before changing an approved design decision. Treat PENDING decisions as proposals. Keep release scope narrow and defer seasonal styling and speculative services until after launch.
- Report changed files, deviations, targeted checks actually run and blockers. Never invent prices, claims, contacts or proof of successful delivery. Follow the [release checklist](docs/design-authority/RELEASE-CHECKLIST.md) for release.

## Architecture and data

- Extend the existing Nuxt application. Pages and components live in `app/`, shared inquiry types in `shared/lead.ts` and delivery in `server/api/leads.post.ts`. Route all commercial inquiries through the shared cart, checkout and private Nitro handler.
- Reuse service data and position builders in `app/config/` and `app/lib/selection.ts`. Keep price and option validation consistent at the server boundary. Preserve existing browser cart/project formats and customer edits when changing configuration.
- Keep Telegram credentials in private runtime configuration. Use synthetic records and a local stub for transport testing. Record operational results without personal data or tokens.
- Business owners confirm bookings and maintain external business records. Standalone backend, database, CRM/admin, accounts and payments are outside this release. Preserve advanced photobook functionality when simplifying the public configurator.
- Use only owner-approved commercial claims, imagery, prices and legal copy. Track outstanding decisions in the backlog. Keep public copy in Russian and project planning documentation in English.

## Resource-efficient development

- Prioritize correctness, simplicity, and maintainability.
- Inspect only files directly relevant to the current task.
- Reuse existing components, utilities, types, and business logic.
- Do not repeat completed repository audits.
- Avoid unrelated refactoring and speculative architecture.
- Search before reading entire directories or large files.
- Do not create new documentation when existing documents can be updated.
- Keep tool output and implementation reports concise.
- Avoid repetitive progress messages and unnecessary explanations.
- Run focused validation for local changes.
- Run broader regression checks when changes affect shared logic, data contracts, or critical user flows.
- Run full production validation before release.
- Do not repeat successful checks unless subsequent changes invalidate them.
- Preserve existing user modifications.
- Never invent business requirements, commercial prices, or product specifications.
- Stop and report unresolved blockers instead of repeatedly attempting the same unsuccessful solution.
- Do not commit, push, or deploy without approval.
- Efficiency must never come at the expense of correctness, security, or data integrity.

## Verification and change discipline

Use npm and `package-lock.json`, with the Node version in `.nvmrc`. Inspect scripts in `package.json`. Select validation based on the change scope. For text-only or CSS-only changes, prefer focused visual checks when sufficient. Prefer file-level linting for localized code changes. Run typecheck when typed contracts, template expressions, or component logic are affected. Reserve full builds and broader regression checks for release validation, critical flows, or changes that require them. Run `npm run lint`, `npm run typecheck` and `npm run build` individually when diagnosing failures. Build requires font-provider access or available cached resources. Validate delivery against a running Nitro server when delivery behavior is affected and before release. Static-only output cannot handle inquiry submission.

Respect the approved task scope and implementation phase. Do not start unapproved phases or unrelated work. Keep unrelated working-tree changes intact, including untracked user documents. Report actual check results and secure approval before committing or pushing.
