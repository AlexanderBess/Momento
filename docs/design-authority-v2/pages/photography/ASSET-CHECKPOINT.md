# MOMENTO — DA2-P01.5.5 Asset Checkpoint

Design Authority v2.0 · Photography · Warm Memories

Repository: `AlexanderBess/Momento`  
Branch: `feature/design-authority-v2`  
Release target: 2026-12-08  
Status: пакет готов; Git checkpoint не создан.

## 1. Новые production-файлы (10)

| Asset ID | Путь от корня | Источник | Размер px | Байт | Alpha | Статус |
|---|---|---|---:|---:|---|---|
| PH-HERO-01 | `public/images/pages/photography/hero/family-story.webp` | `family-story.webp` | 1122 × 1402 | 204062 | Нет | Утверждён |
| PH-HERO-02 | `public/images/pages/photography/hero/love-story.webp` | `3I4A7086.webp` | 1323 × 2048 | 151782 | Нет | Подобран |
| PH-HERO-03 | `public/images/pages/photography/hero/personal-story.webp` | `DSCF6050.webp` | 1152 × 2048 | 58698 | Нет | Подобран |
| PH-STORY-01 | `public/images/pages/photography/stories/individual.webp` | `DSCF6113.webp` | 1152 × 2048 | 270062 | Нет | Подобран |
| PH-STORY-02 | `public/images/pages/photography/stories/love-story.webp` | `3I4A7091.webp` | 2048 × 1365 | 58146 | Нет | Подобран |
| PH-STORY-03 | `public/images/pages/photography/stories/family.webp` | `DSCF5877.webp` | 2048 × 1152 | 42334 | Нет | Подобран |
| PH-STORY-04 | `public/images/pages/photography/stories/events.webp` | `events.webp` | 1536 × 1024 | 87254 | Нет | Утверждён |
| PH-STORY-05 | `public/images/pages/photography/stories/personal-brand.webp` | `DSCF2751.webp` | 1365 × 2048 | 254322 | Нет | Временный |
| PH-BEHIND-01 | `public/images/pages/photography/behind/photographer.webp` | `DSCF6131.webp` | 1365 × 2048 | 142286 | Нет | Подобран |
| PH-BEYOND-04 | `public/images/pages/photography/beyond/memory-silk.webp` | `memory-silk.webp` | 1942 × 809 | 137318 | Да | Визуально согласован; проверка предметов в браузере отложена |

Суммарно: 1406264 байт (1.341 МиБ). ZIP: 1405686 байт.

## 2. Существующие ресурсы (5 основных + 2 опциональных)

Повторно получены из GitHub по указанной ветке в режиме чтения. Проверены сигнатуры RIFF/WEBP, заголовки размеров, флаг alpha и длина данных; полная декодировка в локальном окружении не выполнялась. Не включены в ZIP.

| Asset ID | Путь от корня | Размер px | Байт | Alpha | Назначение | Git blob SHA-1 |
|---|---|---:|---:|---|---|---|
| PH-STORY-06 | `public/images/pages/home/sections/graduation-memories.webp` | 1536 × 1024 | 263346 | Да (флаг) | Основной | `a5a08dc42cdcdf66679677be2416ec1f0eca62b3` |
| PH-BEYOND-01 | `public/images/photobooks/hero/open-book.webp` | 1178 × 473 | 67990 | Да (флаг) | Основной | `552913c4eaf6c4b9c8a0ca999193a0f0b170d2e8` |
| PH-BEYOND-02 | `public/images/shared/services/printing.webp` | 1448 × 1086 | 369564 | Да (флаг) | Основной | `c66cc38812cd022f6d046285a0e15b48a5238c96` |
| SHARED-ART-01 | `public/images/shared/art/warm-light-wave.webp` | 1536 × 1024 | 153542 | Да (флаг) | Основной | `95b5d063c8f3619d5a088dc7851f49966ac4fbdb` |
| SHARED-ART-02 | `public/images/shared/art/lavender-veil.webp` | 1536 × 1024 | 212252 | Да (флаг) | Основной | `d502e384b3c4b47ec3d3eb5cf076d1122a4ad2` |
| PH-BEYOND-03 | `public/images/photobooks/hero/closed-sand.webp` | 481 × 537 | 78488 | Да (флаг) | Опциональный | `61c02049b2395ed051f0700880d96849b767f6e5` |
| SHARED-DECOR | `public/images/shared/decor/signature-ribbon.webp` | 1024 × 1536 | 156282 | Да (флаг) | Опциональный | `4421c22c3e00661badec17ccae24e8a0810079c0` |

