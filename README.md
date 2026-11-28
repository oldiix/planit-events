# PlanIt Events

**PlanIt Events** — односторінковий застосунок (SPA) для пошуку подій у парках Нью-Йорка. Користувач переглядає каталог подій і парків, фільтрує та сортує їх, зберігає події в обране з власними нотатками та планує свої події.

**Deployed version:** https://oldiix.github.io/planit-events/

## Предметна область

Тема №6 — **Event Planner**: каталог подій, фільтри, деталі, обране та власні події.

Дані надходять з відкритого API [NYC Open Data](https://opendata.cityofnewyork.us/) (без API key):

| Сутність | Датасет | Що містить |
|---|---|---|
| Події | `w3wp-dpdi` — NYC Parks Public Events | назва, дата, опис, категорії, парк, реєстрація |
| Парки | `enfh-gkve` — Parks Properties | назва, тип, район, адреса, площа |

Сутності пов'язані: подія містить ідентифікатор парку, тому зі сторінки події можна перейти до парку, а на сторінці парку показано його події.

## Можливості

- **Events** — каталог подій: пошук, фільтр за категорією та районом, сортування за датою або назвою, пагінація. Усі фільтри зберігаються в URL.
- **Event details** — повна інформація про подію, посилання на парк, реєстрацію та сторінку NYC Parks.
- **Parks** — каталог парків з пошуком, фільтром за районом і пагінацією; сторінка парку зі списком його подій.
- **Favorites** — збережені події з власними нотатками (форма з валідацією).
- **My events** — створення, редагування та видалення власних подій (CRUD).
- Світла / темна тема, що зберігається після перезавантаження.

## Технології

React 19, TypeScript, Vite, React Router, TanStack Query, Zustand, React Hook Form + Zod, SCSS + BEM, ESLint.

## Запуск

Потрібен Node.js 22.22 або новіший.

```bash
git clone https://github.com/oldiix/planit-events.git
cd planit-events
npm install
npm run dev
```

Застосунок відкриється за адресою `http://localhost:5173/planit-events/`.

| Команда | Що робить |
|---|---|
| `npm run dev` | запуск у режимі розробки |
| `npm run build` | перевірка TypeScript і production-збірка |
| `npm run lint` | перевірка ESLint |
| `npm run preview` | перегляд production-збірки |

Деплой на GitHub Pages виконується автоматично через GitHub Actions (`.github/workflows/deploy.yml`) після кожного злиття в `main`.

## Маршрути

| Маршрут | Сторінка |
|---|---|
| `/events?search=&category=&borough=&sort=&page=` | каталог подій |
| `/events/:eventId` | деталі події |
| `/parks?search=&borough=&page=` | каталог парків |
| `/parks/:parkId` | деталі парку та його події |
| `/favorites` | обрані події з нотатками |
| `/my-events` | власні події |
| `*` | сторінка 404 |

## Архітектура

Проєкт організовано за підходом **feature-first**: код згруповано за функціональністю, а спільне винесено в `shared`.

```
src/
├── app/              кореневий компонент, маршрути, layout, сторінка 404
├── features/
│   ├── events/       каталог і деталі подій
│   ├── parks/        каталог і деталі парків
│   ├── favorites/    обране та нотатки
│   └── my-events/    власні події (CRUD)
└── shared/
    ├── api/          HTTP-клієнт, помилки, QueryClient, налаштування NYC Open Data
    ├── styles/       змінні, міксини, глобальні стилі та теми
    ├── theme/        store теми
    ├── ui/           повторно використовувані компоненти
    └── utils/        форматування дат
```

Кожна feature має однакову внутрішню структуру: `api/` (repository та query-хуки), `components/`, `pages/`, `hooks/`, `schemas/`, `store/`, `types.ts`.

**Шари та напрямок залежностей:**

```
pages / components  →  query-хуки (TanStack Query)  →  repository  →  httpClient  →  API
```

- **httpClient** (`shared/api/httpClient.ts`) — єдине місце з `fetch`; перетворює невдалі відповіді на `HttpError`.
- **Repository** (`eventRepository`, `parkRepository`, `myEventRepository`) — формує запити до API та перетворює відповіді API на моделі застосунку (`Event`, `Park`, `MyEvent`). UI не знає про формат API.
- **Query-хуки** (`useEventsQuery`, `useCreateMyEvent` тощо) — підключають repository до TanStack Query.
- **Компоненти** працюють лише з хуками та готовими моделями.

Features залежать від `shared`, але `shared` не залежить від features.

**Повторно використовувані UI-компоненти** (`shared/ui`): `PageHeader`, `StatusMessage` (loading / error / empty), `Pagination`, `Toast`, `ThemeToggle`.

## Server state та client state

| Тип | Інструмент | Що зберігається |
|---|---|---|
| **Server state** | TanStack Query | події, парки, події парку, власні події — дані, якими володіє джерело даних |
| **Client / UI state** | Zustand | обране з нотатками, тема, toast-повідомлення — дані, якими володіє користувач або інтерфейс |
| **URL state** | React Router | пошук, фільтри, сортування, сторінка |

- **TanStack Query** кешує дані, показує стани завантаження й помилки, повторює невдалий запит і автоматично оновлює список після mutation (`invalidateQueries`).
- **Zustand + persist** зберігає обране (`planit:favorites`) і тему (`planit:theme`) у localStorage. Toast зберігається лише в пам'яті.
- **My events** — server-side сутність без зовнішнього API: `myEventRepository` зберігає дані в localStorage та імітує мережеву затримку, а UI працює з ними через `useQuery` / `useMutation`. Якщо з'явиться справжній backend, зміниться лише repository.

## Асинхронні стани

- loading — спінер `StatusMessage`, `Suspense` для lazy-сторінок;
- error — повідомлення та кнопка **Try again** (`refetch`);
- empty — повідомлення та дія (скинути фільтри / створити подію);
- success — toast після створення, редагування чи видалення;
- pending — кнопки «Saving...» / «Deleting...» під час mutation;
- `keepPreviousData` — попередня сторінка лишається видимою під час переходу пагінацією.

## Розширення

1. **Темна / світла тема з persistence** — Zustand store з `persist`, кольори через CSS-змінні та `data-theme`.
2. **Lazy routes** — сторінки завантажуються через `React.lazy` та `Suspense` окремими файлами.

## Джерело даних

Event data: [NYC Parks Events](https://data.cityofnewyork.us/d/w3wp-dpdi) та [Parks Properties](https://data.cityofnewyork.us/d/enfh-gkve), NYC Open Data.
