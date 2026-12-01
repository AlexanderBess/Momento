# MOMENTO Asset Architecture v1.0

Owner-approved hybrid target structure, not a claim about current repository contents.

```text
public/images/
  brand/
  pages/
    home/hero/
    home/sections/
    ai-photobooth/hero/
    ai-photobooth/sections/
    ai-photobooth/how-it-works/
    photography/
    photobooks/
    about/
    events/
  shared/services/
  shared/decorations/
  shared/placeholders/
  catalog/ai-photobooth/models/
  catalog/ai-photobooth/ai-styles/
  catalog/ai-photobooth/print-formats/
  catalog/photobooks/formats/
  catalog/photobooks/covers/
  catalog/photobooks/materials/
  catalog/photobooks/colors/
  catalog/photobooks/layouts/
  portfolio/photography/
  portfolio/ai-photobooth/
  portfolio/photobooks/
  portfolio/events/
  legacy/photozones/ (optional later migration)
```

Brand: production identity and social metadata. Pages: unique editorial imagery. Shared: reusable assets. Catalog: equipment and configurator options, demo AI examples. Portfolio: only real work approved for public use. Create directories only when needed; no speculative products or services. Preserve existing photozone files and defer unrelated migration.

English lowercase semantic kebab-case names, no temporary versions or unnecessary size suffixes. Dedicated mobile files only for genuinely different compositions. Reuse identical assets rather than duplicating them. Use existing typed configs for shared/catalog assets; local paths are fine for unique sections. No mandatory global registry.

Prefer WebP for photography, JPEG when appropriate, SVG for vectors, JPEG/PNG for Open Graph (1200×630). Long-edge guidelines: hero 2400–3200px, banners 1800–2400, service cards 1200–1600, equipment 1200–1800, materials 600–1000, AI examples 1000–1600, portfolio 1600–2400. Do not upscale or recompress approved files unnecessarily. Use existing Nuxt Image provider, responsive sizes, intrinsic dimensions, actual LCP priority and lazy loading below fold. Verify deployment compatibility.

Keep originals, rejected variants, mockups and references outside Git in sibling Momento-Creative-Assets/ (per-page originals/, approved/, rejected/, mockups/; brand/references/). Never put private customer photos or uploads in public/ or Git. Generated illustrations are not actual client work; preserve demo disclosure. Do not automatically move/delete files outside repository.

For each new page provide an asset manifest: filename, target path, section, purpose, aspect ratio, actual dimensions, Russian alt, loading priority, provenance, disclosure, reuse. Migrate existing paths only within approved scope, update references and verify before removing obsolete paths.
