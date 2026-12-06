# MOMENTO Design Authority v1.0

For the homepage, shared shell and consultation flow, start with the [approved v2 package](../design-authority-v2/pages/home/START-HERE.md). For Photography, start with the [approved v2 Photography package](../design-authority-v2/pages/photography/START-HERE.md). The v1 rules continue to apply elsewhere.
Статус: APPROVED / LOCKED. DA-01–08, все четыре акцентные палитры и Production Roadmap утверждены владельцем 02.12.2026. Версия: 1.0. Целевой выпуск: 04.12.2026, резерв 05.12.2026.

Единый источник дизайн-требований для владельцев, разработчиков и AI-агентов. Сначала коммерческая ясность, затем авторская эстетика. Не является свидетельством готовности к выпуску: код, маршруты, ассеты, цены, доставка заявок и политика данных не проверялись.

## Section Continuity and Living Flow

Use one continuous page canvas with transparent section backgrounds by default. When an approved design calls for an accent at a section join, place existing artwork behind the content without adding a divider or reserving extra vertical space. Palette and placement belong to the page. Previously approved pages retain their design.

For animated joins, reuse `LivingCanvasWave` and one page-level `useLivingFlow` instance. Follow [MP-07](../design-authority-v2/pages/home/MP-07-LIVING-FLOW.md) for geometry, visibility-based scheduling, an accessible pause control, static mobile and reduced-motion fallbacks, and cleanup when navigation removes the page. Photography uses two Warm Memories joins and one soft Lavender join.

## Порядок чтения
- BRAND-IDENTITY.md — неизменная философия и художественные принципы.
- DESIGN-TOKENS.json / DESIGN-SYSTEM.md — параметры и правила.
- SITE-ARCHITECTURE.md / PAGE-BLUEPRINTS.md — каталог, навигация, страницы.
- MOTION-SYSTEM.md — взаимодействия и доступность.
- ASSET-MANIFEST.md — необходимые визуальные материалы.
- DESIGN-LOCK.md / DECISION-LOG.md — контроль изменений и согласования.
- RELEASE-PLAN.md / RELEASE-CHECKLIST.md — реализация и выпуск.

В корне пакета находится AGENTS.design-authority.snippet.md: объединить с существующим AGENTS.md, не заменять его. Предлагаемые пути/ID — спецификация, не результат аудита репозитория. В спорных случаях актуальный подтверждённый DECISION-LOG имеет приоритет; открытые вопросы нельзя выдавать за утверждённые. Сезонный декор, расширенная бизнес-модель и конфигураторы — после запуска.
