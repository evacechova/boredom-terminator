# boredom-terminator

ReactGirls mentoring project 2026, a community-driven web app for discovering and sharing local cultural events.

## Live demo

https://boredom-terminator.vercel.app

## Development

```sh
npm ci
npm run dev
```

### Database

In ignored `.env.local`, set `DATABASE_URL` to the direct development connection with `sslmode=verify-full`. Set `DATABASE_URL_POOLED` to the pooled connection for the same database. Migrations use the direct URL. Application queries use the pooled URL.

With Node.js 22.12 or newer, apply pending migrations:

```sh
npm run db:migrate
```

`node-pg-migrate` applies SQL files from `migrations/` in order and records completed files in `pgmigrations`. Add a new file for each schema change instead of editing an applied migration. An existing `DATABASE_URL` in the shell takes precedence over `.env.local`.

On Vercel, set `DATABASE_URL_POOLED` separately for Preview and Production using each environment's Neon branch. Apply migrations to that branch through its direct connection before deploying. The variable is required during both build and runtime. Never reuse the development connection for Production.

Apply the event address migration before deploying code that reads `events.address`. It copies existing values from `venue_name`. The app writes to both columns and can read addresses from older writes, so a rollback to the previous app can keep the migrated schema.

Set `NEON_DEVELOPMENT_ENDPOINT_ID` in both environments to the endpoint ID of the Neon **development** branch. Use the first part of the development database hostname without the `-pooler` suffix. Production builds enable the event form and POST only when this setting is valid and the application connects to a different Neon endpoint. `npm run dev` allows the development connection.

### Map configuration

Set `NEXT_PUBLIC_CARTO_API_KEY` in ignored `.env.local`; on Vercel, configure it for the relevant environment. Restart the dev server or redeploy after changing it.

Keep OpenStreetMap and CARTO attribution visible. Terms were last checked on 5 November 2026; tile requests count across the account, not per visitor or API key. Before commercial use or higher traffic, check [current CARTO terms and limits](https://carto.com/basemaps/apikey/), expected usage and any paid plan needed.

### Checks

In a clean worktree or after removing generated Next.js files, generate types before typechecking:

```sh
npx next typegen
npm run typecheck
```

`next-env.d.ts` and `.next/` are ignored by Git. `tsc --noEmit` does not generate them, which can cause errors such as `Cannot find name 'LayoutProps'`. If needed, invoke the local CLI with `node node_modules/next/dist/bin/next typegen`. Do not edit or commit generated files or replace them with manual type declarations. See [Next.js typegen](https://nextjs.org/docs/app/api-reference/cli/next#next-typegen-options).

Other checks: `npm test`, `npm run lint`, `npm run format:check` and `npm run build`. Current results and known blockers are in the status document.

## Documentation

- [MVP specification](documentation/mvp.md)
- [Roadmap and phase plans](documentation/roadmap.md)
- [Current status and next steps](documentation/status.md)
- [Pull request template](documentation/pr-template.md)