Основные существующие: 1066694 байт. Опциональные: 234770 байт. Общий размер 15 обязательных ассетов: 2472958 байт (2.358 МиБ); с двумя опциональными: 2.582 МиБ. Это сумма файлов, не начальная загрузка страницы.

## 3. Отложенный ассет

PH-BEHIND-02 — `public/images/pages/photography/behind/working-moment.webp`: отсутствует, не включён в релиз. Behind the Moment использует один портрет и личное обращение. Не создавать ссылки на отсутствующий файл.

## 4. Проверка новых файлов

- Все 10 файлов успешно полностью декодированы Pillow, WebP, один кадр, RIFF-структура корректна. ZIP CRC проверен; SHA-256 каждого извлечённого файла совпадает с исходным.
- Семь фотографий совпадают побайтово с предыдущим архивом DA2-P01.5.2; три новых — с ранее присланными WebP. Не выполнялись кадрирование, ресайз, ретушь, повторное кодирование или генерация.
- EXIF и XMP отсутствуют во всех десяти файлах. ICC оставлен без изменений; у family-story.webp встроенный ICC отсутствует, цветовое пространство не подтверждено метаданными.
- Все 10 файлов используют VP8 (lossy). Исходные значения quality/method не подтверждаются. Ткань не соответствует исходному требованию Lossless, но сохраняется согласованный WebP без повторной компрессии.
- Для ткани alpha 0–255, прозрачные и непрозрачные пиксели подтверждены; точное распределение: 40.513% полностью прозрачных, 59.44% частично прозрачных, 0.047% непрозрачных. В центральной зоне (x=350–1499, y=350–549) все значения alpha ≥250/255, то есть поверхность практически непрозрачна; 57,557% всех пикселей имеют alpha ≥250.
- Визуальная проверка полной предметной композиции, перспективы и контактных теней остаётся задачей DA2-P01.8.
- Фотографии с людьми публиковать только после подтверждения прав и необходимых согласий, включая семейный кадр с ребёнком. Family Story и The Celebration маркировать как иллюстрации услуги; lifestyle-портрет не представлять как коммерческий заказ.

## 5. Контрольные суммы и происхождение

ZIP SHA-256: `f6eeb1cbee4a84e654451602821cf84597e3523a477362d8e7248e68c8ae0ce8`

| Asset ID | Происхождение | ICC | SHA-256 |
|---|---|---|---|
| PH-HERO-01 | AI-иллюстрация услуги | нет | `6f1731d40e2990ad2132da13e87098dab3f10c44f43588e57c74f42e96ff9d17` |
| PH-HERO-02 | Реальная фотография | sRGB | `f6ee23bf2829ab1f637c9e49e10bdb58aa3891d5add97d45ba4e841a6e917cfc` |
| PH-HERO-03 | Реальная фотография | sRGB | `7aa2cb910ce74ed18bf983fbb4a14f870371bd81d978123dbebcc0765339969c` |
| PH-STORY-01 | Реальная фотография | sRGB | `b595da34fd4b7f56cc8fb50babb163b74574c539310d374488d035fa4a36ee0a` |
| PH-STORY-02 | Реальная фотография | sRGB | `e72ed640b353629279ce3761ba8b17af7d786b97f57dd1e316a8478e8d9d3945` |
| PH-STORY-03 | Реальная фотография | sRGB | `27a3c28bca1c9232e97505cb3e94fed5e8591f24cf87e80f552e12287f5e8dc6` |
| PH-STORY-04 | AI-иллюстрация услуги | sRGB | `8690b31c3440fad961ddb42dfc2959779fc50f774f5ac1d931c21f908351e3c2` |
| PH-STORY-05 | Реальный lifestyle-портрет, не пример коммерческого заказа | sRGB | `2ffeac237509f5da62d43825917c86340cb58c3edb07111982e8c753b3a1b700` |
| PH-BEHIND-01 | Настоящий портрет фотографа | sRGB | `891e924f22d1a7e5c6357a81a8268865de2aa401b15ec4c5a0a068ae1420043e` |
| PH-BEYOND-04 | AI-декор | sRGB | `ed00a386438f9cdd0802edc2a6e0b5435eec5307fc44898f3c2b8b61db57e600` |

## 6. Implementation notes

- Существующие пути не дублировать. CSS-кадрирование через object-fit/object-position; не отрезать лица при адаптации.
- Desktop Beyond the Frame: общая ткань, независимые предметы; mobile: Vertical Collection. Не добавлять отдельные декоративные разделители без необходимости.
- PH-BEYOND-03 и SHARED-DECOR подключать только при композиционной необходимости.
- Фотографии не изменять под палитру сайта. Hero: приоритет основному кадру; остальные ресурсы загружать согласно видимости.
- Репозиторий не изменялся; после распаковки необходимо отдельно создать checkpoint.
