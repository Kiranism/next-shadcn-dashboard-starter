# AGENTS.md - AI Coding Agent Reference

This file provides essential information for AI coding agents working on this project. It contains project-specific details, conventions, and guidelines that complement the README.

---

## Project Overview

**Next.js Admin Dashboard Starter** is a production-ready admin dashboard template built with:

- **Framework**: Next.js 16 (App Router)
- **Language**: TypeScript 7
- **Styling**: Tailwind CSS v4
- **UI Components**: shadcn/ui (base-nova style, Base UI primitives)
- **Authentication**: Clerk (with Organizations/Billing support)
- **Error Tracking**: Sentry
- **Charts**: Recharts
- **Containerization**: Docker (Node.js & Bun Dockerfiles)
- **Package Manager**: Bun (preferred) or npm

The project follows a feature-based folder structure designed for scalability in SaaS applications, internal tools, and admin panels.

---

## Technology Stack Details

### Core Framework & Runtime

- Next.js 16.4 with App Router
- React 19.3
- TypeScript 7 (native compiler) with strict mode enabled

### Styling & UI

- Tailwind CSS v4 (using `@import 'tailwindcss'` syntax)
- PostCSS with `@tailwindcss/postcss` plugin
- shadcn/ui component library (Base UI primitives)
- CSS custom properties for theming (OKLCH color format)

### State Management

- Zustand 5.x for local UI state in the stateful demo features
- Nuqs for URL search params state management
- TanStack Form + Zod for form handling (`createFormHook` + shadcn `Field`-anatomy components)

### Data Fetching & Caching

