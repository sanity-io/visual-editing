# Changelog

## 2.3.3

### Patch Changes

- [#3932](https://github.com/sanity-io/visual-editing/pull/3932) [`95d7024`](https://github.com/sanity-io/visual-editing/commit/95d7024904d78ad2206abfc5dbf2c4b264ffc32a) Thanks [@stipsan](https://github.com/stipsan)! - Update `fast-deep-equal` to 3.1.5.

- [#3932](https://github.com/sanity-io/visual-editing/pull/3932) [`95d7024`](https://github.com/sanity-io/visual-editing/commit/95d7024904d78ad2206abfc5dbf2c4b264ffc32a) Thanks [@stipsan](https://github.com/stipsan)! - Drop the direct `@sanity/visual-editing-types` dependency. The published declarations no longer import it, and get its types through `@sanity/core-loader`.

- [#3929](https://github.com/sanity-io/visual-editing/pull/3929) [`154f1ce`](https://github.com/sanity-io/visual-editing/commit/154f1ce68bfc9647a2a8410c3583f1c2984ca446) Thanks [@gmann14](https://github.com/gmann14)! - Respect the `stega` option of `loadQuery` when fetching published content

## 2.3.2

### Patch Changes

- [#3914](https://github.com/sanity-io/visual-editing/pull/3914) [`63ca036`](https://github.com/sanity-io/visual-editing/commit/63ca036268c00fd890c954edb74d16f984abcdeb) Thanks [@stipsan](https://github.com/stipsan)! - Update `@sanity/client` to `^8.18.0`.

- [#3914](https://github.com/sanity-io/visual-editing/pull/3914) [`63ca036`](https://github.com/sanity-io/visual-editing/commit/63ca036268c00fd890c954edb74d16f984abcdeb) Thanks [@stipsan](https://github.com/stipsan)! - Declare `@sanity/visual-editing-types` as a dependency. The published type declarations import from it, so strict package managers couldn't resolve the client type accepted by `setServerClient`.
- Updated dependencies [[`63ca036`](https://github.com/sanity-io/visual-editing/commit/63ca036268c00fd890c954edb74d16f984abcdeb), [`73eb532`](https://github.com/sanity-io/visual-editing/commit/73eb5323aa4c8c69d1387032407b1ee7a0b662e0)]:
  - @sanity/core-loader@2.3.2

## 2.3.1

### Patch Changes

- Updated dependencies [[`ebc5c53`](https://github.com/sanity-io/visual-editing/commit/ebc5c5356d4bf2db08d8b221aec27219a7069187)]:
  - @sanity/core-loader@2.3.1

## 2.3.0

### Minor Changes

- [#3756](https://github.com/sanity-io/visual-editing/pull/3756) [`d3ec726`](https://github.com/sanity-io/visual-editing/commit/d3ec7262719af2509f882a9e68a396ea4ecdf4a1) Thanks [@stipsan](https://github.com/stipsan)! - feat: infer types from branded `.groq` queries in `loadQuery` and `useQuery`

  Delete those generics. `loadQuery` and `useQuery` now read the result and params types straight off a branded query, like the default export of a `.groq` file imported through [`@sanity-labs/groq-content-mapper`](https://github.com/sanity-labs/groq-content-mapper).

  Before:

  ```ts
  const initial = await loadQuery<PostQueryResult>(postQuery, {slug})
  const {data} = useQuery<PostQueryResult>(postQuery, {slug}, {initial})
  ```

  After:

  ```ts
  import postQuery from './post.groq' with {type: 'text'}

  const initial = await loadQuery(postQuery, {slug})
  const {data} = useQuery(postQuery, {slug}, {initial})
  //     ^? PostQueryResult, and forgetting `slug` (or misspelling it) is a type error
  ```

  To try it, add the mapper to your `tsconfig.json` and type-check with `tsc --noEmit --runExternalCode` (TypeScript 7.1 or later):

  ```jsonc
  {
    "contentMappers": [
      {
        "package": "@sanity-labs/groq-content-mapper",
        "extensions": [".groq"],
        "options": {
          "schema": "./schema.json", // the file `sanity schema extract` writes by default
          // "schemas": [{"include": "src/queries/shop", "schema": "./shop.json"}], // only when querying more than one project or dataset
        },
      },
    ],
  }
  ```

  Reading the brand is experimental, as it is in `@sanity/client`, and needs `@sanity/client@^8.11.0`, which is now the minimum. Plain strings, `defineQuery`, `SanityQueries` registrations, `initial`-driven inference and explicit generics type exactly as before, and an explicit generic still wins over the brand.

### Patch Changes

- [#3748](https://github.com/sanity-io/visual-editing/pull/3748) [`9ee705a`](https://github.com/sanity-io/visual-editing/commit/9ee705a1acc0f32af4a784caa49fc3fbbda83bfe) Thanks [@squiggler-app](https://github.com/apps/squiggler-app)! - fix(deps): update react monorepo to ^19.3.1
- Updated dependencies [[`d3ec726`](https://github.com/sanity-io/visual-editing/commit/d3ec7262719af2509f882a9e68a396ea4ecdf4a1), [`e328098`](https://github.com/sanity-io/visual-editing/commit/e3280986b5fd16df14663caba4a8227971b0039f), [`c376033`](https://github.com/sanity-io/visual-editing/commit/c3760338c8a6bf3dba2329c33ef44e728110faac), [`6962d15`](https://github.com/sanity-io/visual-editing/commit/6962d155a2a0aaffadf48dca0621f979937c9163)]:
  - @sanity/core-loader@2.3.0
  - @sanity/visual-editing-csm@3.0.19

## 2.2.3

### Patch Changes

- [#3619](https://github.com/sanity-io/visual-editing/pull/3619) [`13166c3`](https://github.com/sanity-io/visual-editing/commit/13166c3fec324525bb2e3d3ff699c93abc7562c7) Thanks [@squiggler-app](https://github.com/apps/squiggler-app)! - fix(deps): update dependency @sanity/client to v8

- [#3666](https://github.com/sanity-io/visual-editing/pull/3666) [`e9dd8e3`](https://github.com/sanity-io/visual-editing/commit/e9dd8e3b7cf276b23cb43eb638b2c3eb54c677d0) Thanks [@squiggler-app](https://github.com/apps/squiggler-app)! - fix(deps): update dependency @sanity/client to ^8.5.0
- Updated dependencies [[`13166c3`](https://github.com/sanity-io/visual-editing/commit/13166c3fec324525bb2e3d3ff699c93abc7562c7), [`e9dd8e3`](https://github.com/sanity-io/visual-editing/commit/e9dd8e3b7cf276b23cb43eb638b2c3eb54c677d0)]:
  - @sanity/core-loader@2.2.3

## 2.2.2

### Patch Changes

- Updated dependencies [[`3b8e806`](https://github.com/sanity-io/visual-editing/commit/3b8e806f7bf53afbba2c55f603292f001ea985ff)]:
  - @sanity/visual-editing-csm@3.0.18
  - @sanity/core-loader@2.2.2

## 2.2.1

### Patch Changes

- Updated dependencies [[`ae2c174`](https://github.com/sanity-io/visual-editing/commit/ae2c1749f04a69a98b1c5cc72537da82671389ea)]:
  - @sanity/visual-editing-csm@3.0.17
  - @sanity/core-loader@2.2.1

## 2.2.0

### Minor Changes

- [#3620](https://github.com/sanity-io/visual-editing/pull/3620) [`8748e20`](https://github.com/sanity-io/visual-editing/commit/8748e20f7a89635f33c0eba4d79d6987a2a6939d) Thanks [@rexxars](https://github.com/rexxars)! - feat: accept any `@sanity/client` version in the loaders via `SanityClientLike`

  Options that took a client used to be typed as `SanityClient | SanityStegaClient`. `SanityClient`
  declares a `#private` field, which makes it nominal rather than structural, so a client only
  satisfied it when it came from the exact same copy of `@sanity/client`. Passing a client from a
  different major failed to typecheck, and so did a duplicate install of the same version:

  ```
  Type 'SanityClient' is not assignable to type 'SanityClient | SanityStegaClient'.
    Property '#private' in type 'SanityClient' refers to a different member that cannot be
    accessed from within type 'SanityClient'.
  ```

  These options now take `SanityClientLike`, a structural interface covering only what the loaders
  use: `config()`, `withConfig()` and `fetch()`. Any client satisfies it, from any version, including
  the ones from `@sanity/client/stega`, `@sanity/preview-kit/client` and `next-sanity`.

  This affects `createQueryStore({client})`, `setServerClient()`, `enableLiveMode({client})`,
  `useLiveMode({client})`, `handlePreview({client})` and `handleLoadQuery({client})`. All of them
  accept strictly more than before, so no changes are needed.

  For SvelteKit, `event.locals.client` still gives you the full `SanityClient` API. If your app
  resolves a different copy of `@sanity/client` than these packages do, name your own client type in
  `app.d.ts` to avoid a mismatch:

  ```ts
  import type {SanityClient} from '@sanity/client'
  import type {LoaderLocals} from '@sanity/svelte-loader'

  declare global {
    namespace App {
      interface Locals extends LoaderLocals<SanityClient> {}
    }
  }
  ```

  The one narrowing is `unstable__serverClient.instance`, which is now `SanityClientLike`. It is
  marked `@internal` and prefixed `unstable__`.

### Patch Changes

- Updated dependencies [[`8748e20`](https://github.com/sanity-io/visual-editing/commit/8748e20f7a89635f33c0eba4d79d6987a2a6939d), [`8748e20`](https://github.com/sanity-io/visual-editing/commit/8748e20f7a89635f33c0eba4d79d6987a2a6939d)]:
  - @sanity/core-loader@2.2.0
  - @sanity/visual-editing-csm@3.0.16

## 2.1.4

### Patch Changes

- [#3560](https://github.com/sanity-io/visual-editing/pull/3560) [`30ddf14`](https://github.com/sanity-io/visual-editing/commit/30ddf1414558d60f2b1178764f1d952dddc9c4c5) Thanks [@squiggler-app](https://github.com/apps/squiggler-app)! - fix(deps): update dependency @sanity/client to ^7.26.2

- Updated dependencies [[`30ddf14`](https://github.com/sanity-io/visual-editing/commit/30ddf1414558d60f2b1178764f1d952dddc9c4c5), [`46291d1`](https://github.com/sanity-io/visual-editing/commit/46291d1e713233bf5febfc8d082d1d82c2f329a5), [`6e88ecc`](https://github.com/sanity-io/visual-editing/commit/6e88ecc8ba5ff771d82a5359087c18c38fa07493), [`af1c91e`](https://github.com/sanity-io/visual-editing/commit/af1c91e998a18fc591e2ed1a6331807e26ee7f62)]:
  - @sanity/core-loader@2.1.4
  - @sanity/visual-editing-csm@3.0.15

## 2.1.3

### Patch Changes

- [#3567](https://github.com/sanity-io/visual-editing/pull/3567) [`957dcf6`](https://github.com/sanity-io/visual-editing/commit/957dcf6d43eb2179b365273241ce866bf1ab28c7) Thanks [@stipsan](https://github.com/stipsan)! - Build with `@sanity/pkg-utils` v12 (tsdown). Internal build-tooling change; export paths for consumers are unchanged aside from dropping a broken `types` condition on the `./svelte` export that pointed at a non-existent `dist-svelte/index.d.ts`.

- Updated dependencies [[`84c76e8`](https://github.com/sanity-io/visual-editing/commit/84c76e80b9a60343277f71bbfb6131987e8dabf3), [`957dcf6`](https://github.com/sanity-io/visual-editing/commit/957dcf6d43eb2179b365273241ce866bf1ab28c7)]:
  - @sanity/visual-editing-csm@3.0.14
  - @sanity/core-loader@2.1.3

## 2.1.2

### Patch Changes

- [#3548](https://github.com/sanity-io/visual-editing/pull/3548) [`e98a4a2`](https://github.com/sanity-io/visual-editing/commit/e98a4a2d4868b298f3d50eb92cbb848d15ba2225) Thanks [@stipsan](https://github.com/stipsan)! - fix(deps): bump shared dependencies to latest (sanity ^6.6.0, react ^19.2.8, typescript 6.0.3, @sanity/pkg-utils ^11.0.13, styled-components ^6.4.4)

- Updated dependencies [[`e98a4a2`](https://github.com/sanity-io/visual-editing/commit/e98a4a2d4868b298f3d50eb92cbb848d15ba2225)]:
  - @sanity/core-loader@2.1.2
  - @sanity/visual-editing-csm@3.0.13

## 2.1.1

### Patch Changes

- Updated dependencies [[`a38e573`](https://github.com/sanity-io/visual-editing/commit/a38e5739d875db5115077a171e34ddd1ed1622e5)]:
  - @sanity/visual-editing-csm@3.0.12
  - @sanity/core-loader@2.1.1

## 2.1.0

### Minor Changes

- [#3500](https://github.com/sanity-io/visual-editing/pull/3500) [`12a7ed2`](https://github.com/sanity-io/visual-editing/commit/12a7ed2c7f8aefefc1a527ed584bcc73393881c6) Thanks [@pedrobonamin](https://github.com/pedrobonamin)! - Pass editing variants through loaders and visual editing alongside perspective.

### Patch Changes

- Updated dependencies [[`12a7ed2`](https://github.com/sanity-io/visual-editing/commit/12a7ed2c7f8aefefc1a527ed584bcc73393881c6)]:
  - @sanity/core-loader@2.1.0

## 2.0.15

### Patch Changes

- Updated dependencies []:
  - @sanity/visual-editing-csm@3.0.11
  - @sanity/core-loader@2.0.14

## 2.0.14

### Patch Changes

- [#3477](https://github.com/sanity-io/visual-editing/pull/3477) [`0332f7f`](https://github.com/sanity-io/visual-editing/commit/0332f7faba74f349c7b3ce6ea8270350469307de) Thanks [@renovate](https://github.com/apps/renovate)! - fix(deps): update dependency @sanity/client to ^7.23.0

- Updated dependencies [[`659d8bd`](https://github.com/sanity-io/visual-editing/commit/659d8bdc62a93b271a73fe9bd236d6b721e6a03e), [`0332f7f`](https://github.com/sanity-io/visual-editing/commit/0332f7faba74f349c7b3ce6ea8270350469307de), [`ae57240`](https://github.com/sanity-io/visual-editing/commit/ae57240927e2d2d1a51e4d6bd6a15e0620398fe1)]:
  - @sanity/visual-editing-csm@3.0.10
  - @sanity/core-loader@2.0.13

## 2.0.13

### Patch Changes

- [#3452](https://github.com/sanity-io/visual-editing/pull/3452) [`3554859`](https://github.com/sanity-io/visual-editing/commit/3554859a38fcd5f8966ca80979ef1cbb3b7dc80f) Thanks [@renovate](https://github.com/apps/renovate)! - fix(deps): update dependency @sanity/client to ^7.22.1

- Updated dependencies [[`159968b`](https://github.com/sanity-io/visual-editing/commit/159968bdfbb9c040c8202faaaa26efbc0a1e0b04), [`3554859`](https://github.com/sanity-io/visual-editing/commit/3554859a38fcd5f8966ca80979ef1cbb3b7dc80f)]:
  - @sanity/core-loader@2.0.12
  - @sanity/visual-editing-csm@3.0.9

## 2.0.12

### Patch Changes

- [`5772cca`](https://github.com/sanity-io/visual-editing/commit/5772ccac5b165e6c3aff1b127b0b0419588e5197) Thanks [@stipsan](https://github.com/stipsan)! - Fix regression in generated `.d.ts`

  [An issue in `rolldown-plugin-dts` caused some typings to be missing.](https://github.com/sxzz/rolldown-plugin-dts/issues/227)

- Updated dependencies [[`5772cca`](https://github.com/sanity-io/visual-editing/commit/5772ccac5b165e6c3aff1b127b0b0419588e5197)]:
  - @sanity/core-loader@2.0.11

## 2.0.11

### Patch Changes

- [#3417](https://github.com/sanity-io/visual-editing/pull/3417) [`4b9f4e0`](https://github.com/sanity-io/visual-editing/commit/4b9f4e02c923d0139b90c82fff79483e71c6ff7b) Thanks [@copilot-swe-agent](https://github.com/apps/copilot-swe-agent)! - Add `publishConfig.exports` to improve package resolution for consumers by stripping the `source` export condition from published builds

- Updated dependencies [[`4b9f4e0`](https://github.com/sanity-io/visual-editing/commit/4b9f4e02c923d0139b90c82fff79483e71c6ff7b)]:
  - @sanity/core-loader@2.0.10

## 2.0.10

### Patch Changes

- [`82a9bc1`](https://github.com/sanity-io/visual-editing/commit/82a9bc1e5179ac7c7e4a878cbe0339362dd22e06) Thanks [@stipsan](https://github.com/stipsan)! - Update Sanity dependency ranges.

- Updated dependencies [[`82a9bc1`](https://github.com/sanity-io/visual-editing/commit/82a9bc1e5179ac7c7e4a878cbe0339362dd22e06)]:
  - @sanity/core-loader@2.0.9
  - @sanity/visual-editing-csm@3.0.8

## 2.0.9

### Patch Changes

- [#3386](https://github.com/sanity-io/visual-editing/pull/3386) [`2b09955`](https://github.com/sanity-io/visual-editing/commit/2b09955d5dc783d861f256d6728e1be4ebcf8729) Thanks [@copilot-swe-agent](https://github.com/apps/copilot-swe-agent)! - fix(deps): update @sanity/client to ^7.21.0

- Updated dependencies [[`2b09955`](https://github.com/sanity-io/visual-editing/commit/2b09955d5dc783d861f256d6728e1be4ebcf8729)]:
  - @sanity/visual-editing-csm@3.0.7
  - @sanity/core-loader@2.0.8

## [2.0.8](https://github.com/sanity-io/visual-editing/compare/react-loader-v2.0.7...react-loader-v2.0.8) (2026-03-19)

### Bug Fixes

- **deps:** upgrade `@sanity/client` to v7.18.0 ([f8bbe8e](https://github.com/sanity-io/visual-editing/commit/f8bbe8e70003f8bbf93a33f8355381d488b9f8db))

### Dependencies

- The following workspace dependencies were updated
  - dependencies
    - @sanity/core-loader bumped to 2.0.7
    - @sanity/visual-editing-csm bumped to 3.0.6

## [2.0.7](https://github.com/sanity-io/visual-editing/compare/react-loader-v2.0.6...react-loader-v2.0.7) (2026-02-03)

### Bug Fixes

- **deps:** update non-major ([bce7118](https://github.com/sanity-io/visual-editing/commit/bce71184463bc8fc8e5e55d14db660c3eb5fb35f))

### Dependencies

- The following workspace dependencies were updated
  - dependencies
    - @sanity/core-loader bumped to 2.0.6
    - @sanity/visual-editing-csm bumped to 3.0.5

## [2.0.6](https://github.com/sanity-io/visual-editing/compare/react-loader-v2.0.5...react-loader-v2.0.6) (2026-01-19)

### Bug Fixes

- **react-loader:** Restore export condition ordering for worker/edge environments ([#3338](https://github.com/sanity-io/visual-editing/issues/3338)) ([b831ae0](https://github.com/sanity-io/visual-editing/commit/b831ae0537fa97f36a3c60939ae52453339513e0)), closes [#3337](https://github.com/sanity-io/visual-editing/issues/3337)

## [2.0.5](https://github.com/sanity-io/visual-editing/compare/react-loader-v2.0.4...react-loader-v2.0.5) (2025-12-31)

### Bug Fixes

- replace some `catalog:` prefixes with regular semver ([0f7fe31](https://github.com/sanity-io/visual-editing/commit/0f7fe31b1a889cb6f07f5bc4626df726a7ae7e43))

### Dependencies

- The following workspace dependencies were updated
  - dependencies
    - @sanity/core-loader bumped to 2.0.5
    - @sanity/visual-editing-csm bumped to 3.0.4

## [2.0.4](https://github.com/sanity-io/visual-editing/compare/react-loader-v2.0.3...react-loader-v2.0.4) (2025-12-17)

### Bug Fixes

- use `@sanity/tsconfig` and upgrade `@sanity/pkg-utils` ([#3318](https://github.com/sanity-io/visual-editing/issues/3318)) ([e624b3b](https://github.com/sanity-io/visual-editing/commit/e624b3b9000c881b8a5834ea7c2258f3acda943f))

### Dependencies

- The following workspace dependencies were updated
  - dependencies
    - @sanity/core-loader bumped to 2.0.4
    - @sanity/visual-editing-csm bumped to 3.0.3

## [2.0.3](https://github.com/sanity-io/visual-editing/compare/react-loader-v2.0.2...react-loader-v2.0.3) (2025-12-17)

### Dependencies

- The following workspace dependencies were updated
  - dependencies
    - @sanity/core-loader bumped to 2.0.3
    - @sanity/visual-editing-csm bumped to 3.0.2

## [2.0.2](https://github.com/sanity-io/visual-editing/compare/react-loader-v2.0.1...react-loader-v2.0.2) (2025-12-16)

### Dependencies

- The following workspace dependencies were updated
  - dependencies
    - @sanity/core-loader bumped to 2.0.2
    - @sanity/visual-editing-csm bumped to 3.0.1

## [2.0.1](https://github.com/sanity-io/visual-editing/compare/react-loader-v2.0.0...react-loader-v2.0.1) (2025-12-16)

### Dependencies

- The following workspace dependencies were updated
  - dependencies
    - @sanity/core-loader bumped to 2.0.1
    - @sanity/visual-editing-csm bumped to 3.0.0

## [2.0.0](https://github.com/sanity-io/visual-editing/compare/react-loader-v1.11.22...react-loader-v2.0.0) (2025-10-26)

### ⚠ BREAKING CHANGES

- @sanity/core-loader bumped to 2.0.0

### Bug Fixes

- @sanity/core-loader bumped to 2.0.0 ([054c2aa](https://github.com/sanity-io/visual-editing/commit/054c2aaeb5a725780f8b57485e3911b632ef21a8))

### Dependencies

- The following workspace dependencies were updated
  - dependencies
    - @sanity/core-loader bumped to 2.0.0

## [1.11.22](https://github.com/sanity-io/visual-editing/compare/react-loader-v1.11.21...react-loader-v1.11.22) (2025-10-16)

### Dependencies

- The following workspace dependencies were updated
  - dependencies
    - @sanity/core-loader bumped to 1.8.21
    - @sanity/visual-editing-csm bumped to 2.0.26

## [1.11.21](https://github.com/sanity-io/visual-editing/compare/react-loader-v1.11.20...react-loader-v1.11.21) (2025-10-16)

### Dependencies

- The following workspace dependencies were updated
  - dependencies
    - @sanity/core-loader bumped to 1.8.20

## [1.11.20](https://github.com/sanity-io/visual-editing/compare/react-loader-v1.11.19...react-loader-v1.11.20) (2025-10-15)

### Dependencies

- The following workspace dependencies were updated
  - dependencies
    - @sanity/core-loader bumped to 1.8.19
    - @sanity/visual-editing-csm bumped to 2.0.25

## [1.11.19](https://github.com/sanity-io/visual-editing/compare/react-loader-v1.11.18...react-loader-v1.11.19) (2025-09-05)

### Bug Fixes

- use stable react, next and sanity peer dep ranges ([e58d995](https://github.com/sanity-io/visual-editing/commit/e58d995d57beba1e74f9ec7a2c15831c5cc04446))

### Dependencies

- The following workspace dependencies were updated
  - dependencies
    - @sanity/core-loader bumped to 1.8.18
    - @sanity/visual-editing-csm bumped to 2.0.24

## [1.11.18](https://github.com/sanity-io/visual-editing/compare/react-loader-v1.11.17...react-loader-v1.11.18) (2025-08-05)

### Dependencies

- The following workspace dependencies were updated
  - dependencies
    - @sanity/core-loader bumped to 1.8.17

## [1.11.17](https://github.com/sanity-io/visual-editing/compare/react-loader-v1.11.16...react-loader-v1.11.17) (2025-08-01)

### Dependencies

- The following workspace dependencies were updated
  - dependencies
    - @sanity/core-loader bumped to 1.8.16
    - @sanity/visual-editing-csm bumped to 2.0.23

## [1.11.16](https://github.com/sanity-io/visual-editing/compare/react-loader-v1.11.15...react-loader-v1.11.16) (2025-07-24)

### Dependencies

- The following workspace dependencies were updated
  - dependencies
    - @sanity/core-loader bumped to 1.8.15
    - @sanity/visual-editing-csm bumped to 2.0.22

## [1.11.15](https://github.com/sanity-io/visual-editing/compare/react-loader-v1.11.14...react-loader-v1.11.15) (2025-07-21)

### Bug Fixes

- **deps:** update dependency @sanity/pkg-utils to v7 ([#3125](https://github.com/sanity-io/visual-editing/issues/3125)) ([58d123b](https://github.com/sanity-io/visual-editing/commit/58d123bace5c58f634f239bea88e1d975ec5c963))

### Dependencies

- The following workspace dependencies were updated
  - dependencies
    - @sanity/core-loader bumped to 1.8.14
    - @sanity/visual-editing-csm bumped to 2.0.21

## [1.11.14](https://github.com/sanity-io/visual-editing/compare/react-loader-v1.11.13...react-loader-v1.11.14) (2025-07-17)

### Bug Fixes

- **deps:** update dependency @sanity/client to ^7.8.0 ([95f2802](https://github.com/sanity-io/visual-editing/commit/95f2802ab1220a55eebd8816098fe6ae80982370))

### Dependencies

- The following workspace dependencies were updated
  - dependencies
    - @sanity/core-loader bumped to 1.8.13
    - @sanity/visual-editing-csm bumped to 2.0.20

## [1.11.13](https://github.com/sanity-io/visual-editing/compare/react-loader-v1.11.12...react-loader-v1.11.13) (2025-07-11)

### Dependencies

- The following workspace dependencies were updated
  - dependencies
    - @sanity/core-loader bumped to 1.8.12

## [1.11.12](https://github.com/sanity-io/visual-editing/compare/react-loader-v1.11.11...react-loader-v1.11.12) (2025-07-10)

### Bug Fixes

- **deps:** update dependency @sanity/client to v7.6.0 ([#3020](https://github.com/sanity-io/visual-editing/issues/3020)) ([039b859](https://github.com/sanity-io/visual-editing/commit/039b859f2190453e2d7530f2f9c99ba1209e4808))

### Dependencies

- The following workspace dependencies were updated
  - dependencies
    - @sanity/core-loader bumped to 1.8.11
    - @sanity/visual-editing-csm bumped to 2.0.19

## [1.11.11](https://github.com/sanity-io/visual-editing/compare/react-loader-v1.11.10...react-loader-v1.11.11) (2025-05-29)

### Dependencies

- The following workspace dependencies were updated
  - dependencies
    - @sanity/core-loader bumped to 1.8.10
    - @sanity/visual-editing-csm bumped to 2.0.18

## [1.11.10](https://github.com/sanity-io/visual-editing/compare/react-loader-v1.11.9...react-loader-v1.11.10) (2025-05-21)

### Dependencies

- The following workspace dependencies were updated
  - dependencies
    - @sanity/core-loader bumped to 1.8.9

## [1.11.9](https://github.com/sanity-io/visual-editing/compare/react-loader-v1.11.8...react-loader-v1.11.9) (2025-05-07)

### Bug Fixes

- **deps:** update dependency @sanity/client to v7.1.0 ([#2984](https://github.com/sanity-io/visual-editing/issues/2984)) ([a9f8b89](https://github.com/sanity-io/visual-editing/commit/a9f8b898e4d6d6556336e69c3916ec06456db1f9))

### Dependencies

- The following workspace dependencies were updated
  - dependencies
    - @sanity/core-loader bumped to 1.8.8
    - @sanity/visual-editing-csm bumped to 2.0.17

## [1.11.8](https://github.com/sanity-io/visual-editing/compare/react-loader-v1.11.7...react-loader-v1.11.8) (2025-04-30)

### Dependencies

- The following workspace dependencies were updated
  - dependencies
    - @sanity/core-loader bumped to 1.8.7
    - @sanity/visual-editing-csm bumped to 2.0.16

## [1.11.7](https://github.com/sanity-io/visual-editing/compare/react-loader-v1.11.6...react-loader-v1.11.7) (2025-04-30)

### Bug Fixes

- **deps:** update dependency @sanity/client to v7 ([#2964](https://github.com/sanity-io/visual-editing/issues/2964)) ([473f7ed](https://github.com/sanity-io/visual-editing/commit/473f7edc872a6bc926dcbc7ecbb355fb7fa23229))

### Dependencies

- The following workspace dependencies were updated
  - dependencies
    - @sanity/core-loader bumped to 1.8.6
    - @sanity/visual-editing-csm bumped to 2.0.15

## [1.11.6](https://github.com/sanity-io/visual-editing/compare/react-loader-v1.11.5...react-loader-v1.11.6) (2025-04-11)

### Bug Fixes

- **deps:** update dependency @sanity/client to ^6.29.0 ([2a8ff1e](https://github.com/sanity-io/visual-editing/commit/2a8ff1e9369b8a27bb3c122d5f5f9046be43c5a1))

### Dependencies

- The following workspace dependencies were updated
  - dependencies
    - @sanity/core-loader bumped to 1.8.5
    - @sanity/visual-editing-csm bumped to 2.0.14

## [1.11.5](https://github.com/sanity-io/visual-editing/compare/react-loader-v1.11.4...react-loader-v1.11.5) (2025-04-10)

### Dependencies

- The following workspace dependencies were updated
  - dependencies
    - @sanity/core-loader bumped to 1.8.4

## [1.11.4](https://github.com/sanity-io/visual-editing/compare/react-loader-v1.11.3...react-loader-v1.11.4) (2025-04-10)

### Dependencies

- The following workspace dependencies were updated
  - dependencies
    - @sanity/core-loader bumped to 1.8.3
    - @sanity/visual-editing-csm bumped to 2.0.13

## [1.11.3](https://github.com/sanity-io/visual-editing/compare/react-loader-v1.11.2...react-loader-v1.11.3) (2025-04-10)

### Bug Fixes

- speed up experimental query perf ([#2931](https://github.com/sanity-io/visual-editing/issues/2931)) ([e4067ab](https://github.com/sanity-io/visual-editing/commit/e4067ab4f0e3f1e09194ecc7de18b732b0d0db16))

## [1.11.2](https://github.com/sanity-io/visual-editing/compare/react-loader-v1.11.1...react-loader-v1.11.2) (2025-04-10)

### Dependencies

- The following workspace dependencies were updated
  - dependencies
    - @sanity/core-loader bumped to 1.8.2
    - @sanity/visual-editing-csm bumped to 2.0.12

## [1.11.1](https://github.com/sanity-io/visual-editing/compare/react-loader-v1.11.0...react-loader-v1.11.1) (2025-04-01)

### Bug Fixes

- **deps:** update dependency @sanity/client to ^6.28.4 ([#2884](https://github.com/sanity-io/visual-editing/issues/2884)) ([be6dca0](https://github.com/sanity-io/visual-editing/commit/be6dca0867a2f47abccb0cec837968362f7130f5))

### Dependencies

- The following workspace dependencies were updated
  - dependencies
    - @sanity/core-loader bumped to 1.8.1
    - @sanity/visual-editing-csm bumped to 2.0.11

## [1.11.0](https://github.com/sanity-io/visual-editing/compare/react-loader-v1.10.51...react-loader-v1.11.0) (2025-03-24)

### Features

- **core-loader:** add onPerspective to live mode ([#2853](https://github.com/sanity-io/visual-editing/issues/2853)) ([1acfd65](https://github.com/sanity-io/visual-editing/commit/1acfd6587143144981bba6d505f102e09ad76f1a))

### Dependencies

- The following workspace dependencies were updated
  - dependencies
    - @sanity/core-loader bumped to 1.8.0
    - @sanity/visual-editing-csm bumped to 2.0.10

## [1.10.51](https://github.com/sanity-io/visual-editing/compare/react-loader-v1.10.50...react-loader-v1.10.51) (2025-03-21)

### Dependencies

- The following workspace dependencies were updated
  - dependencies
    - @sanity/core-loader bumped to 1.7.42

## [1.10.50](https://github.com/sanity-io/visual-editing/compare/react-loader-v1.10.49...react-loader-v1.10.50) (2025-03-17)

### Dependencies

- The following workspace dependencies were updated
  - dependencies
    - @sanity/core-loader bumped to 1.7.41
    - @sanity/visual-editing-csm bumped to 2.0.9

## [1.10.49](https://github.com/sanity-io/visual-editing/compare/react-loader-v1.10.48...react-loader-v1.10.49) (2025-03-14)

### Dependencies

- The following workspace dependencies were updated
  - dependencies
    - @sanity/core-loader bumped to 1.7.40

## [1.10.48](https://github.com/sanity-io/visual-editing/compare/react-loader-v1.10.47...react-loader-v1.10.48) (2025-03-12)

### Bug Fixes

- **deps:** update dependency @sanity/client to ^6.28.2 ([#2779](https://github.com/sanity-io/visual-editing/issues/2779)) ([6336984](https://github.com/sanity-io/visual-editing/commit/63369840603698bace92a6b317b830461f65e3ff))
- **deps:** update dependency @sanity/client to ^6.28.3 ([#2808](https://github.com/sanity-io/visual-editing/issues/2808)) ([a2f657d](https://github.com/sanity-io/visual-editing/commit/a2f657dd8a3b63a229492eb5790932da7cacace5))

### Dependencies

- The following workspace dependencies were updated
  - dependencies
    - @sanity/core-loader bumped to 1.7.39
    - @sanity/visual-editing-csm bumped to 2.0.8

## [1.10.47](https://github.com/sanity-io/visual-editing/compare/react-loader-v1.10.46...react-loader-v1.10.47) (2025-03-03)

### Dependencies

- The following workspace dependencies were updated
  - dependencies
    - @sanity/core-loader bumped to 1.7.38
    - @sanity/visual-editing-csm bumped to 2.0.7

## [1.10.46](https://github.com/sanity-io/visual-editing/compare/react-loader-v1.10.45...react-loader-v1.10.46) (2025-02-24)

### Dependencies

- The following workspace dependencies were updated
  - dependencies
    - @sanity/core-loader bumped to 1.7.37
    - @sanity/visual-editing-csm bumped to 2.0.6

## [1.10.45](https://github.com/sanity-io/visual-editing/compare/react-loader-v1.10.44...react-loader-v1.10.45) (2025-02-17)

### Dependencies

- The following workspace dependencies were updated
  - dependencies
    - @sanity/core-loader bumped to 1.7.36
    - @sanity/visual-editing-csm bumped to 2.0.5

## [1.10.44](https://github.com/sanity-io/visual-editing/compare/react-loader-v1.10.43...react-loader-v1.10.44) (2025-02-12)

### Bug Fixes

- replace `previewDrafts` with `drafts` ([#2676](https://github.com/sanity-io/visual-editing/issues/2676)) ([9db9390](https://github.com/sanity-io/visual-editing/commit/9db9390970d66d5df5c9dc79c82c35d7f2cd0726))

### Dependencies

- The following workspace dependencies were updated
  - dependencies
    - @sanity/core-loader bumped to 1.7.35

## [1.10.43](https://github.com/sanity-io/visual-editing/compare/react-loader-v1.10.42...react-loader-v1.10.43) (2025-02-10)

### Bug Fixes

- relax semver ([8af6dd0](https://github.com/sanity-io/visual-editing/commit/8af6dd0d5fb3f0cf6fc9f749d8ca2e1b4a2f4abc))

### Dependencies

- The following workspace dependencies were updated
  - dependencies
    - @sanity/core-loader bumped to 1.7.34
    - @sanity/visual-editing-csm bumped to 2.0.4

## [1.10.42](https://github.com/sanity-io/visual-editing/compare/react-loader-v1.10.41...react-loader-v1.10.42) (2025-02-07)

### Dependencies

- The following workspace dependencies were updated
  - dependencies
    - @sanity/core-loader bumped to 1.7.33
    - @sanity/visual-editing-csm bumped to 2.0.3

## [1.10.41](https://github.com/sanity-io/visual-editing/compare/react-loader-v1.10.40...react-loader-v1.10.41) (2025-01-30)

### Dependencies

- The following workspace dependencies were updated
  - dependencies
    - @sanity/core-loader bumped to 1.7.32

## [1.10.40](https://github.com/sanity-io/visual-editing/compare/react-loader-v1.10.39...react-loader-v1.10.40) (2025-01-28)

### Bug Fixes

- **deps:** update dependency @sanity/client to ^6.27.2 ([#2578](https://github.com/sanity-io/visual-editing/issues/2578)) ([de598b8](https://github.com/sanity-io/visual-editing/commit/de598b8b05fae82755faee31162ecb005af65b02))

### Dependencies

- The following workspace dependencies were updated
  - dependencies
    - @sanity/core-loader bumped to 1.7.31
    - @sanity/visual-editing-csm bumped to 2.0.2

## [1.10.39](https://github.com/sanity-io/visual-editing/compare/react-loader-v1.10.38...react-loader-v1.10.39) (2025-01-22)

### Bug Fixes

- **deps:** update dependency @sanity/client to ^6.27.0 (main) ([#2548](https://github.com/sanity-io/visual-editing/issues/2548)) ([faeb98f](https://github.com/sanity-io/visual-editing/commit/faeb98f5b0f029409c1d5c4e2e0bd4c2e0512cbb))

### Dependencies

- The following workspace dependencies were updated
  - dependencies
    - @sanity/core-loader bumped to 1.7.30
    - @sanity/visual-editing-csm bumped to 2.0.1

## [1.10.38](https://github.com/sanity-io/visual-editing/compare/react-loader-v1.10.37...react-loader-v1.10.38) (2025-01-22)

### Bug Fixes

- **deps:** update dependency @sanity/client to ^6.26.0 ([#2539](https://github.com/sanity-io/visual-editing/issues/2539)) ([668143a](https://github.com/sanity-io/visual-editing/commit/668143a55ab81e29140c7b3aa04ca5501b4acdb9))

### Dependencies

- The following workspace dependencies were updated
  - dependencies
    - @sanity/core-loader bumped to 1.7.29
    - @sanity/visual-editing-csm bumped to 2.0.0

## [1.10.37](https://github.com/sanity-io/visual-editing/compare/react-loader-v1.10.36...react-loader-v1.10.37) (2025-01-21)

### Dependencies

- The following workspace dependencies were updated
  - dependencies
    - @sanity/core-loader bumped to 1.7.28
    - @sanity/visual-editing-csm bumped to 1.0.1

## [1.10.36](https://github.com/sanity-io/visual-editing/compare/react-loader-v1.10.35...react-loader-v1.10.36) (2025-01-17)

### Bug Fixes

- replace `@repo/visual-editing-helpers` ([#2520](https://github.com/sanity-io/visual-editing/issues/2520)) ([7784f6f](https://github.com/sanity-io/visual-editing/commit/7784f6f54eb455ec1fe4ec50c387a87a875aceae))

### Dependencies

- The following workspace dependencies were updated
  - dependencies
    - @sanity/core-loader bumped to 1.7.27
    - @sanity/visual-editing-csm bumped to 1.0.0

## [1.10.35](https://github.com/sanity-io/visual-editing/compare/react-loader-v1.10.34...react-loader-v1.10.35) (2025-01-14)

### Dependencies

- The following workspace dependencies were updated
  - dependencies
    - @sanity/core-loader bumped to 1.7.26

## [1.10.34](https://github.com/sanity-io/visual-editing/compare/react-loader-v1.10.33...react-loader-v1.10.34) (2025-01-09)

### Dependencies

- The following workspace dependencies were updated
  - dependencies
    - @sanity/core-loader bumped to 1.7.25

## [1.10.33](https://github.com/sanity-io/visual-editing/compare/react-loader-v1.10.32...react-loader-v1.10.33) (2025-01-09)

### Bug Fixes

- ship react 19 ready typings ([67b9187](https://github.com/sanity-io/visual-editing/commit/67b9187bbfd6d31fca437dd9c9eb80b1f1c296a4))

### Dependencies

- The following workspace dependencies were updated
  - dependencies
    - @sanity/core-loader bumped to 1.7.24

## [1.10.32](https://github.com/sanity-io/visual-editing/compare/react-loader-v1.10.31...react-loader-v1.10.32) (2025-01-06)

### Dependencies

- The following workspace dependencies were updated
  - dependencies
    - @sanity/core-loader bumped to 1.7.23

## [1.10.31](https://github.com/sanity-io/visual-editing/compare/react-loader-v1.10.30...react-loader-v1.10.31) (2024-12-21)

### Dependencies

- The following workspace dependencies were updated
  - dependencies
    - @sanity/core-loader bumped to 1.7.22

## [1.10.30](https://github.com/sanity-io/visual-editing/compare/react-loader-v1.10.29...react-loader-v1.10.30) (2024-12-16)

### Dependencies

- The following workspace dependencies were updated
  - dependencies
    - @sanity/core-loader bumped to 1.7.21

## [1.10.29](https://github.com/sanity-io/visual-editing/compare/react-loader-v1.10.28...react-loader-v1.10.29) (2024-12-16)

### Dependencies

- The following workspace dependencies were updated
  - dependencies
    - @sanity/core-loader bumped to 1.7.20

## [1.10.28](https://github.com/sanity-io/visual-editing/compare/react-loader-v1.10.27...react-loader-v1.10.28) (2024-12-05)

### Dependencies

- The following workspace dependencies were updated
  - dependencies
    - @sanity/core-loader bumped to 1.7.19

## [1.10.27](https://github.com/sanity-io/visual-editing/compare/react-loader-v1.10.26...react-loader-v1.10.27) (2024-12-03)

### Dependencies

- The following workspace dependencies were updated
  - dependencies
    - @sanity/core-loader bumped to 1.7.18

## [1.10.26](https://github.com/sanity-io/visual-editing/compare/react-loader-v1.10.25...react-loader-v1.10.26) (2024-12-03)

### Bug Fixes

- use direct dependency on `@sanity/client` ([43f8d13](https://github.com/sanity-io/visual-editing/commit/43f8d13051bba95f73c006a597b6a67ba4588e5a))

### Dependencies

- The following workspace dependencies were updated
  - dependencies
    - @sanity/core-loader bumped to 1.7.17

## [1.10.25](https://github.com/sanity-io/visual-editing/compare/react-loader-v1.10.24...react-loader-v1.10.25) (2024-12-03)

### Dependencies

- The following workspace dependencies were updated
  - dependencies
    - @sanity/core-loader bumped to 1.7.16

## [1.10.24](https://github.com/sanity-io/visual-editing/compare/react-loader-v1.10.23...react-loader-v1.10.24) (2024-12-02)

### Bug Fixes

- **deps:** update dependency @sanity/client to ^6.23.0 ([#2244](https://github.com/sanity-io/visual-editing/issues/2244)) ([eeacde8](https://github.com/sanity-io/visual-editing/commit/eeacde893e6534b14344581456e3e2147b84f75b))

### Dependencies

- The following workspace dependencies were updated
  - dependencies
    - @sanity/core-loader bumped to 1.7.15

## [1.10.23](https://github.com/sanity-io/visual-editing/compare/react-loader-v1.10.22...react-loader-v1.10.23) (2024-11-28)

### Dependencies

- The following workspace dependencies were updated
  - dependencies
    - @sanity/core-loader bumped to 1.7.14

## [1.10.22](https://github.com/sanity-io/visual-editing/compare/react-loader-v1.10.21...react-loader-v1.10.22) (2024-11-27)

### Bug Fixes

- use stega options in loadQuery ([#1208](https://github.com/sanity-io/visual-editing/issues/1208)) ([14dae2c](https://github.com/sanity-io/visual-editing/commit/14dae2ce8ccd16c67e36a58c6ddb6af48b1b50de))

## [1.10.21](https://github.com/sanity-io/visual-editing/compare/react-loader-v1.10.20...react-loader-v1.10.21) (2024-11-26)

### Dependencies

- The following workspace dependencies were updated
  - dependencies
    - @sanity/core-loader bumped to 1.7.13

## [1.10.20](https://github.com/sanity-io/visual-editing/compare/react-loader-v1.10.19...react-loader-v1.10.20) (2024-11-19)

### Bug Fixes

- **deps:** update dependency @sanity/client to ^6.22.5 ([#2185](https://github.com/sanity-io/visual-editing/issues/2185)) ([da0aa32](https://github.com/sanity-io/visual-editing/commit/da0aa328063f1711687f8459ca00fd95a0b69ccb))

### Dependencies

- The following workspace dependencies were updated
  - dependencies
    - @sanity/core-loader bumped to 1.7.12

## [1.10.19](https://github.com/sanity-io/visual-editing/compare/react-loader-v1.10.18...react-loader-v1.10.19) (2024-11-14)

### Dependencies

- The following workspace dependencies were updated
  - dependencies
    - @sanity/core-loader bumped to 1.7.11

## [1.10.18](https://github.com/sanity-io/visual-editing/compare/react-loader-v1.10.17...react-loader-v1.10.18) (2024-11-12)

### Dependencies

- The following workspace dependencies were updated
  - dependencies
    - @sanity/core-loader bumped to 1.7.10

## [1.10.17](https://github.com/sanity-io/visual-editing/compare/react-loader-v1.10.16...react-loader-v1.10.17) (2024-11-12)

### Bug Fixes

- **deps:** update dependency @sanity/client to ^6.22.4 ([#2132](https://github.com/sanity-io/visual-editing/issues/2132)) ([4f96d9a](https://github.com/sanity-io/visual-editing/commit/4f96d9a539094173caf1644a67f168492f3a35c4))

### Dependencies

- The following workspace dependencies were updated
  - dependencies
    - @sanity/core-loader bumped to 1.7.9

## [1.10.16](https://github.com/sanity-io/visual-editing/compare/react-loader-v1.10.15...react-loader-v1.10.16) (2024-11-06)

### Bug Fixes

- **deps:** update dependency @sanity/client to ^6.22.3 ([0b78719](https://github.com/sanity-io/visual-editing/commit/0b7871937422d0d8dfe7851bd1603141f0c434c4))

### Dependencies

- The following workspace dependencies were updated
  - dependencies
    - @sanity/core-loader bumped to 1.7.8

## [1.10.15](https://github.com/sanity-io/visual-editing/compare/react-loader-v1.10.14...react-loader-v1.10.15) (2024-11-04)

### Dependencies

- The following workspace dependencies were updated
  - dependencies
    - @sanity/core-loader bumped to 1.7.7

## [1.10.14](https://github.com/sanity-io/visual-editing/compare/react-loader-v1.10.13...react-loader-v1.10.14) (2024-10-28)

### Dependencies

- The following workspace dependencies were updated
  - dependencies
    - @sanity/core-loader bumped to 1.7.6

## [1.10.13](https://github.com/sanity-io/visual-editing/compare/react-loader-v1.10.12...react-loader-v1.10.13) (2024-10-24)

### Dependencies

- The following workspace dependencies were updated
  - dependencies
    - @sanity/core-loader bumped to 1.7.5

## [1.10.12](https://github.com/sanity-io/visual-editing/compare/react-loader-v1.10.11...react-loader-v1.10.12) (2024-10-24)

### Dependencies

- The following workspace dependencies were updated
  - dependencies
    - @sanity/core-loader bumped to 1.7.4

## [1.10.11](https://github.com/sanity-io/visual-editing/compare/react-loader-v1.10.10...react-loader-v1.10.11) (2024-10-23)

### Dependencies

- The following workspace dependencies were updated
  - dependencies
    - @sanity/core-loader bumped to 1.7.3

## [1.10.10](https://github.com/sanity-io/visual-editing/compare/react-loader-v1.10.9...react-loader-v1.10.10) (2024-10-21)

### Dependencies

- The following workspace dependencies were updated
  - dependencies
    - @sanity/core-loader bumped to 1.7.2

## [1.10.9](https://github.com/sanity-io/visual-editing/compare/react-loader-v1.10.8...react-loader-v1.10.9) (2024-10-21)

### Bug Fixes

- **comlink:** handle heartbeat compatibility correctly ([#2006](https://github.com/sanity-io/visual-editing/issues/2006)) ([65af1e1](https://github.com/sanity-io/visual-editing/commit/65af1e17aa329d5f5282152d4b77bca8750a539f))

### Dependencies

- The following workspace dependencies were updated
  - dependencies
    - @sanity/core-loader bumped to 1.7.1

## [1.10.8](https://github.com/sanity-io/visual-editing/compare/react-loader-v1.10.7...react-loader-v1.10.8) (2024-10-21)

### Bug Fixes

- **deps:** update dependency @sanity/client to ^6.22.2 ([8617331](https://github.com/sanity-io/visual-editing/commit/86173315ffc6704c26d5f2d6e5fe6fed1838ad0d))
- use `@sanity/comlink` for postMessage events ([1c6769a](https://github.com/sanity-io/visual-editing/commit/1c6769a5042f4a67d76c76ac0eaa3ece66f4cb1b))

### Dependencies

- The following workspace dependencies were updated
  - dependencies
    - @sanity/core-loader bumped to 1.7.0

## [1.10.7](https://github.com/sanity-io/visual-editing/compare/react-loader-v1.10.6...react-loader-v1.10.7) (2024-09-11)

### Bug Fixes

- **deps:** update dependency @sanity/client to ^6.21.3 ([#1793](https://github.com/sanity-io/visual-editing/issues/1793)) ([1dc1b1b](https://github.com/sanity-io/visual-editing/commit/1dc1b1b9222e6a2f36d6b807415dc1a9b0a2426a))

### Dependencies

- The following workspace dependencies were updated
  - dependencies
    - @sanity/core-loader bumped to 1.6.23

## [1.10.6](https://github.com/sanity-io/visual-editing/compare/react-loader-v1.10.5...react-loader-v1.10.6) (2024-08-12)

### Bug Fixes

- **deps:** update dependency @sanity/client to v6.21.2 ([#1749](https://github.com/sanity-io/visual-editing/issues/1749)) ([b9efdd2](https://github.com/sanity-io/visual-editing/commit/b9efdd2a672fdef518bc22a29a25992c938ba1ef))

### Dependencies

- The following workspace dependencies were updated
  - dependencies
    - @sanity/core-loader bumped to 1.6.22

## [1.10.5](https://github.com/sanity-io/visual-editing/compare/react-loader-v1.10.4...react-loader-v1.10.5) (2024-08-02)

### Bug Fixes

- **deps:** update dependency @sanity/client to v6.21.1 ([#1704](https://github.com/sanity-io/visual-editing/issues/1704)) ([32f1ef8](https://github.com/sanity-io/visual-editing/commit/32f1ef8582134a130d6325320274a981217ee2e8))
- pass `tag` and `headers` options to fetch ([#1701](https://github.com/sanity-io/visual-editing/issues/1701)) ([41f8165](https://github.com/sanity-io/visual-editing/commit/41f816574d1acdd5bfae6a28086a7e1bfdefc3d1))

### Dependencies

- The following workspace dependencies were updated
  - dependencies
    - @sanity/core-loader bumped from 1.6.20 to 1.6.21

## [1.10.4](https://github.com/sanity-io/visual-editing/compare/react-loader-v1.10.3...react-loader-v1.10.4) (2024-07-03)

### Bug Fixes

- **deps:** update dependency @sanity/client to v6.20.1 ([#1680](https://github.com/sanity-io/visual-editing/issues/1680)) ([bb89688](https://github.com/sanity-io/visual-editing/commit/bb8968816838a60a32242ce803a3ef804f2f885e))

### Dependencies

- The following workspace dependencies were updated
  - dependencies
    - @sanity/core-loader bumped from 1.6.19 to 1.6.20

## [1.10.3](https://github.com/sanity-io/visual-editing/compare/react-loader-v1.10.2...react-loader-v1.10.3) (2024-06-13)

### Dependencies

- The following workspace dependencies were updated
  - dependencies
    - @sanity/core-loader bumped from 1.6.18 to 1.6.19

## [1.10.2](https://github.com/sanity-io/visual-editing/compare/react-loader-v1.10.1...react-loader-v1.10.2) (2024-06-07)

### Dependencies

- The following workspace dependencies were updated
  - dependencies
    - @sanity/core-loader bumped from 1.6.17 to 1.6.18

## [1.10.1](https://github.com/sanity-io/visual-editing/compare/react-loader-v1.10.0...react-loader-v1.10.1) (2024-05-30)

### Bug Fixes

- **deps:** update dependency @sanity/client to v6.19.1 ([#1602](https://github.com/sanity-io/visual-editing/issues/1602)) ([ebaa50c](https://github.com/sanity-io/visual-editing/commit/ebaa50ca0bf6f6324819a9b3ceb85eb1326d7d72))

### Dependencies

- The following workspace dependencies were updated
  - dependencies
    - @sanity/core-loader bumped from 1.6.16 to 1.6.17

## [1.10.0](https://github.com/sanity-io/visual-editing/compare/react-loader-v1.9.21...react-loader-v1.10.0) (2024-05-29)

### Features

- support react 19 ([#1592](https://github.com/sanity-io/visual-editing/issues/1592)) ([da27d3c](https://github.com/sanity-io/visual-editing/commit/da27d3c6c39e356d35aba8c7148d6a551f334165))

## [1.9.21](https://github.com/sanity-io/visual-editing/compare/react-loader-v1.9.20...react-loader-v1.9.21) (2024-05-28)

### Bug Fixes

- **deps:** update dependency @sanity/client to v6.19.0 ([#1575](https://github.com/sanity-io/visual-editing/issues/1575)) ([f0094a1](https://github.com/sanity-io/visual-editing/commit/f0094a1ee716f856cc424f82bc68ca2b99881575))

### Dependencies

- The following workspace dependencies were updated
  - dependencies
    - @sanity/core-loader bumped from 1.6.15 to 1.6.16

## [1.9.20](https://github.com/sanity-io/visual-editing/compare/react-loader-v1.9.19...react-loader-v1.9.20) (2024-05-27)

### Bug Fixes

- **deps:** update dependency @sanity/client to v6.18.3 ([#1563](https://github.com/sanity-io/visual-editing/issues/1563)) ([609a3b1](https://github.com/sanity-io/visual-editing/commit/609a3b1ad00b0809ba1f926328cee4d082668bf1))

### Dependencies

- The following workspace dependencies were updated
  - dependencies
    - @sanity/core-loader bumped from 1.6.14 to 1.6.15

## [1.9.19](https://github.com/sanity-io/visual-editing/compare/react-loader-v1.9.18...react-loader-v1.9.19) (2024-05-15)

### Bug Fixes

- **deps:** update dependency @sanity/client to v6.18.2 ([#1519](https://github.com/sanity-io/visual-editing/issues/1519)) ([78c387e](https://github.com/sanity-io/visual-editing/commit/78c387eba9c29c9a6f6e7d6b392a04a9cd5724ab))

### Dependencies

- The following workspace dependencies were updated
  - dependencies
    - @sanity/core-loader bumped from 1.6.13 to 1.6.14

## [1.9.18](https://github.com/sanity-io/visual-editing/compare/react-loader-v1.9.17...react-loader-v1.9.18) (2024-05-13)

### Dependencies

- The following workspace dependencies were updated
  - dependencies
    - @sanity/core-loader bumped from 1.6.12 to 1.6.13

## [1.9.17](https://github.com/sanity-io/visual-editing/compare/react-loader-v1.9.16...react-loader-v1.9.17) (2024-05-05)

### Bug Fixes

- **deps:** update dependency @sanity/client to v6.17.2 ([#1449](https://github.com/sanity-io/visual-editing/issues/1449)) ([928b45c](https://github.com/sanity-io/visual-editing/commit/928b45c47c66c5e1ddbe8b00783efd399b9fa17a))

### Dependencies

- The following workspace dependencies were updated
  - dependencies
    - @sanity/core-loader bumped from 1.6.11 to 1.6.12

## [1.9.16](https://github.com/sanity-io/visual-editing/compare/react-loader-v1.9.15...react-loader-v1.9.16) (2024-04-29)

### Dependencies

- The following workspace dependencies were updated
  - dependencies
    - @sanity/core-loader bumped from 1.6.10 to 1.6.11

## [1.9.15](https://github.com/sanity-io/visual-editing/compare/react-loader-v1.9.14...react-loader-v1.9.15) (2024-04-26)

### Bug Fixes

- **deps:** Update react monorepo to ^18.3.0 ([#1409](https://github.com/sanity-io/visual-editing/issues/1409)) ([1dedfee](https://github.com/sanity-io/visual-editing/commit/1dedfee39a056308f68e8dc77e9d0295f82a53a7))
- revert react peer dep to ^18.2.0 ([#1414](https://github.com/sanity-io/visual-editing/issues/1414)) ([3578262](https://github.com/sanity-io/visual-editing/commit/3578262da3f94df17b626e31981bef473cd21840))

### Dependencies

- The following workspace dependencies were updated
  - dependencies
    - @sanity/core-loader bumped from 1.6.9 to 1.6.10

## [1.9.14](https://github.com/sanity-io/visual-editing/compare/react-loader-v1.9.13...react-loader-v1.9.14) (2024-04-22)

### Bug Fixes

- **deps:** update dependency @sanity/client to v6.15.20 ([#1385](https://github.com/sanity-io/visual-editing/issues/1385)) ([8ead6bf](https://github.com/sanity-io/visual-editing/commit/8ead6bf64505b194ebe1b084d6f5b6d4f1d7196e))

### Dependencies

- The following workspace dependencies were updated
  - dependencies
    - @sanity/core-loader bumped from 1.6.8 to 1.6.9

## [1.9.13](https://github.com/sanity-io/visual-editing/compare/react-loader-v1.9.12...react-loader-v1.9.13) (2024-04-19)

### Bug Fixes

- **deps:** update dependency @sanity/client to v6.15.19 ([#1374](https://github.com/sanity-io/visual-editing/issues/1374)) ([fde2034](https://github.com/sanity-io/visual-editing/commit/fde203405fe8899fd1bd241523853b732c095b37))

### Dependencies

- The following workspace dependencies were updated
  - dependencies
    - @sanity/core-loader bumped from 1.6.7 to 1.6.8

## [1.9.12](https://github.com/sanity-io/visual-editing/compare/react-loader-v1.9.11...react-loader-v1.9.12) (2024-04-17)

### Bug Fixes

- inline `fast-deep-equal` for better ESM interop ([bacdd48](https://github.com/sanity-io/visual-editing/commit/bacdd48f88d2b583e593ec30ffd3265c35c72157))

## [1.9.11](https://github.com/sanity-io/visual-editing/compare/react-loader-v1.9.10...react-loader-v1.9.11) (2024-04-17)

### Bug Fixes

- **deps:** update dependency @sanity/client to v6.15.17 ([d203cbd](https://github.com/sanity-io/visual-editing/commit/d203cbd6a9aa1b289c41667406540da30ca72be1))
- inline `async-cache-dedupe` to improve ESM interop ([cb53fbd](https://github.com/sanity-io/visual-editing/commit/cb53fbd1348887443a7aa55808d73e8060865371))

### Dependencies

- The following workspace dependencies were updated
  - dependencies
    - @sanity/core-loader bumped from 1.6.6 to 1.6.7

## [1.9.10](https://github.com/sanity-io/visual-editing/compare/react-loader-v1.9.9...react-loader-v1.9.10) (2024-04-16)

### Bug Fixes

- **deps:** update dependency @sanity/client to v6.15.13 ([#1327](https://github.com/sanity-io/visual-editing/issues/1327)) ([a52f2c2](https://github.com/sanity-io/visual-editing/commit/a52f2c2180e1da09a8166e516aaeb206e13e13ae))

### Dependencies

- The following workspace dependencies were updated
  - dependencies
    - @sanity/core-loader bumped from 1.6.5 to 1.6.6

## [1.9.9](https://github.com/sanity-io/visual-editing/compare/react-loader-v1.9.8...react-loader-v1.9.9) (2024-04-05)

### Bug Fixes

- **deps:** update dependency @sanity/client to v6.15.11 ([#1273](https://github.com/sanity-io/visual-editing/issues/1273)) ([d2131b7](https://github.com/sanity-io/visual-editing/commit/d2131b7ec338b9d00a0040c6113b78b828ef4f2f))

### Dependencies

- The following workspace dependencies were updated
  - dependencies
    - @sanity/core-loader bumped from 1.6.4 to 1.6.5

## [1.9.8](https://github.com/sanity-io/visual-editing/compare/react-loader-v1.9.7...react-loader-v1.9.8) (2024-04-05)

### Bug Fixes

- improve support for worker runtimes ([#1268](https://github.com/sanity-io/visual-editing/issues/1268)) ([69b3364](https://github.com/sanity-io/visual-editing/commit/69b33649157c53463254ee6b515ecf5767eacb49))

## [1.9.7](https://github.com/sanity-io/visual-editing/compare/react-loader-v1.9.6...react-loader-v1.9.7) (2024-04-05)

### Bug Fixes

- **deps:** update dependency @sanity/client to v6.15.10 ([#1258](https://github.com/sanity-io/visual-editing/issues/1258)) ([9bf3cdb](https://github.com/sanity-io/visual-editing/commit/9bf3cdbcb7924cdcb96b7de15a159457385e8fec))

### Dependencies

- The following workspace dependencies were updated
  - dependencies
    - @sanity/core-loader bumped from 1.6.3 to 1.6.4

## [1.9.6](https://github.com/sanity-io/visual-editing/compare/react-loader-v1.9.5...react-loader-v1.9.6) (2024-04-02)

### Dependencies

- The following workspace dependencies were updated
  - dependencies
    - @sanity/core-loader bumped from 1.6.2 to 1.6.3

## [1.9.5](https://github.com/sanity-io/visual-editing/compare/react-loader-v1.9.4...react-loader-v1.9.5) (2024-03-20)

### Bug Fixes

- ship TS Node16 compatible typings ([a21794d](https://github.com/sanity-io/visual-editing/commit/a21794dec5001867279a5979403220060b1d16f0))

### Dependencies

- The following workspace dependencies were updated
  - dependencies
    - @sanity/core-loader bumped from 1.6.1 to 1.6.2

## [1.9.4](https://github.com/sanity-io/visual-editing/compare/react-loader-v1.9.3...react-loader-v1.9.4) (2024-03-18)

### Bug Fixes

- CSM key order is now stable, workaround no longer necessary ([ab45ecc](https://github.com/sanity-io/visual-editing/commit/ab45ecc4309b6e00362ed49e8e7d6cd86a712aed))

## [1.9.1](https://github.com/sanity-io/visual-editing/compare/react-loader-v1.9.0...react-loader-v1.9.1) (2024-03-01)

### Bug Fixes

- support calling `setServerClient` more than once ([#1034](https://github.com/sanity-io/visual-editing/issues/1034)) ([14bdd0b](https://github.com/sanity-io/visual-editing/commit/14bdd0ba89222f99b2a73db17a6b7132d3bab3a1))

### Dependencies

- The following workspace dependencies were updated
  - dependencies
    - @sanity/core-loader bumped from 1.5.0 to 1.5.1

## [1.9.0](https://github.com/sanity-io/visual-editing/compare/react-loader-v1.8.8...react-loader-v1.9.0) (2024-02-27)

### Features

- **core-loader:** createDataAttribute ([#961](https://github.com/sanity-io/visual-editing/issues/961)) ([6e12777](https://github.com/sanity-io/visual-editing/commit/6e12777df69580e28ef74a17abf8def534ed4311))

### Dependencies

- The following workspace dependencies were updated
  - dependencies
    - @sanity/core-loader bumped from 1.4.6 to 1.5.0

## [1.8.8](https://github.com/sanity-io/visual-editing/compare/react-loader-v1.8.7...react-loader-v1.8.8) (2024-02-26)

### Bug Fixes

- **deps:** update dependency @sanity/client to v6.14.4 ([#1002](https://github.com/sanity-io/visual-editing/issues/1002)) ([1239cb2](https://github.com/sanity-io/visual-editing/commit/1239cb24da0f9132f6093f8ae9eccd275565fc7d))

### Dependencies

- The following workspace dependencies were updated
  - dependencies
    - @sanity/core-loader bumped from 1.4.5 to 1.4.6

## [1.8.5](https://github.com/sanity-io/visual-editing/compare/react-loader-v1.8.4...react-loader-v1.8.5) (2024-02-16)

### Bug Fixes

- **deps:** update dependency @sanity/client to v6.13.3 ([#929](https://github.com/sanity-io/visual-editing/issues/929)) ([f711adc](https://github.com/sanity-io/visual-editing/commit/f711adc089198de325c55bc43a02c062ef9eef0e))

### Dependencies

- The following workspace dependencies were updated
  - dependencies
    - @sanity/core-loader bumped from 1.4.2 to 1.4.3

## [1.8.4](https://github.com/sanity-io/visual-editing/compare/react-loader-v1.8.3...react-loader-v1.8.4) (2024-02-15)

### Bug Fixes

- **deps:** update dependency @sanity/client to v6.13.3 ([#921](https://github.com/sanity-io/visual-editing/issues/921)) ([e150d8d](https://github.com/sanity-io/visual-editing/commit/e150d8d375a0fc12d8b9d4d11f04454a93a6a2c0))

### Dependencies

- The following workspace dependencies were updated
  - dependencies
    - @sanity/core-loader bumped from 1.4.1 to 1.4.2

## [1.8.3](https://github.com/sanity-io/visual-editing/compare/react-loader-v1.8.2...react-loader-v1.8.3) (2024-02-05)

### Bug Fixes

- rename `@sanity/overlays` to `@sanity/visual-editing` ([#834](https://github.com/sanity-io/visual-editing/issues/834)) ([1d28908](https://github.com/sanity-io/visual-editing/commit/1d289084dd2d631230141fbdc5043c709ecebdea))

### Dependencies

- The following workspace dependencies were updated
  - dependencies
    - @sanity/core-loader bumped from 1.4.0 to 1.4.1

## [1.8.1](https://github.com/sanity-io/visual-editing/compare/react-loader-v1.8.0...react-loader-v1.8.1) (2024-01-29)

### Bug Fixes

- **deps:** update dependency @sanity/client to ^6.12.3 ([#787](https://github.com/sanity-io/visual-editing/issues/787)) ([634d8a3](https://github.com/sanity-io/visual-editing/commit/634d8a35f4db4ac04157f5e3d01eff9abfba2f99))

### Dependencies

- The following workspace dependencies were updated
  - dependencies
    - @sanity/core-loader bumped from 1.3.9 to 1.3.10

## [1.8.0](https://github.com/sanity-io/visual-editing/compare/react-loader-v1.7.6...react-loader-v1.8.0) (2024-01-26)

### Features

- add option to use cdn in loadquery ([#762](https://github.com/sanity-io/visual-editing/issues/762)) ([f77b64e](https://github.com/sanity-io/visual-editing/commit/f77b64ec14ea62bf4dd87bf8a5e18363aec0a1ce))

### Bug Fixes

- **deps:** update dependency @sanity/client to ^6.11.2 ([#745](https://github.com/sanity-io/visual-editing/issues/745)) ([7f24dd6](https://github.com/sanity-io/visual-editing/commit/7f24dd64c3e1147c77b8b92a7ca5635f2bde4b39))
- **deps:** update dependency @sanity/client to ^6.11.3 ([#755](https://github.com/sanity-io/visual-editing/issues/755)) ([148ce5a](https://github.com/sanity-io/visual-editing/commit/148ce5acad111fe885a2d21662e0e1d61094916a))
- **deps:** update dependency @sanity/client to ^6.12.1 ([782f51e](https://github.com/sanity-io/visual-editing/commit/782f51ede5b3d1f0cc996dbe8636bbe127518a36))
- **deps:** update dependency @sanity/client to ^6.12.1 ([#774](https://github.com/sanity-io/visual-editing/issues/774)) ([4ba2074](https://github.com/sanity-io/visual-editing/commit/4ba2074d807fb6c69c17b783cba1d7154846782f))
- don't serialize `initial` with `undefined` values ([10c5ff7](https://github.com/sanity-io/visual-editing/commit/10c5ff7946f71e43358b656a5b99aeee3814c6af))

### Dependencies

- The following workspace dependencies were updated
  - dependencies
    - @sanity/core-loader bumped from 1.3.8 to 1.3.9

## [1.7.4](https://github.com/sanity-io/visual-editing/compare/react-loader-v1.7.3...react-loader-v1.7.4) (2024-01-10)

### Bug Fixes

- **deps:** update dependency @sanity/client to ^6.11.1 ([#666](https://github.com/sanity-io/visual-editing/issues/666)) ([487d552](https://github.com/sanity-io/visual-editing/commit/487d552ffdef039ab9807a440df3b1a66b9fa064))

### Dependencies

- The following workspace dependencies were updated
  - dependencies
    - @sanity/core-loader bumped from 1.3.5 to 1.3.6

## [1.7.3](https://github.com/sanity-io/visual-editing/compare/react-loader-v1.7.2...react-loader-v1.7.3) (2024-01-10)

### Bug Fixes

- use client perspective in loadQuery if not passed explicitly ([#661](https://github.com/sanity-io/visual-editing/issues/661)) ([c210633](https://github.com/sanity-io/visual-editing/commit/c21063323ae269f14b3933921d9d2362455e9cf9))

### Dependencies

- The following workspace dependencies were updated
  - dependencies
    - @sanity/core-loader bumped from 1.3.4 to 1.3.5

## [1.7.2](https://github.com/sanity-io/visual-editing/compare/react-loader-v1.7.1...react-loader-v1.7.2) (2024-01-10)

### Bug Fixes

- replace `react-fast-compare` with `fast-deep-equal` to reduce bundle ([574d8ae](https://github.com/sanity-io/visual-editing/commit/574d8ae2d482c831cf808295ce055a123d8dbe68))

## [1.7.1](https://github.com/sanity-io/visual-editing/compare/react-loader-v1.7.0...react-loader-v1.7.1) (2024-01-10)

### Bug Fixes

- **deps:** update dependency @sanity/client to ^6.11.0 ([#649](https://github.com/sanity-io/visual-editing/issues/649)) ([b94f848](https://github.com/sanity-io/visual-editing/commit/b94f8482e2928f77748b75a4b26536b33cf21330))
- workaround issue where CSM randomly reordering paths causes excessive rerenders ([d6341ee](https://github.com/sanity-io/visual-editing/commit/d6341ee01d66a882fd363c6e7325329731c51668))

### Dependencies

- The following workspace dependencies were updated
  - dependencies
    - @sanity/core-loader bumped from 1.3.3 to 1.3.4
  - devDependencies

## [1.7.0](https://github.com/sanity-io/visual-editing/compare/react-loader-v1.6.5...react-loader-v1.7.0) (2024-01-05)

### Features

- **react-loader:** add `stega` and `useCdn` options to `loadQuery` ([#626](https://github.com/sanity-io/visual-editing/issues/626)) ([ae9618e](https://github.com/sanity-io/visual-editing/commit/ae9618e43d597b582b391805ba4df489e91ecab4))

## [1.6.2](https://github.com/sanity-io/visual-editing/compare/react-loader-v1.6.1...react-loader-v1.6.2) (2023-12-13)

### Bug Fixes

- **perf:** move isEqual check to `@sanity/react-loader` ([00330a7](https://github.com/sanity-io/visual-editing/commit/00330a7e91a7f40495e3355010740c7bdebe088d))

## [1.6.1](https://github.com/sanity-io/visual-editing/compare/react-loader-v1.6.0...react-loader-v1.6.1) (2023-12-13)

### Bug Fixes

- **useQuery:** export correct typing for `encodeDataAttribute` ([eab977b](https://github.com/sanity-io/visual-editing/commit/eab977b2b807df8599d9a47f9675bb26b78550c3))

## [1.6.0](https://github.com/sanity-io/visual-editing/compare/react-loader-v1.5.0...react-loader-v1.6.0) (2023-12-12)

### Features

- add `.scope` method to `encodeDataAttribute` function ([#557](https://github.com/sanity-io/visual-editing/issues/557)) ([61e03da](https://github.com/sanity-io/visual-editing/commit/61e03dad26e61321bb3ac92636109237c80a6289))

### Dependencies

- The following workspace dependencies were updated
  - dependencies
    - @sanity/core-loader bumped from 1.2.0 to 1.3.0

## [1.5.0](https://github.com/sanity-io/visual-editing/compare/react-loader-v1.4.0...react-loader-v1.5.0) (2023-12-12)

### Features

- **channels:** simplify implementation and API ([#542](https://github.com/sanity-io/visual-editing/issues/542)) ([4854e7f](https://github.com/sanity-io/visual-editing/commit/4854e7f22dabe1aafad340342d1dbc209a94e9e0))

### Bug Fixes

- deprecate `allowStudioOrigin`, as it's no longer needed ([7ad52a0](https://github.com/sanity-io/visual-editing/commit/7ad52a03dfc05e3b3b7323468be4ebb1ae78c78a))
- **deps:** update dependency @sanity/client to ^6.10.0 ([#551](https://github.com/sanity-io/visual-editing/issues/551)) ([5dc24c9](https://github.com/sanity-io/visual-editing/commit/5dc24c98bb84d7bc6dea5e77ac88dc4ca2cc9c6b))
- **loadQuery:** add `cache` and `next` typings ([#554](https://github.com/sanity-io/visual-editing/issues/554)) ([70ff1b0](https://github.com/sanity-io/visual-editing/commit/70ff1b006ebe3996e1a809ebc8b77d1dbdbf65b0))

### Dependencies

- The following workspace dependencies were updated
  - dependencies
    - @sanity/core-loader bumped from 1.1.4 to 1.2.0
  - devDependencies

## [1.4.0](https://github.com/sanity-io/visual-editing/compare/react-loader-v1.3.1...react-loader-v1.4.0) (2023-12-08)

### Features

- add `encodeDataAttribute` to `useQuery` ([#506](https://github.com/sanity-io/visual-editing/issues/506)) ([3d85cb3](https://github.com/sanity-io/visual-editing/commit/3d85cb3ab518e90d181fd35aa2c584cff070fda1))

### Dependencies

- The following workspace dependencies were updated
  - dependencies
    - @sanity/core-loader bumped from 1.1.3 to 1.1.4

## [1.3.1](https://github.com/sanity-io/visual-editing/compare/react-loader-v1.3.0...react-loader-v1.3.1) (2023-12-07)

### Bug Fixes

- **deps:** update dependency @sanity/client to ^6.9.3 ([#517](https://github.com/sanity-io/visual-editing/issues/517)) ([39528c8](https://github.com/sanity-io/visual-editing/commit/39528c8dc3f4898ad596c686513d9c13df9368e1))

### Dependencies

- The following workspace dependencies were updated
  - dependencies
    - @sanity/core-loader bumped from 1.1.2 to 1.1.3

## [1.3.0](https://github.com/sanity-io/visual-editing/compare/react-loader-v1.2.1...react-loader-v1.3.0) (2023-12-06)

### Features

- add top-level `setServerClient`, `loadQuery`, `useQuery` & `useLiveMode` exports ([79fd84e](https://github.com/sanity-io/visual-editing/commit/79fd84e6908d8b6ae1515896c789d85faa0b5d34))
- add top-level shortcuts for server-only data fetching ([#505](https://github.com/sanity-io/visual-editing/issues/505)) ([0345040](https://github.com/sanity-io/visual-editing/commit/034504066b71dcfa5344846b05591cdda7518047))

### Bug Fixes

- add RSC support to main export ([#504](https://github.com/sanity-io/visual-editing/issues/504)) ([f9fd0e7](https://github.com/sanity-io/visual-editing/commit/f9fd0e7a1a10e05ca8b2bdb152e376818ad2fddf))
- **RSC:** also support server components on the main route ([73d5296](https://github.com/sanity-io/visual-editing/commit/73d5296962c7a7ddb8ed145ef5b414f65dd2d40f))

### Dependencies

- The following workspace dependencies were updated
  - dependencies
    - @sanity/core-loader bumped from 1.1.1 to 1.1.2

## [1.2.0](https://github.com/sanity-io/visual-editing/compare/react-loader-v1.1.3...react-loader-v1.2.0) (2023-12-05)

### Features

- add new `same-origin` option ([#471](https://github.com/sanity-io/visual-editing/issues/471)) ([09621ad](https://github.com/sanity-io/visual-editing/commit/09621ad85897d4c600cbf7a011f8ddcfed75841e))

### Bug Fixes

- **types:** add missing exports ([fd52637](https://github.com/sanity-io/visual-editing/commit/fd52637f1ca932965260a00132f31148533ce913))

### Dependencies

- The following workspace dependencies were updated
  - dependencies
    - @sanity/core-loader bumped from 1.0.3 to 1.1.0

## [1.1.3](https://github.com/sanity-io/visual-editing/compare/react-loader-v1.1.2...react-loader-v1.1.3) (2023-11-30)

### Bug Fixes

- **useQuery:** snapshot state is now updated when initial changes ([#444](https://github.com/sanity-io/visual-editing/issues/444)) ([a0e2d38](https://github.com/sanity-io/visual-editing/commit/a0e2d3875dc9677b61fdaa4ab0c8ec85c244e3f1))

## [1.1.2](https://github.com/sanity-io/visual-editing/compare/react-loader-v1.1.1...react-loader-v1.1.2) (2023-11-29)

### Bug Fixes

- **deps:** update dependency @sanity/client to ^6.9.0 ([#434](https://github.com/sanity-io/visual-editing/issues/434)) ([c7c8ec5](https://github.com/sanity-io/visual-editing/commit/c7c8ec59e6503060eb60800bac4a494e39c1595c))
- **deps:** update dependency @sanity/client to ^6.9.1 ([#437](https://github.com/sanity-io/visual-editing/issues/437)) ([6974b0d](https://github.com/sanity-io/visual-editing/commit/6974b0d6fabd9911af40f6a1de645473b47df19d))

### Dependencies

- The following workspace dependencies were updated
  - dependencies
    - @sanity/core-loader bumped to 1.0.3

## [1.1.1](https://github.com/sanity-io/visual-editing/compare/react-loader-v1.1.0...react-loader-v1.1.1) (2023-11-27)

### Bug Fixes

- set `tag` in `fetch` and `listen` methods ([4867aee](https://github.com/sanity-io/visual-editing/commit/4867aee5bd0f2b33445852ee7fcb17bd29804564))

### Dependencies

- The following workspace dependencies were updated
  - dependencies
    - @sanity/core-loader bumped to 1.0.2

## [1.1.0](https://github.com/sanity-io/visual-editing/compare/react-loader-v1.0.2...react-loader-v1.1.0) (2023-11-20)

### Features

- **typings:** only set `data` as optionally `undefined` if `initial.data` isn't provided ([fb24f66](https://github.com/sanity-io/visual-editing/commit/fb24f665fcf8cd8620e405aeb1388895c9ba4ae3))

## [1.0.2](https://github.com/sanity-io/visual-editing/compare/react-loader-v1.0.1...react-loader-v1.0.2) (2023-11-16)

### Bug Fixes

- **docs:** remove experimental badges ([874d884](https://github.com/sanity-io/visual-editing/commit/874d884f390d50b70256a6ac6098cb5f81247c53))

## [1.0.1](https://github.com/sanity-io/visual-editing/compare/react-loader-v1.0.0...react-loader-v1.0.1) (2023-11-16)

### Bug Fixes

- **deps:** update dependency @sanity/client to ^6.8.6 ([#374](https://github.com/sanity-io/visual-editing/issues/374)) ([f62967a](https://github.com/sanity-io/visual-editing/commit/f62967a2068844b358357c7c2254cd1d9228ba6d))

### Dependencies

- The following workspace dependencies were updated
  - dependencies
    - @sanity/core-loader bumped to 1.0.1

## [1.0.0](https://github.com/sanity-io/visual-editing/compare/react-loader-v0.11.0-pink-lizard...react-loader-v1.0.0) (2023-11-15)

### Features

- production ready release ([#246](https://github.com/sanity-io/visual-editing/issues/246)) ([993c3cc](https://github.com/sanity-io/visual-editing/commit/993c3cc621921971087053950a1dc88fd9e34762))

### Dependencies

- The following workspace dependencies were updated
  - dependencies
    - @sanity/core-loader bumped to 1.0.0

## [0.11.0-pink-lizard](https://github.com/sanity-io/visual-editing/compare/react-loader-v0.10.0-pink-lizard...react-loader-v0.11.0-pink-lizard) (2023-11-15)

### ⚠ BREAKING CHANGES

- rename `query` to `loadQuery`

### Bug Fixes

- **docs:** add docs for `encodeDataAttribute` ([0686612](https://github.com/sanity-io/visual-editing/commit/06866126cf019780cce676408a69ac346186c0ec))
- rename `query` to `loadQuery` ([228dfc3](https://github.com/sanity-io/visual-editing/commit/228dfc3d2c5838d2124302e514ca9530ee92fbb8))

## [0.10.0-pink-lizard](https://github.com/sanity-io/visual-editing/compare/react-loader-v0.9.2-pink-lizard...react-loader-v0.10.0-pink-lizard) (2023-11-13)

### Features

- add `encodeDataAttribute` API ([d9179f3](https://github.com/sanity-io/visual-editing/commit/d9179f30ab0defb1539d589a24c230683cce9c4e))

### Bug Fixes

- **deps:** Update dependency @sanity/client to ^6.8.2 ([#356](https://github.com/sanity-io/visual-editing/issues/356)) ([b80dfa5](https://github.com/sanity-io/visual-editing/commit/b80dfa519c9790efdfdc0590ad7eb3f56998ea01))
- **deps:** Update dependency @sanity/client to ^6.8.4 ([5dbbe06](https://github.com/sanity-io/visual-editing/commit/5dbbe062ac1dd71a251e70d15caa1c5d53a505f6))
- **deps:** Update dependency @sanity/client to ^6.8.5 ([#361](https://github.com/sanity-io/visual-editing/issues/361)) ([e8e61c1](https://github.com/sanity-io/visual-editing/commit/e8e61c1a377b2737db60a1c3e42160794b26ad9b))

### Dependencies

- The following workspace dependencies were updated
  - dependencies
    - @sanity/core-loader bumped to 0.9.0-pink-lizard

## [0.9.2-pink-lizard](https://github.com/sanity-io/visual-editing/compare/react-loader-v0.9.1-pink-lizard...react-loader-v0.9.2-pink-lizard) (2023-11-13)

### Bug Fixes

- **deps:** Update dependency @sanity/client to ^6.8.1 ([#351](https://github.com/sanity-io/visual-editing/issues/351)) ([6efe86f](https://github.com/sanity-io/visual-editing/commit/6efe86f7589ae8e0b2e64e1c5b6c439b5ec5292d))

### Dependencies

- The following workspace dependencies were updated
  - dependencies
    - @sanity/core-loader bumped to 0.8.1-pink-lizard

## [0.9.1-pink-lizard](https://github.com/sanity-io/visual-editing/compare/react-loader-v0.9.0-pink-lizard...react-loader-v0.9.1-pink-lizard) (2023-11-11)

### Bug Fixes

- export `rsc` correctly ([49f364f](https://github.com/sanity-io/visual-editing/commit/49f364f5531828128e080ffa50a5c42f89ff81de))

## [0.9.0-pink-lizard](https://github.com/sanity-io/visual-editing/compare/react-loader-v0.8.2-pink-lizard...react-loader-v0.9.0-pink-lizard) (2023-11-11)

### ⚠ BREAKING CHANGES

- replace `setServerDraftMode ` with `perspective` on `query`

### Features

- add `/rsc` export for app router and React Server Components ([309756f](https://github.com/sanity-io/visual-editing/commit/309756f21e9098badc879affbec0e68a836fb9d3))
- add `setServerDraftMode` API ([9c5dd76](https://github.com/sanity-io/visual-editing/commit/9c5dd7606cd099566052d678ea47d8b7354189e9))
- replace `setServerDraftMode ` with `perspective` on `query` ([017d02f](https://github.com/sanity-io/visual-editing/commit/017d02f194fc0fdbd3693e3feec9ea747d3ab81c))

### Bug Fixes

- add types for `cache` and `next` ([399feca](https://github.com/sanity-io/visual-editing/commit/399feca646ccfa50471d5f5a526fe33e72b98674))
- disable cache by default ([0fa8e59](https://github.com/sanity-io/visual-editing/commit/0fa8e592bd043b3bad70a8c275cf489dab62b3d7))
- set `useCdn` based on cache settings ([8d22260](https://github.com/sanity-io/visual-editing/commit/8d22260db4b21a2790921a541407418f9a1059e4))

### Dependencies

- The following workspace dependencies were updated
  - dependencies
    - @sanity/core-loader bumped to 0.8.0-pink-lizard

## [0.8.2-pink-lizard](https://github.com/sanity-io/visual-editing/compare/react-loader-v0.8.1-pink-lizard...react-loader-v0.8.2-pink-lizard) (2023-11-10)

### Bug Fixes

- **deps:** update dependency `@sanity/client` to ^6.8.0 ([4e11e0c](https://github.com/sanity-io/visual-editing/commit/4e11e0c1efd01e889c269d6a270b7c761b776fc0))

### Dependencies

- The following workspace dependencies were updated
  - dependencies
    - @sanity/core-loader bumped to 0.7.5-pink-lizard

## [0.8.0-pink-lizard](https://github.com/sanity-io/visual-editing/compare/react-loader-v0.7.2-pink-lizard...react-loader-v0.8.0-pink-lizard) (2023-11-09)

### ⚠ BREAKING CHANGES

- remove `startTransition` option

### Bug Fixes

- remove `startTransition` option ([25268ed](https://github.com/sanity-io/visual-editing/commit/25268ed021a3743853ba673afe8ada91a562e21f))
- set initial `loading` to `false` when hydrated ([415c2f5](https://github.com/sanity-io/visual-editing/commit/415c2f582a4873c33371bd52a7848352c1bcb189))
- set initial hydrated state consistently ([4d9676c](https://github.com/sanity-io/visual-editing/commit/4d9676c95a7f32d4166828bbd643eb35570f97fe))

### Dependencies

- The following workspace dependencies were updated
  - dependencies
    - @sanity/core-loader bumped to 0.7.3-pink-lizard

## [0.7.2-pink-lizard](https://github.com/sanity-io/visual-editing/compare/react-loader-v0.7.1-pink-lizard...react-loader-v0.7.2-pink-lizard) (2023-11-08)

### Bug Fixes

- **deps:** update dependency @sanity/client to v6.8.0-pink-lizard.12 ([#301](https://github.com/sanity-io/visual-editing/issues/301)) ([c939d32](https://github.com/sanity-io/visual-editing/commit/c939d323065a0f9c287174befbb84b0d1dfeb2e6))

### Dependencies

- The following workspace dependencies were updated
  - dependencies
    - @sanity/core-loader bumped to 0.7.2-pink-lizard

## [0.7.1-pink-lizard](https://github.com/sanity-io/visual-editing/compare/react-loader-v0.7.0-pink-lizard...react-loader-v0.7.1-pink-lizard) (2023-11-08)

### Bug Fixes

- **deps:** update dependency @sanity/client to v6.8.0-pink-lizard.12 ([#298](https://github.com/sanity-io/visual-editing/issues/298)) ([4bfbfff](https://github.com/sanity-io/visual-editing/commit/4bfbfffb8fab9e3440fb525babd2df0120fc4900))
- **README:** document SSR mode ([718f84a](https://github.com/sanity-io/visual-editing/commit/718f84a68fc5938363c865d0efee1649a7e53069))

### Dependencies

- The following workspace dependencies were updated
  - dependencies
    - @sanity/core-loader bumped to 0.7.1-pink-lizard

## [0.7.0-pink-lizard](https://github.com/sanity-io/visual-editing/compare/react-loader-v0.6.0-pink-lizard...react-loader-v0.7.0-pink-lizard) (2023-11-08)

### ⚠ BREAKING CHANGES

- `initialData` and `initialSourceMap` are now grouped by `initial`

### Bug Fixes

- `initialData` and `initialSourceMap` are now grouped by `initial` ([30f8cfd](https://github.com/sanity-io/visual-editing/commit/30f8cfdf284c940e5589820e1c72b5c50da17cbd))
- **deps:** update dependency @sanity/client to v6.8.0-pink-lizard.9 ([#295](https://github.com/sanity-io/visual-editing/issues/295)) ([6335f36](https://github.com/sanity-io/visual-editing/commit/6335f36c0c5324499ccbd42256e3a5d317e3a709))

### Dependencies

- The following workspace dependencies were updated
  - dependencies
    - @sanity/core-loader bumped to 0.7.0-pink-lizard

## [0.6.0-pink-lizard](https://github.com/sanity-io/visual-editing/compare/react-loader-v0.5.3-pink-lizard...react-loader-v0.6.0-pink-lizard) (2023-11-08)

### Features

- support SSR-only mode ([96d82f2](https://github.com/sanity-io/visual-editing/commit/96d82f2873d358353102181a10913d34949d645f))

### Bug Fixes

- **deps:** update dependency @sanity/client to v6.8.0-pink-lizard.8 ([#291](https://github.com/sanity-io/visual-editing/issues/291)) ([9623639](https://github.com/sanity-io/visual-editing/commit/9623639ac7c333ee7b13c253a61a7f9d4f9f599a))

### Dependencies

- The following workspace dependencies were updated
  - dependencies
    - @sanity/core-loader bumped to 0.6.0-pink-lizard

## [0.5.3-pink-lizard](https://github.com/sanity-io/visual-editing/compare/react-loader-v0.5.2-pink-lizard...react-loader-v0.5.3-pink-lizard) (2023-11-08)

### Bug Fixes

- **deps:** update dependency @sanity/client to v6.8.0-pink-lizard.7 ([#288](https://github.com/sanity-io/visual-editing/issues/288)) ([7d63682](https://github.com/sanity-io/visual-editing/commit/7d63682b533495e75cdcef446e818e10b742329b))

### Dependencies

- The following workspace dependencies were updated
  - dependencies
    - @sanity/core-loader bumped to 0.5.3-pink-lizard

## [0.5.2-pink-lizard](https://github.com/sanity-io/visual-editing/compare/react-loader-v0.5.1-pink-lizard...react-loader-v0.5.2-pink-lizard) (2023-11-08)

### Bug Fixes

- **deps:** update dependency `@sanity/client` to v6.8.0-pink-lizard.5 ([c88e4ec](https://github.com/sanity-io/visual-editing/commit/c88e4ec3a12c4dd3d5bac5c3e9c39a52fc698603))

### Dependencies

- The following workspace dependencies were updated
  - dependencies
    - @sanity/core-loader bumped to 0.5.2-pink-lizard

## [0.5.0-pink-lizard](https://github.com/sanity-io/visual-editing/compare/react-loader-v0.4.3-pink-lizard...react-loader-v0.5.0-pink-lizard) (2023-11-08)

### ⚠ BREAKING CHANGES

- lazy load live mode ([#281](https://github.com/sanity-io/visual-editing/issues/281))

### Bug Fixes

- lazy load live mode ([#281](https://github.com/sanity-io/visual-editing/issues/281)) ([e52991c](https://github.com/sanity-io/visual-editing/commit/e52991cc974df76647c4ede51de16527c14e6c10))

## [0.4.3-pink-lizard](https://github.com/sanity-io/visual-editing/compare/react-loader-v0.4.2-pink-lizard...react-loader-v0.4.3-pink-lizard) (2023-11-07)

### Bug Fixes

- **deps:** update dependency @sanity/client to v6.8.0-pink-lizard.4 ([#278](https://github.com/sanity-io/visual-editing/issues/278)) ([f9a64c4](https://github.com/sanity-io/visual-editing/commit/f9a64c4f245da1f7beb3052fb205f422ec94221e))

## [0.4.2-pink-lizard](https://github.com/sanity-io/visual-editing/compare/react-loader-v0.4.1-pink-lizard...react-loader-v0.4.2-pink-lizard) (2023-11-07)

### Bug Fixes

- **deps:** update dependency @sanity/client to v6.8.0-pink-lizard.3 ([#267](https://github.com/sanity-io/visual-editing/issues/267)) ([432f47b](https://github.com/sanity-io/visual-editing/commit/432f47bdd742cc863bbeb257325690b0f2063022))
- use new `ContentSourceMapParsedPathKeyedSegment` format ([20b3186](https://github.com/sanity-io/visual-editing/commit/20b31864815aeacb4c40e6cea5311d32805c6c2e))

## [0.4.1-pink-lizard](https://github.com/sanity-io/visual-editing/compare/react-loader-v0.4.0-pink-lizard...react-loader-v0.4.1-pink-lizard) (2023-11-05)

### Bug Fixes

- **deps:** update dependency @sanity/client to v6.8.0-pink-lizard.0 ([#264](https://github.com/sanity-io/visual-editing/issues/264)) ([010b87a](https://github.com/sanity-io/visual-editing/commit/010b87a5afbc3619a3406db405299522456854a2))

## [0.4.0-pink-lizard](https://github.com/sanity-io/visual-editing/compare/react-loader-v0.3.5-pink-lizard...react-loader-v0.4.0-pink-lizard) (2023-11-04)

### Features

- use the new `@sanity/client/stega` features ([#252](https://github.com/sanity-io/visual-editing/issues/252)) ([fa08bb2](https://github.com/sanity-io/visual-editing/commit/fa08bb24e6413bfa49adb79df256217e06ed0844))

### Bug Fixes

- handle stega nodes in a way that supports focus ([#254](https://github.com/sanity-io/visual-editing/issues/254)) ([dce801f](https://github.com/sanity-io/visual-editing/commit/dce801f3b76e6e2bb0597345b5deacc2038e6fec))

## [0.3.5-pink-lizard](https://github.com/sanity-io/visual-editing/compare/react-loader-v0.3.4-pink-lizard...react-loader-v0.3.5-pink-lizard) (2023-11-03)

### Bug Fixes

- include `sourceMap` on `query()` result ([9f90f04](https://github.com/sanity-io/visual-editing/commit/9f90f048dff17baa1925b63052ef0bce5a462bdd))

## [0.3.4-pink-lizard](https://github.com/sanity-io/visual-editing/compare/react-loader-v0.3.3-pink-lizard...react-loader-v0.3.4-pink-lizard) (2023-11-02)

### Bug Fixes

- export `encodeSanityNodeData` ([4d78837](https://github.com/sanity-io/visual-editing/commit/4d78837a5d29466ba714eecf50e4b88f1a8b7647))

## [0.3.3-pink-lizard](https://github.com/sanity-io/visual-editing/compare/react-loader-v0.3.2-pink-lizard...react-loader-v0.3.3-pink-lizard) (2023-11-02)

### Bug Fixes

- **README:** add badges and links ([0fcf516](https://github.com/sanity-io/visual-editing/commit/0fcf516fb0a920c01cb4a153863d256e39395024))

## [0.3.2-pink-lizard](https://github.com/sanity-io/visual-editing/compare/react-loader-v0.3.1-pink-lizard...react-loader-v0.3.2-pink-lizard) (2023-11-02)

### Bug Fixes

- **deps:** pin dependencies ([#239](https://github.com/sanity-io/visual-editing/issues/239)) ([e1583b9](https://github.com/sanity-io/visual-editing/commit/e1583b99eb45342ffbddb68c1af66b33bc9a25d1))
- remove `@sanity/overlays` as peer dep ([5a2f806](https://github.com/sanity-io/visual-editing/commit/5a2f8063da3e03c3270af41db44a9e6456ac124b))
- set `@sanity/core-loader` as typical dep ([3f2dd24](https://github.com/sanity-io/visual-editing/commit/3f2dd24de2e54007e7987f76c1e361852c6c5aa5))

## [0.3.1-pink-lizard](https://github.com/sanity-io/visual-editing/compare/react-loader-v0.3.0-pink-lizard...react-loader-v0.3.1-pink-lizard) (2023-11-02)

### Bug Fixes

- add README ([3c14ea1](https://github.com/sanity-io/visual-editing/commit/3c14ea1b362d6287f51b6af6d56c896574cd932b))
- always bundle private packages ([6be3f74](https://github.com/sanity-io/visual-editing/commit/6be3f7409216c699667d6ac400b4ce3b3a426679))
- **deps:** update dependency @sanity/client to v6.7.1-pink-lizard.0 ([#224](https://github.com/sanity-io/visual-editing/issues/224)) ([937c5cb](https://github.com/sanity-io/visual-editing/commit/937c5cbe290a260c1f0a0dccbab7c46b4ef50767))
- **deps:** Update sanity monorepo ([#222](https://github.com/sanity-io/visual-editing/issues/222)) ([dec2114](https://github.com/sanity-io/visual-editing/commit/dec2114132de1b98da5a78f92def08a5528528a7))
- load src directly ([94308f0](https://github.com/sanity-io/visual-editing/commit/94308f0ba815d89347c7201eb759cc0ba6e2bbf7))
- prepare release ([f2ce9cb](https://github.com/sanity-io/visual-editing/commit/f2ce9cb4046df2cb7581e66fcad3a5c0631778ae))
- remove `@sanity/csm` references ([c77205b](https://github.com/sanity-io/visual-editing/commit/c77205befbd41a58ba00c2c8f58dc4158a2a2e0d))

## [0.3.0-pink-lizard](https://github.com/sanity-io/visual-editing/compare/react-loader-v0.2.1-pink-lizard...react-loader-v0.3.0-pink-lizard) (2023-10-25)

### Features

- add `query` API for React SSR ([e86ce61](https://github.com/sanity-io/visual-editing/commit/e86ce6151d21ce12a302d62c8346035eb78cdfc3))

### Bug Fixes

- **deps:** upgrade `@sanity/pkg-utils` ([9236c86](https://github.com/sanity-io/visual-editing/commit/9236c86fd37a2e4dff4d5a8142846fc2a96bc538))

## [0.2.1-pink-lizard](https://github.com/sanity-io/visual-editing/compare/react-loader-v0.2.0-pink-lizard...react-loader-v0.2.1-pink-lizard) (2023-10-24)

### Bug Fixes

- set loading to `true` even when initial data is used ([cd4ce21](https://github.com/sanity-io/visual-editing/commit/cd4ce21fbd2f75b9de559e0ad5a6f18f963a525f))
- temp disable minify for debugging ([93265ae](https://github.com/sanity-io/visual-editing/commit/93265ae870ec204a2753665a3e435a573ab5d862))

## [0.2.0-pink-lizard](https://github.com/sanity-io/visual-editing/compare/react-loader-v0.1.8-pink-lizard...react-loader-v0.2.0-pink-lizard) (2023-10-24)

### Features

- enable warp speed editing ([#181](https://github.com/sanity-io/visual-editing/issues/181)) ([6438f25](https://github.com/sanity-io/visual-editing/commit/6438f25d1421268fbf269ae8bc95f624e363be24))

## [0.1.8-pink-lizard](https://github.com/sanity-io/visual-editing/compare/react-loader-v0.1.7-pink-lizard...react-loader-v0.1.8-pink-lizard) (2023-10-23)

### Bug Fixes

- disable minification to ease debugging ([666f8e0](https://github.com/sanity-io/visual-editing/commit/666f8e07565a566291c7a19b7dfe65a12aed49a5))

## [0.1.7-pink-lizard](https://github.com/sanity-io/visual-editing/compare/react-loader-v0.1.6-pink-lizard...react-loader-v0.1.7-pink-lizard) (2023-10-23)

### Bug Fixes

- generate typings from bundled packages ([8201fa7](https://github.com/sanity-io/visual-editing/commit/8201fa7895c8511b44c7a7344d29a183ef2cf87b))

## [0.1.6-pink-lizard](https://github.com/sanity-io/visual-editing/compare/react-loader-v0.1.5-pink-lizard...react-loader-v0.1.6-pink-lizard) (2023-10-23)

### Bug Fixes

- add typings for `options` ([88e27e4](https://github.com/sanity-io/visual-editing/commit/88e27e47edc07cd08a1f1d8740ce035b687d2b1e))
- remove debug console loggers ([84f4b1d](https://github.com/sanity-io/visual-editing/commit/84f4b1d06196161e94aa2333fbf5f9cbef0cc51c))
- resolve keyed array paths correctly ([4a83fe6](https://github.com/sanity-io/visual-editing/commit/4a83fe60845f2d6bbafd3c0f877bede5050368e4))

## [0.1.5-pink-lizard](https://github.com/sanity-io/visual-editing/compare/react-loader-v0.1.4-pink-lizard...react-loader-v0.1.5-pink-lizard) (2023-10-23)

### Bug Fixes

- add support for `initialData` and `initialSourceMap` ([808dc00](https://github.com/sanity-io/visual-editing/commit/808dc00be44b57560fe1abea1d858375296ad5dd))

## [0.1.4-pink-lizard](https://github.com/sanity-io/visual-editing/compare/react-loader-v0.1.3-pink-lizard...react-loader-v0.1.4-pink-lizard) (2023-10-23)

### Bug Fixes

- **pink-lizard:** remove unnecessary suffix ([c7409aa](https://github.com/sanity-io/visual-editing/commit/c7409aa698a5f6e332b05537441efd0df8d33b95))

## [0.1.3-pink-lizard.0](https://github.com/sanity-io/visual-editing/compare/react-loader-v0.1.2-pink-lizard.0...react-loader-v0.1.3-pink-lizard.0) (2023-10-19)

### Bug Fixes

- include dist folder ([3155e9d](https://github.com/sanity-io/visual-editing/commit/3155e9d6b116a07be9193b479f772a91b424426f))

## [0.1.2-pink-lizard.0](https://github.com/sanity-io/visual-editing/compare/react-loader-v0.1.1-pink-lizard.0...react-loader-v0.1.2-pink-lizard.0) (2023-10-19)

### Bug Fixes

- include `CHANGELOG.md` files in private packages ([9967f1c](https://github.com/sanity-io/visual-editing/commit/9967f1c8edca69737842e1807cf8f9e725fbcd07))

## [0.1.1-pink-lizard.0](https://github.com/sanity-io/visual-editing/compare/react-loader-v0.1.0-pink-lizard.0...react-loader-v0.1.1-pink-lizard.0) (2023-10-19)

### Bug Fixes

- **deps:** update dependency @sanity/client to ^6.7.0 ([85d542f](https://github.com/sanity-io/visual-editing/commit/85d542f75888361bebf80ca7c84f6400ae311a63))
- replace `useSyncExternalStore` with `useEffect` ([c680240](https://github.com/sanity-io/visual-editing/commit/c680240a7b927c123a487a05aabd900f0e36b1c3))

## [0.1.0-pink-lizard.0](https://github.com/sanity-io/visual-editing/compare/react-loader-v0.0.1-pink-lizard.0...react-loader-v0.1.0-pink-lizard.0) (2023-10-19)

### Features

- add `useLiveMode` hook ([#118](https://github.com/sanity-io/visual-editing/issues/118)) ([6ccea62](https://github.com/sanity-io/visual-editing/commit/6ccea62438d34c07c48f0c42b815912d3c96c788))
- barebones react-loader ([bffdfc7](https://github.com/sanity-io/visual-editing/commit/bffdfc73288d0f48fe320e0529a14799b5e26b79))
- **react-loader:** add JSX helper ([281949f](https://github.com/sanity-io/visual-editing/commit/281949ffbb417f7f0a6268f811cba5bc1c10fce4))
- time for `@sanity/nuxt-loader` ([d489596](https://github.com/sanity-io/visual-editing/commit/d489596f2b9df4f14da9f0fddeb5a1c01c346457))

### Bug Fixes

- add `@sanity/client` to peer deps ([acf0bd0](https://github.com/sanity-io/visual-editing/commit/acf0bd09eced687de5ffbc4afa79dee576e1cc72))
- correctly handle channel target origins ([#117](https://github.com/sanity-io/visual-editing/issues/117)) ([67a66fb](https://github.com/sanity-io/visual-editing/commit/67a66fb7cd7047745fd7736e756f2e4c86d8cf7c))
- initial `@sanity/react-loader` ([726d818](https://github.com/sanity-io/visual-editing/commit/726d818afc5fdd83ac9fd16b5d8603790940571a))
- setup loaders channel ([20971aa](https://github.com/sanity-io/visual-editing/commit/20971aaa38fab192e95a99dd4cbb67ba5d1f86e1))
