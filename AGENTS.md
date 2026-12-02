# AGENTS.md

pnpm + Turborepo monorepo. Publishable libraries live in `packages/*`; `apps/*` are demo and test apps that exercise them against Sanity's hosted Content Lake. There is no local backend or database.

- **Scope:** by maintainer preference, develop and verify against the `@sanity/visual-editing` Storybook (served from `packages/visual-editing`) plus package-level `pnpm lint`, `pnpm test` and `pnpm build`, none of which need secrets. Treat the demo apps and the Studio as out of scope unless explicitly asked to run them; they need Sanity secrets and a Studio login, so don't request those otherwise.
- **Storybook:** `pnpm storybook:visual-editing` builds the dependencies, then serves the "Overlays" stories.
- **Build first:** apps and `pnpm typegen` import the built output of workspace packages, so run `pnpm build` before them.
- **Schemas are committed:** each demo app's extracted schema is checked in as `apps/*/schema.json`. After changing `@repo/sanity-schema`, run `pnpm typegen` and commit the results.