- TanStack React Query for data fetching, caching, and mutations
- Server-side prefetching with `HydrationBoundary` + `dehydrate`
- Client-side `useQuery` + nuqs `shallow: true` for tables (no RSC round-trips on pagination/filter)
- `useMutation` for writes; the component invalidates in `onSettled`
- Query client in `src/lib/query-client.ts` (mirrors TanStack's official Next.js example)

### Authentication & Authorization

- Clerk for authentication and user management
- Clerk Organizations for multi-tenant workspaces
- Clerk Billing for subscription management (B2B)
- Client-side RBAC for navigation visibility

### Data & APIs

- TanStack Table for data tables
- TanStack React Query for data fetching and mutations
- Recharts for analytics/charts
- API layer per feature (`api/types.ts`, `api/data.ts` on the server, `api/service.ts` in the browser, `api/queries.ts`)
- Route handlers at `src/app/api/` are the browser's API; they call the feature's `data.ts`
- Mock data in `src/constants/mock-api*.ts` (default, used only by `data.ts`)
- API client utility in `src/lib/api-client.ts` (browser `fetch` wrapper for `/api/*`)

### Development Tools

- ESLint 8.x with Next.js core-web-vitals config
- Prettier 3.x with prettier-plugin-tailwindcss
- Husky for git hooks
- lint-staged for pre-commit formatting

---

## Project Structure

```
/src
├── app/                    # Next.js App Router
│   ├── auth/              # Authentication routes (sign-in, sign-up)
│   ├── dashboard/         # Dashboard routes
│   │   ├── overview/      # Parallel routes (@area_stats, @bar_stats, etc.)
│   │   ├── product/       # Product management pages
│   │   ├── kanban/        # Kanban board page
│   │   ├── chat/          # Messaging page
│   │   ├── ai-chat/       # AI chat streaming demo
│   │   ├── notifications/ # Notifications page
│   │   ├── settings/      # Settings: profile, account, appearance, notifications
│   │   ├── workspaces/    # Organization management
│   │   ├── billing/       # Subscription billing
│   │   ├── exclusive/     # Pro plan feature example
│   │   └── profile/       # User profile
│   ├── api/               # API routes (if any)
│   ├── layout.tsx         # Root layout with providers
│   ├── page.tsx           # Landing page
│   ├── global-error.tsx   # Global error boundary
│   └── not-found.tsx      # 404 page
│
├── components/
│   ├── ui/                # shadcn/ui components (50+ components)
│   ├── layout/            # Layout components (sidebar, header, etc.)
│   ├── forms/             # Field components (shadcn TanStack Form anatomy) + demos
│   ├── themes/            # Theme system components
│   ├── kbar/              # Command+K search bar
│   ├── icons.tsx          # Icon registry
│   └── ...
│
├── features/              # Feature-based modules
│   ├── auth/              # Authentication components
│   ├── overview/          # Dashboard analytics
│   ├── products/          # Product management (React Query + nuqs)
│   │   ├── api/
│   │   │   ├── types.ts   # Type contract (response shapes, filters, payloads)
│   │   │   ├── data.ts    # Server-only data access (swap for your backend)
│   │   │   ├── service.ts # Browser calls to /api/products
│   │   │   └── queries.ts # entityQueries (reads) + entityMutations (writes)
│   │   ├── components/    # Listing, form, table components
│   │   ├── schemas/       # Zod schemas
│   │   └── constants/     # Filter options
│   ├── users/             # User management (React Query + nuqs)
│   │   ├── api/           # Same pattern: types.ts, data.ts, service.ts, queries.ts
│   │   └── components/    # Listing, table components
│   ├── react-query-demo/  # React Query showcase (Pokemon API)
│   ├── kanban/            # Kanban board with dnd-kit
│   ├── chat/              # Messaging UI (conversations, bubbles, composer)
│   ├── ai-chat/           # Scripted useChat streaming demo
│   ├── notifications/     # Notification center & store
│   ├── settings/          # Settings forms (demo data, no backend)
│   └── profile/           # Profile management
│
├── config/                # Configuration files
│   ├── nav-config.ts      # Navigation with RBAC
│   └── ...
│
├── hooks/                 # Custom React hooks
│   ├── use-nav.ts         # RBAC navigation filtering
│   ├── use-data-table.ts  # Data table state
│   └── ...
│
├── lib/                   # Utility functions
│   ├── utils.ts           # cn() and formatters
│   ├── searchparams.ts    # Search param utilities
│   └── ...
│
├── types/                 # TypeScript type definitions
│   └── index.ts           # Core types (NavItem, etc.)
│
└── styles/                # Global styles
    ├── globals.css        # Tailwind imports + view transitions
    ├── theme.css          # Theme imports and shared Tailwind mappings
    └── themes/            # Individual theme files

/docs                      # Documentation
│   ├── clerk_setup.md     # Clerk configuration guide
│   ├── nav-rbac.md        # Navigation RBAC documentation
│   └── themes.md          # Theme customization guide

/scripts                   # Dev tooling
    ├── cleanup.js         # Feature removal, run via `bun run cleanup` (templates in cleanup-templates/, typechecked)
    ├── cleanup.test.js    # Cleanup regression tests
    └── cleanup-templates/ # Replacement files cleanup.js copies into the repo

Dockerfile                 # Node.js production Dockerfile
Dockerfile.bun             # Bun production Dockerfile
.dockerignore              # Docker build exclusions
```

---

## Build & Development Commands

```bash
# Install dependencies
bun install

# Development server
bun run dev          # Starts at http://localhost:3000

# Build for production
bun run build

# Start production server
bun run start

# Linting
bun run lint            # oxlint + lint:deprecated
bun run lint:deprecated # Fails on any use of a @deprecated API (type-aware oxlint)
bun run lint:fix        # Fix oxlint issues and format
bun run lint:strict     # Zero warnings tolerance

bun run typecheck       # tsc --noEmit

# Formatting
bun run format          # Format with oxfmt
bun run format:check    # Check formatting

# Git hooks
bun run prepare      # Install Husky hooks
```

`lint:deprecated` skips `src/components/ui/**`, `src/components/data-table/**` and `src/hooks/use-data-table.ts`: those are kept identical to upstream shadcn/DiceUI and pick up fixes when re-pulled from their registries (today `ui/chart.tsx` still uses Recharts' deprecated `verticalAlign` and `use-data-table.ts` uses nuqs' deprecated `throttleMs`, both exactly as upstream).

`bun run lint` also runs two design-system rules from [`@shadcn/lint`](https://github.com/shadcn-ui/lint) (an Oxlint JS plugin, configured in `.oxlintrc.json`). After changing UI code, run `bun run lint` and fix every error:

- `shadcn/no-raw-colors`: no raw palette colors like `bg-sky-500`. Use theme tokens (`bg-primary`, `text-muted-foreground`, `bg-chart-1`...) so every theme in `src/styles/themes/` applies. For a new color, map `--color-<name>` in `src/styles/theme.css` and define its value in each theme.
- `shadcn/no-unknown-classes`: flags classes Tailwind can't generate (typos, undefined utilities or variants). Define custom utilities with `@utility` in `src/styles/globals.css`.

For an intentional exception, disable the rule next to the code and give a reason, e.g. `/* oxlint-disable shadcn/no-raw-colors -- reason */` (see `ui/file-preview.tsx`). Stricter rules such as `shadcn/no-restyle` (blocks restyling components through `className`) are available but not enabled. See the [rules list](https://github.com/shadcn-ui/lint#rules).

---

## Environment Configuration

Copy `env.example.txt` to `.env.local` and configure:

### Required for Authentication (Clerk)

```env
NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY=pk_...
CLERK_SECRET_KEY=sk_...

# Redirect URLs
NEXT_PUBLIC_CLERK_SIGN_IN_URL="/auth/sign-in"
NEXT_PUBLIC_CLERK_SIGN_UP_URL="/auth/sign-up"
NEXT_PUBLIC_CLERK_AFTER_SIGN_IN_URL="/dashboard/overview"
NEXT_PUBLIC_CLERK_AFTER_SIGN_UP_URL="/dashboard/overview"
```

### Optional for Error Tracking (Sentry)

```env
NEXT_PUBLIC_SENTRY_DSN=https://...@....ingest.sentry.io/...
NEXT_PUBLIC_SENTRY_ORG=your-org
NEXT_PUBLIC_SENTRY_PROJECT=your-project
SENTRY_AUTH_TOKEN=sntrys_...
NEXT_PUBLIC_SENTRY_DISABLED="false"  # Set to "true" to disable in dev
```

**Note**: Clerk supports "keyless mode" — run `npx clerk@latest init` to provision a development instance in seconds (no account needed; keys are written to `.env.local`).

---

## Code Style Guidelines

### TypeScript

- Strict mode enabled
- Use explicit return types for public functions
- Prefer interface over type for object definitions
- Use `@/*` alias for imports from src

### Formatting (Prettier)

```json
{
  "singleQuote": true,
  "jsxSingleQuote": true,
  "semi": true,
  "trailingComma": "none",
  "tabWidth": 2,
  "arrowParens": "always"
}
```

### ESLint Rules

- `@typescript-eslint/no-unused-vars`: warn
- `no-console`: warn
- `react-hooks/exhaustive-deps`: warn
- `import/no-unresolved`: off (handled by TypeScript)

### Component Conventions

- Use function declarations for components: `function ComponentName() {}`
- Props interface named `{ComponentName}Props`
- shadcn/ui components use `cn()` utility for class merging
- Server components by default, `'use client'` only when needed

---

## Theming System

See `THEMES` and `DEFAULT_THEME` in `src/components/themes/theme.config.ts` for the installed themes and default. Tailwind mappings live in `src/styles/theme.css` so each theme works on its own after cleanup.

### Theme Files

- CSS files: `src/styles/themes/{theme-name}.css`
- Theme registry: `src/components/themes/theme.config.ts`
- Font config: `src/components/themes/font.config.ts`
- Active theme provider: `src/components/themes/active-theme.tsx`

### Adding a New Theme

1. Create `src/styles/themes/your-theme.css` with `[data-theme='your-theme']` selector
2. Import in `src/styles/theme.css`
3. Add to `THEMES` array in `src/components/themes/theme.config.ts`
4. (Optional) Add fonts in `font.config.ts`
5. (Optional) Set as default in `theme.config.ts`

See `docs/themes.md` for detailed theming guide.

---

## Navigation & RBAC System

### Navigation Configuration

Navigation is organized into groups in `src/config/nav-config.ts`:

```typescript
import { NavGroup } from '@/types';

export const navGroups: NavGroup[] = [
  {
    label: 'Overview',
    items: [
      {
        title: 'Dashboard',
        url: '/dashboard/overview',
        icon: 'dashboard',
        shortcut: ['d', 'd'],
        items: [],
        access: { requireOrg: true } // RBAC check
      }
    ]
  }
];
```

### Access Control Properties

- `requireOrg: boolean` - Requires active organization
- `permission: string` - Requires specific permission
- `role: string` - Requires specific role
- `plan: string` - Requires specific subscription plan
- `feature: string` - Requires specific feature

### Client-Side Filtering

The `useFilteredNavItems()` hook in `src/hooks/use-nav.ts` filters navigation client-side using Clerk's `useOrganization()` and `useUser()` hooks. This is for UX only - actual security checks must happen server-side.

---

## Authentication Patterns

### Protected Routes

Route protection is resource-based (Clerk's recommended pattern): `src/proxy.ts` runs a bare `clerkMiddleware()` to attach the auth context, and every dashboard `layout`/`page` and API route handler performs its own check.

```tsx
import { auth } from '@clerk/nextjs/server';

export default async function Page() {
  await auth.protect(); // redirects signed-out users to sign-in
  // ...
}
```

API route handlers return 401 instead of redirecting:

```tsx
const { userId } = await auth();
if (!userId) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
```

Pages that require an organization:

```tsx
import { auth } from '@clerk/nextjs/server';
import { redirect } from 'next/navigation';

export default async function Page() {
  await auth.protect();
  const { orgId } = await auth();
  if (!orgId) redirect('/dashboard/workspaces');
  // ...
}
```

### Plan/Feature Protection

Use Clerk's `<Show>` component for client-side:

```tsx
import { Show } from '@clerk/nextjs';

<Show when={{ plan: 'pro' }} fallback={<UpgradePrompt />}>
  <PremiumContent />
</Show>;
```

Use `has()` function for server-side checks:

```tsx
import { auth } from '@clerk/nextjs/server';

const { has } = await auth();
const hasFeature = has({ feature: 'premium_access' });
```

---

## Data Fetching Patterns

### Service Layer Architecture

Each feature has a four-file API layer, plus route handlers:

```
src/features/<name>/api/
  types.ts      ← Type contract (response shapes, filters, payloads)
  data.ts       ← Server-only data access (the ONE file to swap for your backend)
  service.ts    ← Browser calls to this app's route handlers (/api/<name>)
  queries.ts    ← entityQueries (keys + queryOptions) and entityMutations (mutationOptions)
src/app/api/<name>/route.ts   ← Route handlers: check auth, call data.ts
```

Requests flow like this:

```
Browser (useSuspenseQuery / useMutation) → service.ts → fetch('/api/<name>') → route handler → data.ts → database or backend
Server prefetch (server component)                                                         → data.ts → database or backend
```

This is TanStack's official [Next.js optimistic updates example](https://github.com/TanStack/query/tree/main/examples/react/nextjs-app-optimistic-updates): `services/todos/api.ts` (browser `fetch('/api/todos')`) is our `service.ts`, `app/api/todos/data.ts` (used by the route handler and by the page prefetch) is our `data.ts`, and `services/todos/queries.ts` is our `queries.ts`.

| File            | Owns                                                                                                         | Never contains                     |
| --------------- | ------------------------------------------------------------------------------------------------------------ | ---------------------------------- |
| `types.ts`      | Data shapes                                                                                                  | Logic                              |
| `data.ts`       | How the server gets data (mock, ORM, external API with a token). Starts with `import 'server-only'`          | React, TanStack Query, UI          |
| route handlers  | Auth check, request parsing, status codes                                                                    | Data access logic (call `data.ts`) |
| `service.ts`    | Browser `fetch` calls to `/api/<name>` via `apiClient`                                                       | Tokens, secrets, database clients  |
| `queries.ts`    | What the cache knows: query keys, `queryOptions` (key + browser fetcher), `mutationOptions` (**`mutationFn` only**) | Callbacks, invalidation, toasts    |
| Component       | What happens after a mutation: invalidation, toast, navigation, closing dialogs                             | Fetch logic                        |

**`data.ts` is the only file you modify when connecting to a real backend.** Route handlers, `service.ts`, queries, and components don't change.

#### Server prefetch uses `data.ts` directly

The browser's `queryFn` calls `/api/<name>`, a relative URL that server code can't fetch with the user's session. So server prefetches reuse the query key and swap in the server function, exactly as TanStack's example page does (`query({ ...todosQueries.list(), queryFn: getTodos })`):

```tsx
import { getEntities } from '../api/data';

void queryClient
  .query({ ...entityQueries.list(filters), queryFn: () => getEntities(filters) })
  .catch(noop);
```

#### Connecting a backend (edit `data.ts` only)

| Backend                                      | `data.ts` body                                                                                         |
| -------------------------------------------- | ------------------------------------------------------------------------------------------------------ |
| **Mock** (default)                           | Calls the in-memory stores in `src/constants/mock-api*.ts`                                             |
| **ORM** (Prisma/Drizzle/Supabase)            | `return db.query.products.findMany({ ... })`                                                           |
| **External API with a token** (Laravel/Go/…) | `fetch` your backend with an `Authorization: Bearer <token>` header (example in the `data.ts` header comment) |

**Auth tokens:** the browser only talks to this app, so Clerk's session cookie authenticates `/api/*` (same-origin requests need no token code, per [Clerk's docs](https://clerk.com/docs/guides/development/making-requests)). `data.ts` attaches the backend token on the server: with Clerk, `const { getToken } = await auth(); const token = await getToken();`. With your own backend's login, keep its token in an HttpOnly cookie and read it in `data.ts` with `(await cookies()).get('<name>')`, so browser JavaScript never sees it. Either way, browser code never handles tokens.

**Don't use Server Actions as a `queryFn`.** TanStack advises against it (Next runs a client's actions one at a time, always as POST). They're fine as a `mutationFn`.

### Query Factories (`queries.ts`)

Each feature exports one object for reads and one for writes, the same shape as `todosQueries` / `todosMutations` in TanStack's examples. Keys live next to the fetcher they belong to, so they can't drift apart:

```tsx
export const entityQueries = {
  all: () => ['entities'] as const,
  list: (filters: EntityFilters) =>
    queryOptions({
      queryKey: [...entityQueries.all(), 'list', filters] as const,
      queryFn: () => getEntities(filters) // from service.ts: fetch('/api/entities?...')
    }),
  detail: (id: number) =>
    queryOptions({
      queryKey: [...entityQueries.all(), 'detail', id] as const,
      queryFn: () => getEntityById(id)
    })
};

export const entityMutations = {
  create: () => mutationOptions({ mutationFn: (data: EntityMutationPayload) => createEntity(data) }),
  delete: () => mutationOptions({ mutationFn: (id: number) => deleteEntity(id) })
};

// Prefetch on the server (same key, server queryFn from data.ts) / read in the browser
void queryClient
  .query({ ...entityQueries.list(filters), queryFn: () => getEntities(filters) }) // getEntities from data.ts
  .catch(noop);
useSuspenseQuery(entityQueries.detail(id));

// Invalidate every entity query (lists + details)
queryClient.invalidateQueries({ queryKey: entityQueries.all() });
```

### React Query (Default for all new pages)

The project uses TanStack React Query with server-side prefetching and client-side cache management:

1. **Query options** defined in `queries.ts` (`entityQueries.list()`): the client hooks use them as is; the server prefetch reuses the key with a `data.ts` `queryFn`
2. **Server prefetch** using `void queryClient.query(...).catch(noop)` + `HydrationBoundary` + `dehydrate` — `void` (fire-and-forget) is the standard TanStack pattern for Next.js App Router. `query()` replaces the deprecated `prefetchQuery()`; unlike it, `query()` rejects on a failed fetch, so the `.catch(noop)` (`noop` from `@tanstack/react-query`) is required to avoid an unhandled rejection on the server
3. **Client fetch** using `useSuspenseQuery()` — integrates with React Suspense so prefetched data streams in without showing a loading skeleton on first load
4. **Suspense boundary** wraps the client component — shows a fallback skeleton only on subsequent client-side navigations when cache is empty

```tsx
// Server component: prefetch + dehydrate
const queryClient = getQueryClient();
void queryClient
  .query({ ...entityQueries.list(filters), queryFn: () => getEntities(filters) }) // getEntities from data.ts
  .catch(noop); // void, not await

return (
  <HydrationBoundary state={dehydrate(queryClient)}>
    <Suspense fallback={<Skeleton />}>
      <EntityTable />
    </Suspense>
  </HydrationBoundary>
);

// Client component: useSuspenseQuery (not useQuery)
const { data } = useSuspenseQuery(entityQueries.list(filters));
```

**Why `void` + `useSuspenseQuery`:**

- `void` fires the prefetch without blocking the server component
- `useSuspenseQuery` integrates with React Suspense — the pending query streams in via Next.js streaming SSR
- With `<Suspense fallback={<Skeleton />}>`: skeleton shows immediately while data streams in — this is expected behavior, the skeleton IS the Suspense fallback during streaming
- Without `<Suspense>` wrapper: no skeleton, but the previous page stays visible until data fully resolves (feels like a slow navigation)
- Once data is cached (within `staleTime`), subsequent visits are instant — no skeleton

**Why NOT `useQuery`:**

- `useQuery` doesn't integrate with Suspense — returns `isLoading: true` and you must handle loading state manually
- Hydrated pending queries from `void` prefetch won't prevent the loading state
- Results in skeleton flash even when data is prefetched

### Mutations

Shared `mutationOptions` contain only the `mutationFn`. The component spreads them and owns everything that happens afterwards, including invalidation, in one block (the pattern from TanStack's [optimistic updates example](https://github.com/TanStack/query/blob/main/examples/react/nextjs-app-optimistic-updates/components/TodoListUI.tsx)):

```tsx
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { entityMutations, entityQueries } from '../api/queries';

const queryClient = useQueryClient();
const createMutation = useMutation({
  ...entityMutations.create(),
  onSuccess: () => {
    toast.success('Created');
    router.push('/dashboard/entities');
  },
  onError: () => toast.error("Couldn't create. Try again."),
  onSettled: () => queryClient.invalidateQueries({ queryKey: entityQueries.all() })
});
```

**Never put callbacks in shared `mutationOptions`.** `useMutation({ ...options, onSuccess })` is plain object spread, so a component's `onSuccess` replaces the shared one; it does not run in addition to it.

### URL State Management

Use `nuqs` for search params state:

- `searchParamsCache` (server) — reads params in server components
- `useQueryState` (client) — reads/writes params in client components with `shallow: true`

### Data Tables

Tables use TanStack Table v9 (DiceUI data table) with React Query:

- Query options in `features/*/api/queries.ts`
- Column definitions in `features/*/components/*-tables/columns.tsx`, typed `ColumnDef<DataTableFeatures, T>[]`
- Table component in `src/components/data-table/data-table.tsx`
- Feature set + `DataTableFeatures` type in `src/lib/data-table-features.ts`; URL parsers in `src/lib/data-table-parsers.ts`
- Column pinning via `initialState.columnPinning` (`{ start: [], end: ['actions'] }`) in `useDataTable`

---

## Error Handling & Monitoring

### Sentry Integration

Sentry is configured for both client and server:

- Client config: `src/instrumentation-client.ts`
- Server config: `src/instrumentation.ts`
- Global error: `src/app/global-error.tsx`

To disable Sentry in development:

```env
NEXT_PUBLIC_SENTRY_DISABLED="true"
```

### Error Boundaries

- `global-error.tsx` - Catches errors in the root layout itself
- `app/error.tsx` / `app/dashboard/error.tsx` - Page errors; the dashboard one keeps the sidebar and header, shows the error digest and retries with `router.refresh()` + `reset()`
- `app/not-found.tsx` / `app/dashboard/not-found.tsx` - 404s; `app/dashboard/[...rest]` sends unknown dashboard URLs to the in-shell 404
- Parallel route `error.tsx` files for specific sections
- Full-page states (404, 500, 403, maintenance) are presets in `src/components/status-states.tsx` on top of `StatusPage`; empty lists use shadcn's `Empty` (`src/components/ui/empty.tsx`).
- Preview these states on `/dashboard/elements/states`

---

## Testing Strategy

Run `node --test scripts/cleanup.test.js` to check feature cleanup. For application code, consider adding:

- **Unit tests**: Vitest or Jest for utilities and hooks
- **Component tests**: React Testing Library for UI components
- **E2E tests**: Playwright for critical user flows

Recommended test locations:

```
/src
  /__tests__           # Unit tests
  /features/*/tests    # Feature tests
/e2e                   # Playwright tests
```

---

## Deployment

Canonical guide: [docs/deployment.md](./docs/deployment.md) (Vercel, production environment variables, Docker).

### Vercel (Recommended)

1. Connect repository to Vercel
2. Add environment variables in dashboard
3. Deploy

### Environment Variables for Production

Ensure these are set in your deployment platform:

- `NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY`
- `CLERK_SECRET_KEY`
- All `NEXT_PUBLIC_*` variables for client-side access
- `SENTRY_*` variables if using error tracking

### Docker

Production-ready Dockerfiles are included:

- `Dockerfile` — Node.js-based
- `Dockerfile.bun` — Bun-based

Both use `output: 'standalone'` in `next.config.ts`. Pass `NEXT_PUBLIC_*` vars as `--build-arg` at build time, and runtime secrets via `-e` at run time.

### Build Considerations

- Output: `standalone` (optimized for Docker/self-hosting)
- Images: Configured for `api.slingacademy.com`, `img.clerk.com`, `clerk.com`
- Sentry source maps uploaded automatically in CI

---

## Feature Cleanup System

A single `scripts/cleanup.js` file handles removal of optional features:

```bash
# Interactive mode — prompts for each feature
node scripts/cleanup.js --interactive

# Remove specific features
node scripts/cleanup.js clerk           # Remove auth/org/billing
node scripts/cleanup.js kanban          # Remove kanban board
node scripts/cleanup.js chat            # Remove messaging UI
node scripts/cleanup.js ai-chat         # Remove AI chat demo
node scripts/cleanup.js notifications   # Remove notification center
node scripts/cleanup.js themes          # Keep one theme, remove rest
node scripts/cleanup.js sentry          # Remove error tracking

# Remove multiple at once
node scripts/cleanup.js kanban chat notifications

# Preview without changing files
node scripts/cleanup.js --dry-run kanban

# List all features
node scripts/cleanup.js --list
```

**Safety**: Script requires git repository with at least one commit. Use `--force` to skip.

Replacement files live in `scripts/cleanup-templates/` as real `.ts`/`.tsx` files typechecked by `tsc` and `next build`, so template rot fails loudly instead of shipping broken code.

Run `node --test scripts/cleanup.test.js` to check each theme in isolation. When finished with cleanup, delete `scripts/cleanup.js`, `scripts/cleanup.test.js` and `scripts/cleanup-templates/`.

---

## Icon System

**All icons come from a single source: `src/components/icons.tsx`.**

The project uses `@tabler/icons-react` as the sole icon package. Every icon is re-exported through a centralized `Icons` object — **never import directly from `@tabler/icons-react` or any other icon package**.

### Usage

```tsx
import { Icons } from '@/components/icons';

// In JSX
<Icons.search className='h-4 w-4' />
<Icons.chevronRight className='h-4 w-4' />

// Passing as a prop
icon={Icons.check}
```

### Adding a New Icon

1. Import the tabler icon in `src/components/icons.tsx`
2. Add a semantic key to the `Icons` object
3. Use `Icons.yourKey` everywhere — never the raw import

```tsx
// In src/components/icons.tsx
import { IconNewIcon } from '@tabler/icons-react';

export const Icons = {
  // ...existing icons
  newIcon: IconNewIcon
};
```

### Available Icon Categories

| Category        | Example Keys                                                                  |
| --------------- | ----------------------------------------------------------------------------- |
| General         | `check`, `close`, `search`, `settings`, `trash`, `spinner`, `info`, `warning` |
| Navigation      | `chevronDown`, `chevronLeft`, `chevronRight`, `chevronUp`, `chevronsUpDown`   |
| Layout          | `dashboard`, `kanban`, `panelLeft`                                            |
| User            | `user`, `account`, `profile`, `teams`                                         |
| Communication   | `chat`, `notification`, `phone`, `video`, `send`                              |
| Files           | `page`, `post`, `media`, `fileTypePdf`, `fileTypeDoc`                         |
| Actions         | `add`, `edit`, `upload`, `share`, `login`, `logout`                           |
| Theme           | `sun`, `moon`, `brightness`, `laptop`, `palette`                              |
| Text formatting | `bold`, `italic`, `underline`, `text`                                         |
| Data / Charts   | `trendingUp`, `trendingDown`, `eyeOff`, `adjustments`                         |

### Icon Showcase Page

Browse all available icons at `/dashboard/elements/icons` — a searchable grid of every icon in the registry.

### Why This Pattern?

- **Single source of truth** — swap icon packages by editing one file
- **Semantic naming** — `Icons.trash` is clearer than `IconTrash` scattered across files
- **Discoverability** — autocomplete on `Icons.` shows every available icon
- **No direct dependencies** — components never couple to a specific icon package

---

## Common Development Tasks

### Adding a New Feature (End-to-End)

1. Create `src/features/<name>/api/types.ts` — response types, filter types, mutation payloads
2. Create `src/features/<name>/api/data.ts`: `import 'server-only'` + data access functions (mock by default)
3. Create route handlers in `src/app/api/<name>/` (`route.ts`, `[id]/route.ts`): check auth, call `data.ts`
4. Create `src/features/<name>/api/service.ts`: browser calls to `/api/<name>` via `apiClient`
5. Create `src/features/<name>/api/queries.ts`: `<name>Queries` (keys + `queryOptions`) and `<name>Mutations` (`mutationOptions`, `mutationFn` only)
6. Create page route: `src/app/dashboard/<name>/page.tsx` (prefetch with the `data.ts` function as `queryFn`)
7. Create feature components in `src/features/<name>/components/`
8. Add navigation item in `src/config/nav-config.ts`
9. (Optional) Register new icon in `src/components/icons.tsx`

### Adding a New API Route

1. Create: `src/app/api/my-route/route.ts`
2. Export HTTP method handlers: `GET`, `POST`, etc.
3. Check auth, then call a server-only `data.ts` function; keep data access out of the handler

### Adding a shadcn Component

```bash
npx shadcn add component-name
```

### Adding a New Theme

See "Theming System" section above or `docs/themes.md`.

---

## Troubleshooting

### Common Issues

**Build fails with Tailwind errors**

- Ensure using Tailwind CSS v4 syntax (`@import 'tailwindcss'`)
- Check `postcss.config.js` uses `@tailwindcss/postcss`

**Clerk keyless mode popup**

- Run `npx clerk@latest init` to provision a dev instance in seconds (no account needed)
- It writes keys to `.env.local`; later you can claim application or set env variables

**Theme not applying**

- Check theme name matches in CSS `[data-theme]` and `theme.config.ts`
- Verify theme CSS is imported in `theme.css`

**Navigation items not showing**

- Check `access` property in nav config
- Verify user has required org/permission/role

---

## External Documentation

- [Next.js App Router](https://nextjs.org/docs/app)
- [Clerk Next.js SDK](https://clerk.com/docs/references/nextjs)
- [shadcn/ui](https://ui.shadcn.com/docs)
- [Tailwind CSS v4](https://tailwindcss.com/docs)
- [TanStack Table](https://tanstack.com/table/latest)
- [Sentry Next.js](https://docs.sentry.io/platforms/javascript/guides/nextjs/)

---

## Notes for AI Agents

1. **Always use `cn()` for className merging** - never concatenate strings manually
2. **Respect the feature-based structure** - put new feature code in `src/features/`
3. **Server components by default** - only add `'use client'` when using browser APIs or React hooks
4. **Type safety first** - avoid `any`, prefer explicit types
5. **Follow existing patterns** - look at similar components before creating new ones
6. **Environment variables** - prefix with `NEXT_PUBLIC_` for client-side access
7. **shadcn components** - don't modify files in `src/components/ui/` directly; extend them instead
8. **Icons** - NEVER import icons directly from `@tabler/icons-react` or any other icon package. All icons must be registered in `src/components/icons.tsx` and imported as `import { Icons } from '@/components/icons'`. To add a new icon: add the tabler import to `icons.tsx`, add a semantic key to the `Icons` object, then use `Icons.keyName` in your component.
9. **Page headers** - Always use `PageContainer` props (`pageTitle`, `pageDescription`, `pageHeaderAction`) for page headers. Never import `<Heading>` manually in pages — `PageContainer` handles that internally.
10. **Forms** - Use `useAppForm` from `@/lib/form` with `form.AppField` rendering the shared field components (`field.TextField`, `field.SelectField`, …) from `@/components/forms/fields`. Each component follows the official shadcn TanStack Form anatomy; drop down to raw `form.Field` render props for one-off custom fields. Never use `useState` inside a render prop — extract stateful controls into components.
11. **Button loading** - Use `<Button isLoading={isPending}>` for loading states. Uses CSS Grid overlap trick for zero layout shift. When `isLoading` is not passed, button behaves as default shadcn. `SubmitButton` in forms handles this automatically via form `isSubmitting` state.
12. **Link buttons** - Style a `Link` as a button with `cn(buttonVariants({ variant }))`. Raw `buttonVariants()` keeps both `border-transparent` and the variant's border class, so outline links lose their border.
13. **Data layer** - Browser code goes `queries.ts` → `service.ts` → `/api/<name>` route handlers → `data.ts`; server prefetches call `data.ts` directly with the same query key. Components import types from `types.ts` and query/mutation options from `queries.ts`; mutation components own invalidation in `onSettled`. Only `data.ts` imports from `@/constants/mock-api*`.
