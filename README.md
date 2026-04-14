# RepoCurator

RepoCurator is a Next.js application for discovering, exploring, and saving open-source GitHub repositories by language and keyword.

## What It Does
- Search repositories by programming language and optional keyword.
- Explore repository details with a file tree and syntax-highlighted file viewer.
- Read repository README content directly in-app.
- Save favorite repositories locally for quick revisit.
- Discover more projects via random "Next Repo" navigation.

## Tech Stack
- Next.js 16 (App Router)
- React 19 + TypeScript
- Tailwind CSS 4
- TanStack Query v5
- GitHub REST API via Octokit
- Vitest + Testing Library
- Playwright

## Architecture Overview
- `app/`: App Router pages, API routes, and UI components.
- `lib/githubServer.ts`: Server-side GitHub data access.
- `lib/cache.ts`: In-memory TTL cache shared on server runtime.
- `hooks/useGithubQueries.ts`: React Query hooks for client fetching/caching.
- `types/github.ts`: GitHub API type contracts.
- `utils/githubUtils.ts`: Utility helpers (base64 decode, asset URL transform, language detection).

## Caching Strategy
This project uses layered caching to improve responsiveness and reduce GitHub API calls:

1. Server in-memory cache (`lib/cache.ts`)
- Generic key/value cache with 1-hour TTL.
- Applied to repository search, tree, file content, and README API responses.
- Uses `globalThis.apiCache` to persist cache across hot reloads in development.

2. Next.js route-level revalidation
- `app/result/page.tsx` uses `export const revalidate = 3600` to revalidate server-rendered data hourly.

3. Client cache with TanStack Query
- Repository list query: `staleTime = 5 minutes`.
- Repo tree + README: `staleTime = 1 hour`.
- File content + expanded directories: `staleTime = Infinity` for session-stable content.
- Infinite pagination is seeded with SSR data to avoid immediate page-1 refetch.

## API Endpoints
- `GET /api/github/search?language=&page=&q=`
- `GET /api/github/repoTree?owner=&repo=&branch=`
- `GET /api/github/file?owner=&repo=&path=&branch=`
- `GET /api/github/readme?owner=&repo=`

## Local Setup
### Prerequisites
- Node.js 18+
- GitHub token (recommended for higher rate limits)

### Installation
```bash
npm install
```

Create `.env.local`:
```env
GITHUB_TOKEN=your_github_personal_access_token
```

Run development server:
```bash
npm run dev
```

## Scripts
- `npm run dev` - start local development server
- `npm run build` - production build
- `npm run start` - run production server
- `npm run lint` - run ESLint
- `npm run test` - run unit tests (Vitest)
- `npm run test:ui` - run Vitest UI
- `npm run test:e2e` - run Playwright end-to-end tests

## Testing
- Unit tests validate utility behavior (`utils/githubUtils.test.ts`).
- E2E tests cover key flow: search -> result page -> repository navigation (`tests/search-flow.spec.ts`).

## Future Improvements
- Add cache invalidation controls and hit/miss metrics.
- Add retry + backoff handling for GitHub API rate limits.
- Persist saved repositories to backend storage for cross-device sync.
