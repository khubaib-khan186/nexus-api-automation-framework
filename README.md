# Nexus API Automation

Playwright + TypeScript against [GoRest](https://gorest.co.in/) (`/public/v2`).

Users own posts; posts have comments. Tests create data, assert state, then clean up.

## Quick start

```bash
npm install
cp .env.example .env
```

`GOREST_TOKEN` from [access tokens](https://gorest.co.in/my-account/access-tokens), then:

```bash
npx playwright install
npm test
```

401 on everything → bad or expired token in `.env`. `global-setup` checks this up front.

Other env: `GOREST_BASE_URL`, `GOREST_TOKEN_SECONDARY` (optional 403 test), `DEBUG_API=true`.

## Layout

```
src/     core, services, fixtures, schemas, assertions
tests/   users | posts | comments
```

## How requests flow

```mermaid
flowchart LR
  T[tests] --> S[services]
  S --> C[ApiClient]
  C --> A[AuthManager]
  C --> G[(GoRest v2)]
```

`AuthManager` reads the token from `.env` and injects the `Authorization` header. Services hold the route logic; `ApiClient` does the HTTP + Allure attachments.

## Reports

```bash
npm test && npm run report && npm run report:open
```

HTML lands in `allure-report/`.

## Scope

Covers user, post, and comment lifecycle flows, plus negatives around auth, validation, and deleted resources. The 403 cross-token case only runs if you set `GOREST_TOKEN_SECONDARY`.

## Known behaviors / API constraints

Worth knowing before you debug a red build:

- **Rate limit** — ~90 requests/min per token. Suite runs `workers: 1` locally for that reason.
- **Parent IDs** — `POST` to `/users/{id}/posts` or `/posts/{id}/comments` with a bad parent id returns **422** (`user` / `post` must exist), not 404.
- **422 bodies** — validation errors come back as an array of `{ field, message }`, not a single string.
- **DELETE** — success is **204** with an empty body; don't expect JSON back.
- **GET after delete** — returns 404 with `{ "message": "Resource not found" }`.

## CI

`.github/workflows/api-tests.yml` — needs `GOREST_TOKEN` as a repo secret. Uploads `allure-results` on failure.
