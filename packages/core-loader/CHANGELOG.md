# Changelog

## 2.3.2

### Patch Changes

- [#3914](https://github.com/sanity-io/visual-editing/pull/3914) [`63ca036`](https://github.com/sanity-io/visual-editing/commit/63ca036268c00fd890c954edb74d16f984abcdeb) Thanks [@stipsan](https://github.com/stipsan)! - Update `@sanity/client` to `^8.18.0`.

- [#3685](https://github.com/sanity-io/visual-editing/pull/3685) [`73eb532`](https://github.com/sanity-io/visual-editing/commit/73eb5323aa4c8c69d1387032407b1ee7a0b662e0) Thanks [@Shubham-Padkonde](https://github.com/Shubham-Padkonde)! - Resolve keyed array paths against the query result before encoding edit attributes, including nested keyed arrays. Return no attribute when a requested key is absent.

## 2.3.1

### Patch Changes

- [#3890](https://github.com/sanity-io/visual-editing/pull/3890) [`ebc5c53`](https://github.com/sanity-io/visual-editing/commit/ebc5c5356d4bf2db08d8b221aec27219a7069187) Thanks [@stipsan](https://github.com/stipsan)! - Update `@sanity/comlink` to `4.1.2` and `@sanity/presentation-comlink` to `2.2.6`.

## 2.3.0

### Minor Changes

- [#3756](https://github.com/sanity-io/visual-editing/pull/3756) [`d3ec726`](https://github.com/sanity-io/visual-editing/commit/d3ec7262719af2509f882a9e68a396ea4ecdf4a1) Thanks [@stipsan](https://github.com/stipsan)! - feat: infer types from branded `.groq` queries in `createFetcherStore`

  Your queries can now bring their own types. Pass `createFetcherStore` a query branded with `__groqResult` and `__groqParams`, like the default export of a `.groq` file imported through [`@sanity-labs/groq-content-mapper`](https://github.com/sanity-labs/groq-content-mapper), and the store's `data` is typed and its params are checked, with no generic and no `SanityQueries` entry.

  Before, you named the type yourself:

  ```ts
  const $posts = createFetcherStore<PostsQueryResult>(postsQuery, {type: 'post'})
  ```

  After, the query knows:

  ```ts
  import postsQuery from './posts.groq' with {type: 'text'}

  const $posts = createFetcherStore(postsQuery, {type: 'post'})
  //    ^? MapStore<QueryStoreState<PostsQueryResult, unknown>>, and a typo in `type` won't compile
  ```

  The new `BrandedQueryResult` and `BrandedQueryParams` types build on `ClientReturn` and `ClientParams` from `@sanity/client@^8.11.0`, which is now the minimum. Reading the brand is experimental, as it is in `@sanity/client`. Plain strings, `defineQuery`, `SanityQueries` registrations and explicit generics type exactly as before, and an explicit generic still wins over the brand.

### Patch Changes

- [#3718](https://github.com/sanity-io/visual-editing/pull/3718) [`c376033`](https://github.com/sanity-io/visual-editing/commit/c3760338c8a6bf3dba2329c33ef44e728110faac) Thanks [@squiggler-app](https://github.com/apps/squiggler-app)! - fix(deps): update dependency nanostores to v1.5.5

- [#3729](https://github.com/sanity-io/visual-editing/pull/3729) [`6962d15`](https://github.com/sanity-io/visual-editing/commit/6962d155a2a0aaffadf48dca0621f979937c9163) Thanks [@squiggler-app](https://github.com/apps/squiggler-app)! - fix(deps): update dependency async-cache-dedupe to v3
- Updated dependencies [[`e328098`](https://github.com/sanity-io/visual-editing/commit/e3280986b5fd16df14663caba4a8227971b0039f)]:
  - @sanity/visual-editing-csm@3.0.19

## 2.2.3

### Patch Changes

- [#3619](https://github.com/sanity-io/visual-editing/pull/3619) [`13166c3`](https://github.com/sanity-io/visual-editing/commit/13166c3fec324525bb2e3d3ff699c93abc7562c7) Thanks [@squiggler-app](https://github.com/apps/squiggler-app)! - fix(deps): update dependency @sanity/client to v8

- [#3666](https://github.com/sanity-io/visual-editing/pull/3666) [`e9dd8e3`](https://github.com/sanity-io/visual-editing/commit/e9dd8e3b7cf276b23cb43eb638b2c3eb54c677d0) Thanks [@squiggler-app](https://github.com/apps/squiggler-app)! - fix(deps): update dependency @sanity/client to ^8.5.0

## 2.2.2

### Patch Changes

- Updated dependencies [[`3b8e806`](https://github.com/sanity-io/visual-editing/commit/3b8e806f7bf53afbba2c55f603292f001ea985ff)]:
  - @sanity/visual-editing-csm@3.0.18

## 2.2.1

### Patch Changes

- Updated dependencies [[`ae2c174`](https://github.com/sanity-io/visual-editing/commit/ae2c1749f04a69a98b1c5cc72537da82671389ea)]:
  - @sanity/visual-editing-csm@3.0.17
  - @sanity/visual-editing-types@2.1.1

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

- [#3620](https://github.com/sanity-io/visual-editing/pull/3620) [`8748e20`](https://github.com/sanity-io/visual-editing/commit/8748e20f7a89635f33c0eba4d79d6987a2a6939d) Thanks [@rexxars](https://github.com/rexxars)! - fix: run vitest's typecheck against a tsconfig that actually checks the test files

  `typecheck.tsconfig` pointed at `tsconfig.build.json` in both packages. In `core-loader` that config
  sets `noCheck`, and in `svelte-loader` it only includes `src`, so type assertions in `test` were
  outside the program. Either way every assertion silently passed. Type errors in `src` are still
  covered by `pkg build --strict --check`.

- Updated dependencies [[`8748e20`](https://github.com/sanity-io/visual-editing/commit/8748e20f7a89635f33c0eba4d79d6987a2a6939d)]:
  - @sanity/visual-editing-types@2.1.0
  - @sanity/visual-editing-csm@3.0.16

## 2.1.4

### Patch Changes

- [#3560](https://github.com/sanity-io/visual-editing/pull/3560) [`30ddf14`](https://github.com/sanity-io/visual-editing/commit/30ddf1414558d60f2b1178764f1d952dddc9c4c5) Thanks [@squiggler-app](https://github.com/apps/squiggler-app)! - fix(deps): update dependency @sanity/client to ^7.26.2

- [#3572](https://github.com/sanity-io/visual-editing/pull/3572) [`46291d1`](https://github.com/sanity-io/visual-editing/commit/46291d1e713233bf5febfc8d082d1d82c2f329a5) Thanks [@squiggler-app](https://github.com/apps/squiggler-app)! - fix(deps): update dependency @sanity/comlink to ^4.0.3

- [#3573](https://github.com/sanity-io/visual-editing/pull/3573) [`6e88ecc`](https://github.com/sanity-io/visual-editing/commit/6e88ecc8ba5ff771d82a5359087c18c38fa07493) Thanks [@squiggler-app](https://github.com/apps/squiggler-app)! - fix(deps): update dependency @sanity/presentation-comlink to ^2.2.3

- [#3587](https://github.com/sanity-io/visual-editing/pull/3587) [`af1c91e`](https://github.com/sanity-io/visual-editing/commit/af1c91e998a18fc591e2ed1a6331807e26ee7f62) Thanks [@stipsan](https://github.com/stipsan)! - fix(deps): update dependency @sanity/presentation-comlink to ^2.2.3

- Updated dependencies [[`30ddf14`](https://github.com/sanity-io/visual-editing/commit/30ddf1414558d60f2b1178764f1d952dddc9c4c5)]:
  - @sanity/visual-editing-csm@3.0.15

## 2.1.3

### Patch Changes

- [#3567](https://github.com/sanity-io/visual-editing/pull/3567) [`957dcf6`](https://github.com/sanity-io/visual-editing/commit/957dcf6d43eb2179b365273241ce866bf1ab28c7) Thanks [@stipsan](https://github.com/stipsan)! - Build with `@sanity/pkg-utils` v12 (tsdown). Internal build-tooling change; export paths for consumers are unchanged aside from dropping a broken `types` condition on the `./svelte` export that pointed at a non-existent `dist-svelte/index.d.ts`.

- Updated dependencies [[`84c76e8`](https://github.com/sanity-io/visual-editing/commit/84c76e80b9a60343277f71bbfb6131987e8dabf3), [`957dcf6`](https://github.com/sanity-io/visual-editing/commit/957dcf6d43eb2179b365273241ce866bf1ab28c7)]:
  - @sanity/visual-editing-csm@3.0.14

## 2.1.2

### Patch Changes

- [#3548](https://github.com/sanity-io/visual-editing/pull/3548) [`e98a4a2`](https://github.com/sanity-io/visual-editing/commit/e98a4a2d4868b298f3d50eb92cbb848d15ba2225) Thanks [@stipsan](https://github.com/stipsan)! - fix(deps): bump shared dependencies to latest (sanity ^6.6.0, react ^19.2.8, typescript 6.0.3, @sanity/pkg-utils ^11.0.13, styled-components ^6.4.4)

- Updated dependencies [[`e98a4a2`](https://github.com/sanity-io/visual-editing/commit/e98a4a2d4868b298f3d50eb92cbb848d15ba2225)]:
  - @sanity/visual-editing-csm@3.0.13

## 2.1.1

### Patch Changes

- Updated dependencies [[`a38e573`](https://github.com/sanity-io/visual-editing/commit/a38e5739d875db5115077a171e34ddd1ed1622e5)]:
  - @sanity/visual-editing-csm@3.0.12

## 2.1.0

### Minor Changes

- [#3500](https://github.com/sanity-io/visual-editing/pull/3500) [`12a7ed2`](https://github.com/sanity-io/visual-editing/commit/12a7ed2c7f8aefefc1a527ed584bcc73393881c6) Thanks [@pedrobonamin](https://github.com/pedrobonamin)! - Pass editing variants through loaders and visual editing alongside perspective.

## 2.0.14

### Patch Changes

- Updated dependencies []:
  - @sanity/visual-editing-csm@3.0.11

## 2.0.13

### Patch Changes

- [#3477](https://github.com/sanity-io/visual-editing/pull/3477) [`0332f7f`](https://github.com/sanity-io/visual-editing/commit/0332f7faba74f349c7b3ce6ea8270350469307de) Thanks [@renovate](https://github.com/apps/renovate)! - fix(deps): update dependency @sanity/client to ^7.23.0

- [#3485](https://github.com/sanity-io/visual-editing/pull/3485) [`ae57240`](https://github.com/sanity-io/visual-editing/commit/ae57240927e2d2d1a51e4d6bd6a15e0620398fe1) Thanks [@juice49](https://github.com/juice49)! - Increase heartbeat interval

- Updated dependencies [[`659d8bd`](https://github.com/sanity-io/visual-editing/commit/659d8bdc62a93b271a73fe9bd236d6b721e6a03e), [`0332f7f`](https://github.com/sanity-io/visual-editing/commit/0332f7faba74f349c7b3ce6ea8270350469307de)]:
  - @sanity/visual-editing-csm@3.0.10

## 2.0.12

### Patch Changes

- [#3430](https://github.com/sanity-io/visual-editing/pull/3430) [`159968b`](https://github.com/sanity-io/visual-editing/commit/159968bdfbb9c040c8202faaaa26efbc0a1e0b04) Thanks [@renovate](https://github.com/apps/renovate)! - fix(deps): Update dependency @sanity/presentation-comlink to ^2.1.0

- [#3452](https://github.com/sanity-io/visual-editing/pull/3452) [`3554859`](https://github.com/sanity-io/visual-editing/commit/3554859a38fcd5f8966ca80979ef1cbb3b7dc80f) Thanks [@renovate](https://github.com/apps/renovate)! - fix(deps): update dependency @sanity/client to ^7.22.1

- Updated dependencies [[`3554859`](https://github.com/sanity-io/visual-editing/commit/3554859a38fcd5f8966ca80979ef1cbb3b7dc80f)]:
  - @sanity/visual-editing-csm@3.0.9

## 2.0.11

### Patch Changes

- [`5772cca`](https://github.com/sanity-io/visual-editing/commit/5772ccac5b165e6c3aff1b127b0b0419588e5197) Thanks [@stipsan](https://github.com/stipsan)! - Fix regression in generated `.d.ts`

  [An issue in `rolldown-plugin-dts` caused some typings to be missing.](https://github.com/sxzz/rolldown-plugin-dts/issues/227)

## 2.0.10

### Patch Changes

- [#3417](https://github.com/sanity-io/visual-editing/pull/3417) [`4b9f4e0`](https://github.com/sanity-io/visual-editing/commit/4b9f4e02c923d0139b90c82fff79483e71c6ff7b) Thanks [@copilot-swe-agent](https://github.com/apps/copilot-swe-agent)! - Add `publishConfig.exports` to improve package resolution for consumers by stripping the `source` export condition from published builds

## 2.0.9

### Patch Changes

- [`82a9bc1`](https://github.com/sanity-io/visual-editing/commit/82a9bc1e5179ac7c7e4a878cbe0339362dd22e06) Thanks [@stipsan](https://github.com/stipsan)! - Update Sanity dependency ranges.

- Updated dependencies [[`82a9bc1`](https://github.com/sanity-io/visual-editing/commit/82a9bc1e5179ac7c7e4a878cbe0339362dd22e06)]:
  - @sanity/visual-editing-csm@3.0.8

## 2.0.8

### Patch Changes

- [#3386](https://github.com/sanity-io/visual-editing/pull/3386) [`2b09955`](https://github.com/sanity-io/visual-editing/commit/2b09955d5dc783d861f256d6728e1be4ebcf8729) Thanks [@copilot-swe-agent](https://github.com/apps/copilot-swe-agent)! - fix(deps): update @sanity/client to ^7.21.0

- Updated dependencies [[`2b09955`](https://github.com/sanity-io/visual-editing/commit/2b09955d5dc783d861f256d6728e1be4ebcf8729)]:
  - @sanity/visual-editing-csm@3.0.7

## [2.0.7](https://github.com/sanity-io/visual-editing/compare/core-loader-v2.0.6...core-loader-v2.0.7) (2026-03-19)

### Bug Fixes

- **deps:** upgrade `@sanity/client` to v7.18.0 ([f8bbe8e](https://github.com/sanity-io/visual-editing/commit/f8bbe8e70003f8bbf93a33f8355381d488b9f8db))

### Dependencies

- The following workspace dependencies were updated
  - dependencies
    - @sanity/visual-editing-csm bumped to 3.0.6

## [2.0.6](https://github.com/sanity-io/visual-editing/compare/core-loader-v2.0.5...core-loader-v2.0.6) (2026-02-03)

### Bug Fixes

- **deps:** update non-major ([bce7118](https://github.com/sanity-io/visual-editing/commit/bce71184463bc8fc8e5e55d14db660c3eb5fb35f))

### Dependencies

- The following workspace dependencies were updated
  - dependencies
    - @sanity/visual-editing-csm bumped to 3.0.5

## [2.0.5](https://github.com/sanity-io/visual-editing/compare/core-loader-v2.0.4...core-loader-v2.0.5) (2025-12-31)

### Bug Fixes

- replace some `catalog:` prefixes with regular semver ([0f7fe31](https://github.com/sanity-io/visual-editing/commit/0f7fe31b1a889cb6f07f5bc4626df726a7ae7e43))

### Dependencies

- The following workspace dependencies were updated
  - dependencies
    - @sanity/visual-editing-csm bumped to 3.0.4

## [2.0.4](https://github.com/sanity-io/visual-editing/compare/core-loader-v2.0.3...core-loader-v2.0.4) (2025-12-17)

### Bug Fixes

- use `@sanity/tsconfig` and upgrade `@sanity/pkg-utils` ([#3318](https://github.com/sanity-io/visual-editing/issues/3318)) ([e624b3b](https://github.com/sanity-io/visual-editing/commit/e624b3b9000c881b8a5834ea7c2258f3acda943f))

### Dependencies

- The following workspace dependencies were updated
  - dependencies
    - @sanity/visual-editing-csm bumped to 3.0.3

## [2.0.3](https://github.com/sanity-io/visual-editing/compare/core-loader-v2.0.2...core-loader-v2.0.3) (2025-12-17)

### Dependencies

- The following workspace dependencies were updated
  - dependencies
    - @sanity/visual-editing-csm bumped to 3.0.2

## [2.0.2](https://github.com/sanity-io/visual-editing/compare/core-loader-v2.0.1...core-loader-v2.0.2) (2025-12-16)

### Dependencies

- The following workspace dependencies were updated
  - dependencies
    - @sanity/visual-editing-csm bumped to 3.0.1

## [2.0.1](https://github.com/sanity-io/visual-editing/compare/core-loader-v2.0.0...core-loader-v2.0.1) (2025-12-16)

### Bug Fixes

- **deps:** update dependency @sanity/comlink to ^4.0.1 ([f5cc4b8](https://github.com/sanity-io/visual-editing/commit/f5cc4b8214b5e565fd3f9cb37dcbc2f2569bd273))
- **deps:** Update dependency @sanity/presentation-comlink to ^2.0.1 ([3303056](https://github.com/sanity-io/visual-editing/commit/3303056e59d26523a0d0a9ce6bbbeb36297f68be))

### Dependencies

- The following workspace dependencies were updated
  - dependencies
    - @sanity/visual-editing-csm bumped to 3.0.0

## [2.0.0](https://github.com/sanity-io/visual-editing/compare/core-loader-v1.8.21...core-loader-v2.0.0) (2025-10-26)

### ⚠ BREAKING CHANGES

- **deps:** Update dependency @sanity/presentation-comlink to v2 ([#3272](https://github.com/sanity-io/visual-editing/issues/3272))
- **deps:** Update dependency @sanity/comlink to v4 ([#3271](https://github.com/sanity-io/visual-editing/issues/3271))

### Bug Fixes

- **deps:** Update dependency @sanity/comlink to v4 ([#3271](https://github.com/sanity-io/visual-editing/issues/3271)) ([a9f6ba7](https://github.com/sanity-io/visual-editing/commit/a9f6ba713accd0ac901ce6275cf4f3746654d9bb))
- **deps:** Update dependency @sanity/presentation-comlink to v2 ([#3272](https://github.com/sanity-io/visual-editing/issues/3272)) ([ffa0f6a](https://github.com/sanity-io/visual-editing/commit/ffa0f6a104de9f87f9bf58490e15d8f39e921ebf))

## [1.8.21](https://github.com/sanity-io/visual-editing/compare/core-loader-v1.8.20...core-loader-v1.8.21) (2025-10-16)

### Dependencies

- The following workspace dependencies were updated
  - dependencies
    - @sanity/visual-editing-csm bumped to 2.0.26

## [1.8.20](https://github.com/sanity-io/visual-editing/compare/core-loader-v1.8.19...core-loader-v1.8.20) (2025-10-16)

### Bug Fixes

- comlink has moved to a new repo ([8ee9b2d](https://github.com/sanity-io/visual-editing/commit/8ee9b2dda4eefe5635356109eeda05043110cb7c))

## [1.8.19](https://github.com/sanity-io/visual-editing/compare/core-loader-v1.8.18...core-loader-v1.8.19) (2025-10-15)

### Dependencies

- The following workspace dependencies were updated
  - dependencies
    - @sanity/comlink bumped to 3.1.0
    - @sanity/presentation-comlink bumped to 1.0.30
    - @sanity/visual-editing-csm bumped to 2.0.25

## [1.8.18](https://github.com/sanity-io/visual-editing/compare/core-loader-v1.8.17...core-loader-v1.8.18) (2025-09-05)

### Dependencies

- The following workspace dependencies were updated
  - dependencies
    - @sanity/presentation-comlink bumped to 1.0.29
    - @sanity/visual-editing-csm bumped to 2.0.24

## [1.8.17](https://github.com/sanity-io/visual-editing/compare/core-loader-v1.8.16...core-loader-v1.8.17) (2025-08-05)

### Dependencies

- The following workspace dependencies were updated
  - dependencies
    - @sanity/comlink bumped to 3.0.9
    - @sanity/presentation-comlink bumped to 1.0.28

## [1.8.16](https://github.com/sanity-io/visual-editing/compare/core-loader-v1.8.15...core-loader-v1.8.16) (2025-08-01)

### Dependencies

- The following workspace dependencies were updated
  - dependencies
    - @sanity/presentation-comlink bumped to 1.0.27
    - @sanity/visual-editing-csm bumped to 2.0.23

## [1.8.15](https://github.com/sanity-io/visual-editing/compare/core-loader-v1.8.14...core-loader-v1.8.15) (2025-07-24)

### Dependencies

- The following workspace dependencies were updated
  - dependencies
    - @sanity/presentation-comlink bumped to 1.0.26
    - @sanity/visual-editing-csm bumped to 2.0.22

## [1.8.14](https://github.com/sanity-io/visual-editing/compare/core-loader-v1.8.13...core-loader-v1.8.14) (2025-07-21)

### Bug Fixes

- **deps:** update dependency @sanity/pkg-utils to v7 ([#3125](https://github.com/sanity-io/visual-editing/issues/3125)) ([58d123b](https://github.com/sanity-io/visual-editing/commit/58d123bace5c58f634f239bea88e1d975ec5c963))

### Dependencies

- The following workspace dependencies were updated
  - dependencies
    - @sanity/comlink bumped to 3.0.8
    - @sanity/presentation-comlink bumped to 1.0.25
    - @sanity/visual-editing-csm bumped to 2.0.21

## [1.8.13](https://github.com/sanity-io/visual-editing/compare/core-loader-v1.8.12...core-loader-v1.8.13) (2025-07-17)

### Bug Fixes

- **deps:** update dependency @sanity/client to ^7.8.0 ([95f2802](https://github.com/sanity-io/visual-editing/commit/95f2802ab1220a55eebd8816098fe6ae80982370))

### Dependencies

- The following workspace dependencies were updated
  - dependencies
    - @sanity/presentation-comlink bumped to 1.0.24
    - @sanity/visual-editing-csm bumped to 2.0.20

## [1.8.12](https://github.com/sanity-io/visual-editing/compare/core-loader-v1.8.11...core-loader-v1.8.12) (2025-07-11)

### Dependencies

- The following workspace dependencies were updated
  - dependencies
    - @sanity/comlink bumped to 3.0.7
    - @sanity/presentation-comlink bumped to 1.0.23

## [1.8.11](https://github.com/sanity-io/visual-editing/compare/core-loader-v1.8.10...core-loader-v1.8.11) (2025-07-10)

### Bug Fixes

- **deps:** update dependency @sanity/client to v7.6.0 ([#3020](https://github.com/sanity-io/visual-editing/issues/3020)) ([039b859](https://github.com/sanity-io/visual-editing/commit/039b859f2190453e2d7530f2f9c99ba1209e4808))

### Dependencies

- The following workspace dependencies were updated
  - dependencies
    - @sanity/comlink bumped to 3.0.6
    - @sanity/presentation-comlink bumped to 1.0.22
    - @sanity/visual-editing-csm bumped to 2.0.19

## [1.8.10](https://github.com/sanity-io/visual-editing/compare/core-loader-v1.8.9...core-loader-v1.8.10) (2025-05-29)

### Dependencies

- The following workspace dependencies were updated
  - dependencies
    - @sanity/comlink bumped to 3.0.5
    - @sanity/presentation-comlink bumped to 1.0.21
    - @sanity/visual-editing-csm bumped to 2.0.18

## [1.8.9](https://github.com/sanity-io/visual-editing/compare/core-loader-v1.8.8...core-loader-v1.8.9) (2025-05-21)

### Dependencies

- The following workspace dependencies were updated
  - dependencies
    - @sanity/comlink bumped to 3.0.4
    - @sanity/presentation-comlink bumped to 1.0.20

## [1.8.8](https://github.com/sanity-io/visual-editing/compare/core-loader-v1.8.7...core-loader-v1.8.8) (2025-05-07)

### Bug Fixes

- **deps:** update dependency @sanity/client to v7.1.0 ([#2984](https://github.com/sanity-io/visual-editing/issues/2984)) ([a9f8b89](https://github.com/sanity-io/visual-editing/commit/a9f8b898e4d6d6556336e69c3916ec06456db1f9))

### Dependencies

- The following workspace dependencies were updated
  - dependencies
    - @sanity/comlink bumped to 3.0.3
    - @sanity/presentation-comlink bumped to 1.0.19
    - @sanity/visual-editing-csm bumped to 2.0.17

## [1.8.7](https://github.com/sanity-io/visual-editing/compare/core-loader-v1.8.6...core-loader-v1.8.7) (2025-04-30)

### Dependencies

- The following workspace dependencies were updated
  - dependencies
    - @sanity/presentation-comlink bumped to 1.0.18
    - @sanity/visual-editing-csm bumped to 2.0.16

## [1.8.6](https://github.com/sanity-io/visual-editing/compare/core-loader-v1.8.5...core-loader-v1.8.6) (2025-04-30)

### Bug Fixes

- **deps:** update dependency @sanity/client to v7 ([#2964](https://github.com/sanity-io/visual-editing/issues/2964)) ([473f7ed](https://github.com/sanity-io/visual-editing/commit/473f7edc872a6bc926dcbc7ecbb355fb7fa23229))

### Dependencies

- The following workspace dependencies were updated
  - dependencies
    - @sanity/comlink bumped to 3.0.2
    - @sanity/presentation-comlink bumped to 1.0.17
    - @sanity/visual-editing-csm bumped to 2.0.15

## [1.8.5](https://github.com/sanity-io/visual-editing/compare/core-loader-v1.8.4...core-loader-v1.8.5) (2025-04-11)

### Bug Fixes

- **deps:** update dependency @sanity/client to ^6.29.0 ([2a8ff1e](https://github.com/sanity-io/visual-editing/commit/2a8ff1e9369b8a27bb3c122d5f5f9046be43c5a1))

### Dependencies

- The following workspace dependencies were updated
  - dependencies
    - @sanity/presentation-comlink bumped to 1.0.16
    - @sanity/visual-editing-csm bumped to 2.0.14

## [1.8.4](https://github.com/sanity-io/visual-editing/compare/core-loader-v1.8.3...core-loader-v1.8.4) (2025-04-10)

### Bug Fixes

- **deps:** update dependency nanostores to v1 ([#2938](https://github.com/sanity-io/visual-editing/issues/2938)) ([4a1c4b3](https://github.com/sanity-io/visual-editing/commit/4a1c4b31f87aefcbc1265e862a30dbd6dff96248))

## [1.8.3](https://github.com/sanity-io/visual-editing/compare/core-loader-v1.8.2...core-loader-v1.8.3) (2025-04-10)

### Bug Fixes

- **deps:** update dependency nanostores to v0.11.4 ([#2917](https://github.com/sanity-io/visual-editing/issues/2917)) ([bc84d08](https://github.com/sanity-io/visual-editing/commit/bc84d0857cc376081eb53eabdee24b176660aa3e))

### Dependencies

- The following workspace dependencies were updated
  - dependencies
    - @sanity/visual-editing-csm bumped to 2.0.13

## [1.8.2](https://github.com/sanity-io/visual-editing/compare/core-loader-v1.8.1...core-loader-v1.8.2) (2025-04-10)

### Dependencies

- The following workspace dependencies were updated
  - dependencies
    - @sanity/presentation-comlink bumped to 1.0.15
    - @sanity/visual-editing-csm bumped to 2.0.12

## [1.8.1](https://github.com/sanity-io/visual-editing/compare/core-loader-v1.8.0...core-loader-v1.8.1) (2025-04-01)

### Bug Fixes

- **deps:** update dependency @sanity/client to ^6.28.4 ([#2884](https://github.com/sanity-io/visual-editing/issues/2884)) ([be6dca0](https://github.com/sanity-io/visual-editing/commit/be6dca0867a2f47abccb0cec837968362f7130f5))

### Dependencies

- The following workspace dependencies were updated
  - dependencies
    - @sanity/presentation-comlink bumped to 1.0.14
    - @sanity/visual-editing-csm bumped to 2.0.11

## [1.8.0](https://github.com/sanity-io/visual-editing/compare/core-loader-v1.7.42...core-loader-v1.8.0) (2025-03-24)

### Features

- **core-loader:** add onPerspective to live mode ([#2853](https://github.com/sanity-io/visual-editing/issues/2853)) ([1acfd65](https://github.com/sanity-io/visual-editing/commit/1acfd6587143144981bba6d505f102e09ad76f1a))

### Dependencies

- The following workspace dependencies were updated
  - dependencies
    - @sanity/presentation-comlink bumped to 1.0.13
    - @sanity/visual-editing-csm bumped to 2.0.10

## [1.7.42](https://github.com/sanity-io/visual-editing/compare/core-loader-v1.7.41...core-loader-v1.7.42) (2025-03-21)

### Bug Fixes

- **core-loader:** use client perspective for enableLiveMode ([#2852](https://github.com/sanity-io/visual-editing/issues/2852)) ([792418b](https://github.com/sanity-io/visual-editing/commit/792418bfd473622e5cbb048d9784a2e4b4029ff0))

## [1.7.41](https://github.com/sanity-io/visual-editing/compare/core-loader-v1.7.40...core-loader-v1.7.41) (2025-03-17)

### Dependencies

- The following workspace dependencies were updated
  - dependencies
    - @sanity/presentation-comlink bumped to 1.0.12
    - @sanity/visual-editing-csm bumped to 2.0.9

## [1.7.40](https://github.com/sanity-io/visual-editing/compare/core-loader-v1.7.39...core-loader-v1.7.40) (2025-03-14)

### Dependencies

- The following workspace dependencies were updated
  - dependencies
    - @sanity/presentation-comlink bumped to 1.0.11

## [1.7.39](https://github.com/sanity-io/visual-editing/compare/core-loader-v1.7.38...core-loader-v1.7.39) (2025-03-12)

### Bug Fixes

- **deps:** update dependency @sanity/client to ^6.28.2 ([#2779](https://github.com/sanity-io/visual-editing/issues/2779)) ([6336984](https://github.com/sanity-io/visual-editing/commit/63369840603698bace92a6b317b830461f65e3ff))
- **deps:** update dependency @sanity/client to ^6.28.3 ([#2808](https://github.com/sanity-io/visual-editing/issues/2808)) ([a2f657d](https://github.com/sanity-io/visual-editing/commit/a2f657dd8a3b63a229492eb5790932da7cacace5))

### Dependencies

- The following workspace dependencies were updated
  - dependencies
    - @sanity/presentation-comlink bumped to 1.0.10
    - @sanity/visual-editing-csm bumped to 2.0.8

## [1.7.38](https://github.com/sanity-io/visual-editing/compare/core-loader-v1.7.37...core-loader-v1.7.38) (2025-03-03)

### Dependencies

- The following workspace dependencies were updated
  - dependencies
    - @sanity/presentation-comlink bumped to 1.0.9
    - @sanity/visual-editing-csm bumped to 2.0.7

## [1.7.37](https://github.com/sanity-io/visual-editing/compare/core-loader-v1.7.36...core-loader-v1.7.37) (2025-02-24)

### Dependencies

- The following workspace dependencies were updated
  - dependencies
    - @sanity/presentation-comlink bumped to 1.0.8
    - @sanity/visual-editing-csm bumped to 2.0.6

## [1.7.36](https://github.com/sanity-io/visual-editing/compare/core-loader-v1.7.35...core-loader-v1.7.36) (2025-02-17)

### Dependencies

- The following workspace dependencies were updated
  - dependencies
    - @sanity/presentation-comlink bumped to 1.0.7
    - @sanity/visual-editing-csm bumped to 2.0.5

## [1.7.35](https://github.com/sanity-io/visual-editing/compare/core-loader-v1.7.34...core-loader-v1.7.35) (2025-02-12)

### Bug Fixes

- replace `previewDrafts` with `drafts` ([#2676](https://github.com/sanity-io/visual-editing/issues/2676)) ([9db9390](https://github.com/sanity-io/visual-editing/commit/9db9390970d66d5df5c9dc79c82c35d7f2cd0726))

## [1.7.34](https://github.com/sanity-io/visual-editing/compare/core-loader-v1.7.33...core-loader-v1.7.34) (2025-02-10)

### Dependencies

- The following workspace dependencies were updated
  - dependencies
    - @sanity/presentation-comlink bumped to 1.0.6
    - @sanity/visual-editing-csm bumped to 2.0.4

## [1.7.33](https://github.com/sanity-io/visual-editing/compare/core-loader-v1.7.32...core-loader-v1.7.33) (2025-02-07)

### Dependencies

- The following workspace dependencies were updated
  - dependencies
    - @sanity/presentation-comlink bumped to 1.0.5
    - @sanity/visual-editing-csm bumped to 2.0.3

## [1.7.32](https://github.com/sanity-io/visual-editing/compare/core-loader-v1.7.31...core-loader-v1.7.32) (2025-01-30)

### Bug Fixes

- increase heartbeat interval from 1s to 10s ([#2597](https://github.com/sanity-io/visual-editing/issues/2597)) ([0bf7220](https://github.com/sanity-io/visual-editing/commit/0bf722039909ce700ef6de512d83a212f4590ddd))

## [1.7.31](https://github.com/sanity-io/visual-editing/compare/core-loader-v1.7.30...core-loader-v1.7.31) (2025-01-28)

### Bug Fixes

- **deps:** update dependency @sanity/client to ^6.27.2 ([#2578](https://github.com/sanity-io/visual-editing/issues/2578)) ([de598b8](https://github.com/sanity-io/visual-editing/commit/de598b8b05fae82755faee31162ecb005af65b02))

### Dependencies

- The following workspace dependencies were updated
  - dependencies
    - @sanity/presentation-comlink bumped to 1.0.4
    - @sanity/visual-editing-csm bumped to 2.0.2

## [1.7.30](https://github.com/sanity-io/visual-editing/compare/core-loader-v1.7.29...core-loader-v1.7.30) (2025-01-22)

### Bug Fixes

- **deps:** update dependency @sanity/client to ^6.27.0 (main) ([#2548](https://github.com/sanity-io/visual-editing/issues/2548)) ([faeb98f](https://github.com/sanity-io/visual-editing/commit/faeb98f5b0f029409c1d5c4e2e0bd4c2e0512cbb))
- remove isDraft ([#2537](https://github.com/sanity-io/visual-editing/issues/2537)) ([bfc5aca](https://github.com/sanity-io/visual-editing/commit/bfc5aca9000c987785ef715c8a3d149cc99c7455))

### Dependencies

- The following workspace dependencies were updated
  - dependencies
    - @sanity/presentation-comlink bumped to 1.0.3
    - @sanity/visual-editing-csm bumped to 2.0.1

## [1.7.29](https://github.com/sanity-io/visual-editing/compare/core-loader-v1.7.28...core-loader-v1.7.29) (2025-01-22)

### Bug Fixes

- **deps:** update dependency @sanity/client to ^6.26.0 ([#2539](https://github.com/sanity-io/visual-editing/issues/2539)) ([668143a](https://github.com/sanity-io/visual-editing/commit/668143a55ab81e29140c7b3aa04ca5501b4acdb9))

### Dependencies

- The following workspace dependencies were updated
  - dependencies
    - @sanity/presentation-comlink bumped to 1.0.2
    - @sanity/visual-editing-csm bumped to 2.0.0

## [1.7.28](https://github.com/sanity-io/visual-editing/compare/core-loader-v1.7.27...core-loader-v1.7.28) (2025-01-21)

### Dependencies

- The following workspace dependencies were updated
  - dependencies
    - @sanity/presentation-comlink bumped to 1.0.1
    - @sanity/visual-editing-csm bumped to 1.0.1

## [1.7.27](https://github.com/sanity-io/visual-editing/compare/core-loader-v1.7.26...core-loader-v1.7.27) (2025-01-17)

### Bug Fixes

- replace `@repo/visual-editing-helpers` ([#2520](https://github.com/sanity-io/visual-editing/issues/2520)) ([7784f6f](https://github.com/sanity-io/visual-editing/commit/7784f6f54eb455ec1fe4ec50c387a87a875aceae))

### Dependencies

- The following workspace dependencies were updated
  - dependencies
    - @sanity/comlink bumped to 3.0.1
    - @sanity/presentation-comlink bumped to 1.0.0
    - @sanity/visual-editing-csm bumped to 1.0.0

## [1.7.26](https://github.com/sanity-io/visual-editing/compare/core-loader-v1.7.25...core-loader-v1.7.26) (2025-01-14)

## [1.7.25](https://github.com/sanity-io/visual-editing/compare/core-loader-v1.7.24...core-loader-v1.7.25) (2025-01-09)

### Dependencies

- The following workspace dependencies were updated
  - dependencies
    - @sanity/comlink bumped to 3.0.0

## [1.7.24](https://github.com/sanity-io/visual-editing/compare/core-loader-v1.7.23...core-loader-v1.7.24) (2025-01-09)

### Dependencies

- The following workspace dependencies were updated
  - dependencies
    - @sanity/comlink bumped to 2.0.5

## [1.7.23](https://github.com/sanity-io/visual-editing/compare/core-loader-v1.7.22...core-loader-v1.7.23) (2025-01-06)

### Dependencies

- The following workspace dependencies were updated
  - dependencies
    - @sanity/comlink bumped to 2.0.4

## [1.7.22](https://github.com/sanity-io/visual-editing/compare/core-loader-v1.7.21...core-loader-v1.7.22) (2024-12-21)

### Bug Fixes

- improve race condition connectivity handling ([#2342](https://github.com/sanity-io/visual-editing/issues/2342)) ([a98d6cf](https://github.com/sanity-io/visual-editing/commit/a98d6cf079e376ffa6235debb42cc0b51274a958))

### Dependencies

- The following workspace dependencies were updated
  - dependencies
    - @sanity/comlink bumped to 2.0.3

## [1.7.21](https://github.com/sanity-io/visual-editing/compare/core-loader-v1.7.20...core-loader-v1.7.21) (2024-12-16)

## [1.7.20](https://github.com/sanity-io/visual-editing/compare/core-loader-v1.7.19...core-loader-v1.7.20) (2024-12-16)

### Dependencies

- The following workspace dependencies were updated
  - dependencies
    - @sanity/comlink bumped to 2.0.2

## [1.7.19](https://github.com/sanity-io/visual-editing/compare/core-loader-v1.7.18...core-loader-v1.7.19) (2024-12-05)

### Dependencies

- The following workspace dependencies were updated
  - dependencies
    - @sanity/comlink bumped to 2.0.1

## [1.7.18](https://github.com/sanity-io/visual-editing/compare/core-loader-v1.7.17...core-loader-v1.7.18) (2024-12-03)

### Bug Fixes

- remove `SanityClient` instanceof check ([d811370](https://github.com/sanity-io/visual-editing/commit/d811370f1c0bb4ed80ae5c74ca7f7f6d68bc7fa7))

## [1.7.17](https://github.com/sanity-io/visual-editing/compare/core-loader-v1.7.16...core-loader-v1.7.17) (2024-12-03)

### Bug Fixes

- use direct dependency on `@sanity/client` ([43f8d13](https://github.com/sanity-io/visual-editing/commit/43f8d13051bba95f73c006a597b6a67ba4588e5a))

## [1.7.16](https://github.com/sanity-io/visual-editing/compare/core-loader-v1.7.15...core-loader-v1.7.16) (2024-12-03)

### Bug Fixes

- support upcoming client perspectives ([8371bdb](https://github.com/sanity-io/visual-editing/commit/8371bdb904bf8c260cf8ac4681c84c6350fc9a75))

## [1.7.15](https://github.com/sanity-io/visual-editing/compare/core-loader-v1.7.14...core-loader-v1.7.15) (2024-12-02)

### Bug Fixes

- **deps:** update dependency @sanity/client to ^6.23.0 ([#2244](https://github.com/sanity-io/visual-editing/issues/2244)) ([eeacde8](https://github.com/sanity-io/visual-editing/commit/eeacde893e6534b14344581456e3e2147b84f75b))

## [1.7.14](https://github.com/sanity-io/visual-editing/compare/core-loader-v1.7.13...core-loader-v1.7.14) (2024-11-28)

### Dependencies

- The following workspace dependencies were updated
  - dependencies
    - @sanity/comlink bumped to 2.0.0

## [1.7.13](https://github.com/sanity-io/visual-editing/compare/core-loader-v1.7.12...core-loader-v1.7.13) (2024-11-26)

### Dependencies

- The following workspace dependencies were updated
  - dependencies
    - @sanity/comlink bumped to 1.1.4

## [1.7.12](https://github.com/sanity-io/visual-editing/compare/core-loader-v1.7.11...core-loader-v1.7.12) (2024-11-19)

### Bug Fixes

- **deps:** update dependency @sanity/client to ^6.22.5 ([#2185](https://github.com/sanity-io/visual-editing/issues/2185)) ([da0aa32](https://github.com/sanity-io/visual-editing/commit/da0aa328063f1711687f8459ca00fd95a0b69ccb))

## [1.7.11](https://github.com/sanity-io/visual-editing/compare/core-loader-v1.7.10...core-loader-v1.7.11) (2024-11-14)

### Dependencies

- The following workspace dependencies were updated
  - dependencies
    - @sanity/comlink bumped to 1.1.3

## [1.7.10](https://github.com/sanity-io/visual-editing/compare/core-loader-v1.7.9...core-loader-v1.7.10) (2024-11-12)

### Dependencies

- The following workspace dependencies were updated
  - dependencies
    - @sanity/comlink bumped to 1.1.2

## [1.7.9](https://github.com/sanity-io/visual-editing/compare/core-loader-v1.7.8...core-loader-v1.7.9) (2024-11-12)

### Bug Fixes

- **deps:** update dependency @sanity/client to ^6.22.4 ([#2132](https://github.com/sanity-io/visual-editing/issues/2132)) ([4f96d9a](https://github.com/sanity-io/visual-editing/commit/4f96d9a539094173caf1644a67f168492f3a35c4))

## [1.7.8](https://github.com/sanity-io/visual-editing/compare/core-loader-v1.7.7...core-loader-v1.7.8) (2024-11-06)

### Bug Fixes

- **deps:** update dependency @sanity/client to ^6.22.3 ([0b78719](https://github.com/sanity-io/visual-editing/commit/0b7871937422d0d8dfe7851bd1603141f0c434c4))

## [1.7.7](https://github.com/sanity-io/visual-editing/compare/core-loader-v1.7.6...core-loader-v1.7.7) (2024-11-04)

## [1.7.6](https://github.com/sanity-io/visual-editing/compare/core-loader-v1.7.5...core-loader-v1.7.6) (2024-10-28)

## [1.7.5](https://github.com/sanity-io/visual-editing/compare/core-loader-v1.7.4...core-loader-v1.7.5) (2024-10-24)

### Dependencies

- The following workspace dependencies were updated
  - dependencies
    - @sanity/comlink bumped to 1.1.1

## [1.7.4](https://github.com/sanity-io/visual-editing/compare/core-loader-v1.7.3...core-loader-v1.7.4) (2024-10-24)

### Dependencies

- The following workspace dependencies were updated
  - dependencies
    - @sanity/comlink bumped to 1.1.0

## [1.7.3](https://github.com/sanity-io/visual-editing/compare/core-loader-v1.7.2...core-loader-v1.7.3) (2024-10-23)

## [1.7.2](https://github.com/sanity-io/visual-editing/compare/core-loader-v1.7.1...core-loader-v1.7.2) (2024-10-21)

### Bug Fixes

- stop inlining rxjs and `@sanity/comlink` ([#2012](https://github.com/sanity-io/visual-editing/issues/2012)) ([8df6708](https://github.com/sanity-io/visual-editing/commit/8df670861f40a762684f936fb968e3fbde4f63ba))

## [1.7.1](https://github.com/sanity-io/visual-editing/compare/core-loader-v1.7.0...core-loader-v1.7.1) (2024-10-21)

### Bug Fixes

- **comlink:** handle heartbeat compatibility correctly ([#2006](https://github.com/sanity-io/visual-editing/issues/2006)) ([65af1e1](https://github.com/sanity-io/visual-editing/commit/65af1e17aa329d5f5282152d4b77bca8750a539f))

## [1.7.0](https://github.com/sanity-io/visual-editing/compare/core-loader-v1.6.23...core-loader-v1.7.0) (2024-10-21)

### Features

- add svelte loader `LiveMode`, improve stega handling ([#1873](https://github.com/sanity-io/visual-editing/issues/1873)) ([2c3bfbe](https://github.com/sanity-io/visual-editing/commit/2c3bfbec47af19b441869424a7513e0617337ee9))

### Bug Fixes

- **deps:** update dependency @sanity/client to ^6.22.2 ([8617331](https://github.com/sanity-io/visual-editing/commit/86173315ffc6704c26d5f2d6e5fe6fed1838ad0d))
- use `@sanity/comlink` for `postMessage` events ([15940a3](https://github.com/sanity-io/visual-editing/commit/15940a3b20c2e39e33da20f760c5289a01046c3f))

### Dependencies

- The following workspace dependencies were updated
  - @sanity/comlink bumped to 1.0.0

## [1.6.23](https://github.com/sanity-io/visual-editing/compare/core-loader-v1.6.22...core-loader-v1.6.23) (2024-09-11)

### Bug Fixes

- **deps:** update dependency @sanity/client to ^6.21.3 ([#1793](https://github.com/sanity-io/visual-editing/issues/1793)) ([1dc1b1b](https://github.com/sanity-io/visual-editing/commit/1dc1b1b9222e6a2f36d6b807415dc1a9b0a2426a))

## [1.6.22](https://github.com/sanity-io/visual-editing/compare/core-loader-v1.6.21...core-loader-v1.6.22) (2024-08-12)

### Bug Fixes

- **deps:** update dependency @sanity/client to v6.21.2 ([#1749](https://github.com/sanity-io/visual-editing/issues/1749)) ([b9efdd2](https://github.com/sanity-io/visual-editing/commit/b9efdd2a672fdef518bc22a29a25992c938ba1ef))

## [1.6.21](https://github.com/sanity-io/visual-editing/compare/core-loader-v1.6.20...core-loader-v1.6.21) (2024-08-02)

### Bug Fixes

- **deps:** update dependency @sanity/client to v6.21.1 ([#1704](https://github.com/sanity-io/visual-editing/issues/1704)) ([32f1ef8](https://github.com/sanity-io/visual-editing/commit/32f1ef8582134a130d6325320274a981217ee2e8))

## [1.6.20](https://github.com/sanity-io/visual-editing/compare/core-loader-v1.6.19...core-loader-v1.6.20) (2024-07-03)

### Bug Fixes

- **deps:** update dependency @sanity/client to v6.20.1 ([#1680](https://github.com/sanity-io/visual-editing/issues/1680)) ([bb89688](https://github.com/sanity-io/visual-editing/commit/bb8968816838a60a32242ce803a3ef804f2f885e))

## [1.6.19](https://github.com/sanity-io/visual-editing/compare/core-loader-v1.6.18...core-loader-v1.6.19) (2024-06-13)

## [1.6.18](https://github.com/sanity-io/visual-editing/compare/core-loader-v1.6.17...core-loader-v1.6.18) (2024-06-07)

## [1.6.17](https://github.com/sanity-io/visual-editing/compare/core-loader-v1.6.16...core-loader-v1.6.17) (2024-05-30)

### Bug Fixes

- **deps:** update dependency @sanity/client to v6.19.1 ([#1602](https://github.com/sanity-io/visual-editing/issues/1602)) ([ebaa50c](https://github.com/sanity-io/visual-editing/commit/ebaa50ca0bf6f6324819a9b3ceb85eb1326d7d72))

## [1.6.16](https://github.com/sanity-io/visual-editing/compare/core-loader-v1.6.15...core-loader-v1.6.16) (2024-05-28)

### Bug Fixes

- **deps:** update dependency @sanity/client to v6.19.0 ([#1575](https://github.com/sanity-io/visual-editing/issues/1575)) ([f0094a1](https://github.com/sanity-io/visual-editing/commit/f0094a1ee716f856cc424f82bc68ca2b99881575))

## [1.6.15](https://github.com/sanity-io/visual-editing/compare/core-loader-v1.6.14...core-loader-v1.6.15) (2024-05-27)

### Bug Fixes

- **deps:** update dependency @sanity/client to v6.18.3 ([#1563](https://github.com/sanity-io/visual-editing/issues/1563)) ([609a3b1](https://github.com/sanity-io/visual-editing/commit/609a3b1ad00b0809ba1f926328cee4d082668bf1))

## [1.6.14](https://github.com/sanity-io/visual-editing/compare/core-loader-v1.6.13...core-loader-v1.6.14) (2024-05-15)

### Bug Fixes

- **deps:** update dependency @sanity/client to v6.18.2 ([#1519](https://github.com/sanity-io/visual-editing/issues/1519)) ([78c387e](https://github.com/sanity-io/visual-editing/commit/78c387eba9c29c9a6f6e7d6b392a04a9cd5724ab))

## [1.6.13](https://github.com/sanity-io/visual-editing/compare/core-loader-v1.6.12...core-loader-v1.6.13) (2024-05-13)

## [1.6.12](https://github.com/sanity-io/visual-editing/compare/core-loader-v1.6.11...core-loader-v1.6.12) (2024-05-05)

### Bug Fixes

- **deps:** update dependency @sanity/client to v6.17.2 ([#1449](https://github.com/sanity-io/visual-editing/issues/1449)) ([928b45c](https://github.com/sanity-io/visual-editing/commit/928b45c47c66c5e1ddbe8b00783efd399b9fa17a))

## [1.6.11](https://github.com/sanity-io/visual-editing/compare/core-loader-v1.6.10...core-loader-v1.6.11) (2024-04-29)

### Bug Fixes

- **deps:** update dependency async-cache-dedupe to v2.2.0 ([#1427](https://github.com/sanity-io/visual-editing/issues/1427)) ([0e37c30](https://github.com/sanity-io/visual-editing/commit/0e37c3001cec5a976fe15aa08093a3da9af1359b))

## [1.6.10](https://github.com/sanity-io/visual-editing/compare/core-loader-v1.6.9...core-loader-v1.6.10) (2024-04-26)

## [1.6.9](https://github.com/sanity-io/visual-editing/compare/core-loader-v1.6.8...core-loader-v1.6.9) (2024-04-22)

### Bug Fixes

- **deps:** update dependency @sanity/client to v6.15.20 ([#1385](https://github.com/sanity-io/visual-editing/issues/1385)) ([8ead6bf](https://github.com/sanity-io/visual-editing/commit/8ead6bf64505b194ebe1b084d6f5b6d4f1d7196e))

## [1.6.8](https://github.com/sanity-io/visual-editing/compare/core-loader-v1.6.7...core-loader-v1.6.8) (2024-04-19)

### Bug Fixes

- **deps:** update dependency @sanity/client to v6.15.19 ([#1374](https://github.com/sanity-io/visual-editing/issues/1374)) ([fde2034](https://github.com/sanity-io/visual-editing/commit/fde203405fe8899fd1bd241523853b732c095b37))

## [1.6.7](https://github.com/sanity-io/visual-editing/compare/core-loader-v1.6.6...core-loader-v1.6.7) (2024-04-17)

### Bug Fixes

- **deps:** update dependency @sanity/client to v6.15.17 ([d203cbd](https://github.com/sanity-io/visual-editing/commit/d203cbd6a9aa1b289c41667406540da30ca72be1))
- inline `async-cache-dedupe` to improve ESM interop ([cb53fbd](https://github.com/sanity-io/visual-editing/commit/cb53fbd1348887443a7aa55808d73e8060865371))

## [1.6.6](https://github.com/sanity-io/visual-editing/compare/core-loader-v1.6.5...core-loader-v1.6.6) (2024-04-16)

### Bug Fixes

- **deps:** update dependency @sanity/client to v6.15.13 ([#1327](https://github.com/sanity-io/visual-editing/issues/1327)) ([a52f2c2](https://github.com/sanity-io/visual-editing/commit/a52f2c2180e1da09a8166e516aaeb206e13e13ae))

## [1.6.5](https://github.com/sanity-io/visual-editing/compare/core-loader-v1.6.4...core-loader-v1.6.5) (2024-04-05)

### Bug Fixes

- **deps:** update dependency @sanity/client to v6.15.11 ([#1273](https://github.com/sanity-io/visual-editing/issues/1273)) ([d2131b7](https://github.com/sanity-io/visual-editing/commit/d2131b7ec338b9d00a0040c6113b78b828ef4f2f))

### Dependencies

- The following workspace dependencies were updated
  - devDependencies

## [1.6.4](https://github.com/sanity-io/visual-editing/compare/core-loader-v1.6.3...core-loader-v1.6.4) (2024-04-05)

### Bug Fixes

- **deps:** update dependency @sanity/client to v6.15.10 ([#1258](https://github.com/sanity-io/visual-editing/issues/1258)) ([9bf3cdb](https://github.com/sanity-io/visual-editing/commit/9bf3cdbcb7924cdcb96b7de15a159457385e8fec))
- **deps:** update dependency nanostores to v0.10.3 ([#1264](https://github.com/sanity-io/visual-editing/issues/1264)) ([b6212e2](https://github.com/sanity-io/visual-editing/commit/b6212e2909dd58717a8d311f7fe6f85cda41450b))

### Dependencies

- The following workspace dependencies were updated
  - devDependencies

## [1.6.3](https://github.com/sanity-io/visual-editing/compare/core-loader-v1.6.2...core-loader-v1.6.3) (2024-04-02)

### Bug Fixes

- **deps:** update dependency nanostores to v0.10.2 ([#1217](https://github.com/sanity-io/visual-editing/issues/1217)) ([2f412e8](https://github.com/sanity-io/visual-editing/commit/2f412e838aa382aa828b7a710e6d6fdde1e458fe))

## [1.6.2](https://github.com/sanity-io/visual-editing/compare/core-loader-v1.6.1...core-loader-v1.6.2) (2024-03-20)

### Bug Fixes

- ship TS Node16 compatible typings ([a21794d](https://github.com/sanity-io/visual-editing/commit/a21794dec5001867279a5979403220060b1d16f0))

### Dependencies

- The following workspace dependencies were updated
  - devDependencies

## [1.6.0](https://github.com/sanity-io/visual-editing/compare/core-loader-v1.5.1...core-loader-v1.6.0) (2024-03-06)

### Features

- **visual-editing:** export `createDataAttribute` ([#1037](https://github.com/sanity-io/visual-editing/issues/1037)) ([2db8ac3](https://github.com/sanity-io/visual-editing/commit/2db8ac325cd66c6eea1697003dd2c39cab48e92a))

### Bug Fixes

- restore browser only functionality ([461e43d](https://github.com/sanity-io/visual-editing/commit/461e43d06f745e8cd3a6a90d4de158fc857141aa)), closes [#1051](https://github.com/sanity-io/visual-editing/issues/1051)

### Dependencies

- The following workspace dependencies were updated
  - devDependencies

## [1.5.1](https://github.com/sanity-io/visual-editing/compare/core-loader-v1.5.0...core-loader-v1.5.1) (2024-03-01)

### Bug Fixes

- support calling `setServerClient` more than once ([#1034](https://github.com/sanity-io/visual-editing/issues/1034)) ([14bdd0b](https://github.com/sanity-io/visual-editing/commit/14bdd0ba89222f99b2a73db17a6b7132d3bab3a1))

## [1.5.0](https://github.com/sanity-io/visual-editing/compare/core-loader-v1.4.6...core-loader-v1.5.0) (2024-02-27)

### Features

- **core-loader:** createDataAttribute ([#961](https://github.com/sanity-io/visual-editing/issues/961)) ([6e12777](https://github.com/sanity-io/visual-editing/commit/6e12777df69580e28ef74a17abf8def534ed4311))

### Bug Fixes

- allow encoding draft ids ([#982](https://github.com/sanity-io/visual-editing/issues/982)) ([637a33d](https://github.com/sanity-io/visual-editing/commit/637a33d8dbfd22fc7a664f0d828cf2450556cc73))

### Dependencies

- The following workspace dependencies were updated
  - devDependencies

## [1.4.6](https://github.com/sanity-io/visual-editing/compare/core-loader-v1.4.5...core-loader-v1.4.6) (2024-02-26)

### Bug Fixes

- **deps:** update dependency @sanity/client to v6.14.4 ([#1002](https://github.com/sanity-io/visual-editing/issues/1002)) ([1239cb2](https://github.com/sanity-io/visual-editing/commit/1239cb24da0f9132f6093f8ae9eccd275565fc7d))

### Dependencies

- The following workspace dependencies were updated
  - devDependencies

## [1.4.4](https://github.com/sanity-io/visual-editing/compare/core-loader-v1.4.3...core-loader-v1.4.4) (2024-02-21)

### Bug Fixes

- **deps:** update dependency nanostores to v0.10.0 ([#964](https://github.com/sanity-io/visual-editing/issues/964)) ([b30e865](https://github.com/sanity-io/visual-editing/commit/b30e8654763dfd7a4cd267b541c192b8516fce06))

### Dependencies

- The following workspace dependencies were updated
  - devDependencies

## [1.4.3](https://github.com/sanity-io/visual-editing/compare/core-loader-v1.4.2...core-loader-v1.4.3) (2024-02-16)

### Bug Fixes

- **deps:** update dependency @sanity/client to v6.13.3 ([#929](https://github.com/sanity-io/visual-editing/issues/929)) ([f711adc](https://github.com/sanity-io/visual-editing/commit/f711adc089198de325c55bc43a02c062ef9eef0e))
- **deps:** Update dependency async-cache-dedupe to v2.1.0 ([#935](https://github.com/sanity-io/visual-editing/issues/935)) ([20dbe88](https://github.com/sanity-io/visual-editing/commit/20dbe881dcb0ea457abbfabfcf61568699be9d97))

### Dependencies

- The following workspace dependencies were updated
  - devDependencies

## [1.4.2](https://github.com/sanity-io/visual-editing/compare/core-loader-v1.4.1...core-loader-v1.4.2) (2024-02-15)

### Bug Fixes

- **deps:** update dependency @sanity/client to v6.13.3 ([#921](https://github.com/sanity-io/visual-editing/issues/921)) ([e150d8d](https://github.com/sanity-io/visual-editing/commit/e150d8d375a0fc12d8b9d4d11f04454a93a6a2c0))
- wait with setting an initial loading state until after Presentation is connected ([d997973](https://github.com/sanity-io/visual-editing/commit/d9979735f818698553f42d0d0f9216b20361af88))

### Dependencies

- The following workspace dependencies were updated
  - devDependencies

## [1.4.1](https://github.com/sanity-io/visual-editing/compare/core-loader-v1.4.0...core-loader-v1.4.1) (2024-02-05)

### Bug Fixes

- rename `@sanity/overlays` to `@sanity/visual-editing` ([#834](https://github.com/sanity-io/visual-editing/issues/834)) ([1d28908](https://github.com/sanity-io/visual-editing/commit/1d289084dd2d631230141fbdc5043c709ecebdea))

## [1.4.0](https://github.com/sanity-io/visual-editing/compare/core-loader-v1.3.10...core-loader-v1.4.0) (2024-02-02)

### Features

- **svelte-loader:** preview support ([#780](https://github.com/sanity-io/visual-editing/issues/780)) ([23aca02](https://github.com/sanity-io/visual-editing/commit/23aca029d0b2502c8b0709fdf1d39e25baac06d0))

## [1.3.10](https://github.com/sanity-io/visual-editing/compare/core-loader-v1.3.9...core-loader-v1.3.10) (2024-01-29)

### Bug Fixes

- **deps:** update dependency @sanity/client to ^6.12.3 ([#787](https://github.com/sanity-io/visual-editing/issues/787)) ([634d8a3](https://github.com/sanity-io/visual-editing/commit/634d8a35f4db4ac04157f5e3d01eff9abfba2f99))

### Dependencies

- The following workspace dependencies were updated
  - devDependencies

## [1.3.9](https://github.com/sanity-io/visual-editing/compare/core-loader-v1.3.8...core-loader-v1.3.9) (2024-01-26)

### Bug Fixes

- **deps:** update dependency @sanity/client to ^6.11.2 ([#745](https://github.com/sanity-io/visual-editing/issues/745)) ([7f24dd6](https://github.com/sanity-io/visual-editing/commit/7f24dd64c3e1147c77b8b92a7ca5635f2bde4b39))
- **deps:** update dependency @sanity/client to ^6.11.3 ([#755](https://github.com/sanity-io/visual-editing/issues/755)) ([148ce5a](https://github.com/sanity-io/visual-editing/commit/148ce5acad111fe885a2d21662e0e1d61094916a))
- **deps:** update dependency @sanity/client to ^6.12.1 ([782f51e](https://github.com/sanity-io/visual-editing/commit/782f51ede5b3d1f0cc996dbe8636bbe127518a36))
- **deps:** update dependency @sanity/client to ^6.12.1 ([#774](https://github.com/sanity-io/visual-editing/issues/774)) ([4ba2074](https://github.com/sanity-io/visual-editing/commit/4ba2074d807fb6c69c17b783cba1d7154846782f))

### Dependencies

- The following workspace dependencies were updated
  - devDependencies

## [1.3.8](https://github.com/sanity-io/visual-editing/compare/core-loader-v1.3.7...core-loader-v1.3.8) (2024-01-22)

### Bug Fixes

- **core-loader:** allow recursively calling encodeDataAttribute.scope ([#732](https://github.com/sanity-io/visual-editing/issues/732)) ([3d62bc6](https://github.com/sanity-io/visual-editing/commit/3d62bc62803fdfdce56b45e17a8f34d9f28c719e))

## [1.3.6](https://github.com/sanity-io/visual-editing/compare/core-loader-v1.3.5...core-loader-v1.3.6) (2024-01-10)

### Bug Fixes

- **deps:** update dependency @sanity/client to ^6.11.1 ([#666](https://github.com/sanity-io/visual-editing/issues/666)) ([487d552](https://github.com/sanity-io/visual-editing/commit/487d552ffdef039ab9807a440df3b1a66b9fa064))

### Dependencies

- The following workspace dependencies were updated
  - devDependencies

## [1.3.5](https://github.com/sanity-io/visual-editing/compare/core-loader-v1.3.4...core-loader-v1.3.5) (2024-01-10)

### Bug Fixes

- **core-loader:** remove enforced setServerClient published perspective ([#659](https://github.com/sanity-io/visual-editing/issues/659)) ([87c127f](https://github.com/sanity-io/visual-editing/commit/87c127f5d348b07c4b07948323f397f941a3d630))

## [1.3.4](https://github.com/sanity-io/visual-editing/compare/core-loader-v1.3.3...core-loader-v1.3.4) (2024-01-10)

### Bug Fixes

- **deps:** update dependency @sanity/client to ^6.11.0 ([#649](https://github.com/sanity-io/visual-editing/issues/649)) ([b94f848](https://github.com/sanity-io/visual-editing/commit/b94f8482e2928f77748b75a4b26536b33cf21330))

### Dependencies

- The following workspace dependencies were updated
  - devDependencies
    - @sanity/channels bumped from 0.3.0 to 0.4.0

## [1.3.3](https://github.com/sanity-io/visual-editing/compare/core-loader-v1.3.2...core-loader-v1.3.3) (2024-01-04)

### Bug Fixes

- unsubscribe live queries that are no longer in use on the curren… ([#613](https://github.com/sanity-io/visual-editing/issues/613)) ([12bce7a](https://github.com/sanity-io/visual-editing/commit/12bce7ab6b26233db39626fd28d1dfd5b059e9c9))

### Dependencies

- The following workspace dependencies were updated
  - devDependencies

## [1.3.0](https://github.com/sanity-io/visual-editing/compare/core-loader-v1.2.0...core-loader-v1.3.0) (2023-12-12)

### Features

- add `.scope` method to `encodeDataAttribute` function ([#557](https://github.com/sanity-io/visual-editing/issues/557)) ([61e03da](https://github.com/sanity-io/visual-editing/commit/61e03dad26e61321bb3ac92636109237c80a6289))

## [1.2.0](https://github.com/sanity-io/visual-editing/compare/core-loader-v1.1.4...core-loader-v1.2.0) (2023-12-12)

### Features

- **channels:** simplify implementation and API ([#542](https://github.com/sanity-io/visual-editing/issues/542)) ([4854e7f](https://github.com/sanity-io/visual-editing/commit/4854e7f22dabe1aafad340342d1dbc209a94e9e0))

### Bug Fixes

- deprecate `allowStudioOrigin`, as it's no longer needed ([7ad52a0](https://github.com/sanity-io/visual-editing/commit/7ad52a03dfc05e3b3b7323468be4ebb1ae78c78a))
- **deps:** update dependency @sanity/client to ^6.10.0 ([#551](https://github.com/sanity-io/visual-editing/issues/551)) ([5dc24c9](https://github.com/sanity-io/visual-editing/commit/5dc24c98bb84d7bc6dea5e77ac88dc4ca2cc9c6b))
- **loadQuery:** add `cache` and `next` typings ([#554](https://github.com/sanity-io/visual-editing/issues/554)) ([70ff1b0](https://github.com/sanity-io/visual-editing/commit/70ff1b006ebe3996e1a809ebc8b77d1dbdbf65b0))

### Dependencies

- The following workspace dependencies were updated
  - devDependencies
    - @sanity/channels bumped from 0.1.0 to 0.2.0

## [1.1.3](https://github.com/sanity-io/visual-editing/compare/core-loader-v1.1.2...core-loader-v1.1.3) (2023-12-07)

### Bug Fixes

- **deps:** update dependency @sanity/client to ^6.9.3 ([#517](https://github.com/sanity-io/visual-editing/issues/517)) ([39528c8](https://github.com/sanity-io/visual-editing/commit/39528c8dc3f4898ad596c686513d9c13df9368e1))

### Dependencies

- The following workspace dependencies were updated
  - devDependencies

## [1.1.0](https://github.com/sanity-io/visual-editing/compare/core-loader-v1.0.3...core-loader-v1.1.0) (2023-12-05)

### Features

- add new `same-origin` option ([#471](https://github.com/sanity-io/visual-editing/issues/471)) ([09621ad](https://github.com/sanity-io/visual-editing/commit/09621ad85897d4c600cbf7a011f8ddcfed75841e))

### Bug Fixes

- **types:** add missing exports ([fd52637](https://github.com/sanity-io/visual-editing/commit/fd52637f1ca932965260a00132f31148533ce913))

## [1.0.3](https://github.com/sanity-io/visual-editing/compare/core-loader-v1.0.2...core-loader-v1.0.3) (2023-11-29)

### Bug Fixes

- **deps:** update dependency @sanity/client to ^6.9.0 ([#434](https://github.com/sanity-io/visual-editing/issues/434)) ([c7c8ec5](https://github.com/sanity-io/visual-editing/commit/c7c8ec59e6503060eb60800bac4a494e39c1595c))
- **deps:** update dependency @sanity/client to ^6.9.1 ([#437](https://github.com/sanity-io/visual-editing/issues/437)) ([6974b0d](https://github.com/sanity-io/visual-editing/commit/6974b0d6fabd9911af40f6a1de645473b47df19d))

## [1.0.2](https://github.com/sanity-io/visual-editing/compare/core-loader-v1.0.1...core-loader-v1.0.2) (2023-11-27)

### Bug Fixes

- set `tag` in `fetch` and `listen` methods ([4867aee](https://github.com/sanity-io/visual-editing/commit/4867aee5bd0f2b33445852ee7fcb17bd29804564))

## [1.0.1](https://github.com/sanity-io/visual-editing/compare/core-loader-v1.0.0...core-loader-v1.0.1) (2023-11-16)

### Bug Fixes

- **deps:** update dependency @sanity/client to ^6.8.6 ([#374](https://github.com/sanity-io/visual-editing/issues/374)) ([f62967a](https://github.com/sanity-io/visual-editing/commit/f62967a2068844b358357c7c2254cd1d9228ba6d))

## [1.0.0](https://github.com/sanity-io/visual-editing/compare/core-loader-v0.9.0-pink-lizard...core-loader-v1.0.0) (2023-11-15)

### Features

- production ready release ([#246](https://github.com/sanity-io/visual-editing/issues/246)) ([993c3cc](https://github.com/sanity-io/visual-editing/commit/993c3cc621921971087053950a1dc88fd9e34762))

## [0.9.0-pink-lizard](https://github.com/sanity-io/visual-editing/compare/core-loader-v0.8.1-pink-lizard...core-loader-v0.9.0-pink-lizard) (2023-11-13)

### Features

- add `encodeDataAttribute` API ([d9179f3](https://github.com/sanity-io/visual-editing/commit/d9179f30ab0defb1539d589a24c230683cce9c4e))

### Bug Fixes

- **deps:** Update dependency @sanity/client to ^6.8.2 ([#356](https://github.com/sanity-io/visual-editing/issues/356)) ([b80dfa5](https://github.com/sanity-io/visual-editing/commit/b80dfa519c9790efdfdc0590ad7eb3f56998ea01))
- **deps:** Update dependency @sanity/client to ^6.8.4 ([5dbbe06](https://github.com/sanity-io/visual-editing/commit/5dbbe062ac1dd71a251e70d15caa1c5d53a505f6))
- **deps:** Update dependency @sanity/client to ^6.8.5 ([#361](https://github.com/sanity-io/visual-editing/issues/361)) ([e8e61c1](https://github.com/sanity-io/visual-editing/commit/e8e61c1a377b2737db60a1c3e42160794b26ad9b))

## [0.8.1-pink-lizard](https://github.com/sanity-io/visual-editing/compare/core-loader-v0.8.0-pink-lizard...core-loader-v0.8.1-pink-lizard) (2023-11-13)

### Bug Fixes

- **deps:** Update dependency @sanity/client to ^6.8.1 ([#351](https://github.com/sanity-io/visual-editing/issues/351)) ([6efe86f](https://github.com/sanity-io/visual-editing/commit/6efe86f7589ae8e0b2e64e1c5b6c439b5ec5292d))
- remove unused dependency ([195e542](https://github.com/sanity-io/visual-editing/commit/195e5429d92f9d5198de54e30c33aa5bb5412715))

## [0.8.0-pink-lizard](https://github.com/sanity-io/visual-editing/compare/core-loader-v0.7.5-pink-lizard...core-loader-v0.8.0-pink-lizard) (2023-11-11)

### ⚠ BREAKING CHANGES

- replace `setServerDraftMode ` with `perspective` on `query`

### Features

- add `setServerDraftMode` API ([9c5dd76](https://github.com/sanity-io/visual-editing/commit/9c5dd7606cd099566052d678ea47d8b7354189e9))
- replace `setServerDraftMode ` with `perspective` on `query` ([017d02f](https://github.com/sanity-io/visual-editing/commit/017d02f194fc0fdbd3693e3feec9ea747d3ab81c))

### Bug Fixes

- set initial perspective correctly ([bf6e7a5](https://github.com/sanity-io/visual-editing/commit/bf6e7a54b1ef55d5fa47f5093815ce3255240cdf))

## [0.7.5-pink-lizard](https://github.com/sanity-io/visual-editing/compare/core-loader-v0.7.4-pink-lizard...core-loader-v0.7.5-pink-lizard) (2023-11-10)

### Bug Fixes

- **deps:** update dependency `@sanity/client` to ^6.8.0 ([4e11e0c](https://github.com/sanity-io/visual-editing/commit/4e11e0c1efd01e889c269d6a270b7c761b776fc0))

### Dependencies

- The following workspace dependencies were updated
  - dependencies
    - @sanity/groq-store bumped to 5.2.7-pink-lizard

## [0.7.4-pink-lizard](https://github.com/sanity-io/visual-editing/compare/core-loader-v0.7.3-pink-lizard...core-loader-v0.7.4-pink-lizard) (2023-11-10)

### Bug Fixes

- **deps:** update dependency nanostores to v0.9.5 ([e8a4cef](https://github.com/sanity-io/visual-editing/commit/e8a4cef014a6145c63d25a9116fa51a21824e2b8))

## [0.7.3-pink-lizard](https://github.com/sanity-io/visual-editing/compare/core-loader-v0.7.2-pink-lizard...core-loader-v0.7.3-pink-lizard) (2023-11-09)

### Bug Fixes

- only set cache in live mode on a valid connection ([d0d05a5](https://github.com/sanity-io/visual-editing/commit/d0d05a518f5c04c6ff935a595b0b4bc135e5fd0f))
- set initial `loading` to `false` when hydrated ([b18d0f5](https://github.com/sanity-io/visual-editing/commit/b18d0f55bff74975ebeca386b728271a7e731614))

## [0.7.2-pink-lizard](https://github.com/sanity-io/visual-editing/compare/core-loader-v0.7.1-pink-lizard...core-loader-v0.7.2-pink-lizard) (2023-11-08)

### Bug Fixes

- **deps:** update dependency @sanity/client to v6.8.0-pink-lizard.12 ([#301](https://github.com/sanity-io/visual-editing/issues/301)) ([c939d32](https://github.com/sanity-io/visual-editing/commit/c939d323065a0f9c287174befbb84b0d1dfeb2e6))

### Dependencies

- The following workspace dependencies were updated
  - dependencies
    - @sanity/groq-store bumped to 5.2.6-pink-lizard

## [0.7.1-pink-lizard](https://github.com/sanity-io/visual-editing/compare/core-loader-v0.7.0-pink-lizard...core-loader-v0.7.1-pink-lizard) (2023-11-08)

### Bug Fixes

- **deps:** update dependency @sanity/client to v6.8.0-pink-lizard.12 ([#298](https://github.com/sanity-io/visual-editing/issues/298)) ([4bfbfff](https://github.com/sanity-io/visual-editing/commit/4bfbfffb8fab9e3440fb525babd2df0120fc4900))

### Dependencies

- The following workspace dependencies were updated
  - dependencies
    - @sanity/groq-store bumped to 5.2.5-pink-lizard

## [0.7.0-pink-lizard](https://github.com/sanity-io/visual-editing/compare/core-loader-v0.6.0-pink-lizard...core-loader-v0.7.0-pink-lizard) (2023-11-08)

### ⚠ BREAKING CHANGES

- `initialData` and `initialSourceMap` are now grouped by `initial`

### Bug Fixes

- `initialData` and `initialSourceMap` are now grouped by `initial` ([30f8cfd](https://github.com/sanity-io/visual-editing/commit/30f8cfdf284c940e5589820e1c72b5c50da17cbd))
- **deps:** update dependency @sanity/client to v6.8.0-pink-lizard.9 ([#295](https://github.com/sanity-io/visual-editing/issues/295)) ([6335f36](https://github.com/sanity-io/visual-editing/commit/6335f36c0c5324499ccbd42256e3a5d317e3a709))

### Dependencies

- The following workspace dependencies were updated
  - dependencies
    - @sanity/groq-store bumped to 5.2.4-pink-lizard

## [0.6.0-pink-lizard](https://github.com/sanity-io/visual-editing/compare/core-loader-v0.5.3-pink-lizard...core-loader-v0.6.0-pink-lizard) (2023-11-08)

### Features

- support SSR-only mode ([96d82f2](https://github.com/sanity-io/visual-editing/commit/96d82f2873d358353102181a10913d34949d645f))

### Bug Fixes

- **deps:** update dependency @sanity/client to v6.8.0-pink-lizard.8 ([#291](https://github.com/sanity-io/visual-editing/issues/291)) ([9623639](https://github.com/sanity-io/visual-editing/commit/9623639ac7c333ee7b13c253a61a7f9d4f9f599a))

### Dependencies

- The following workspace dependencies were updated
  - dependencies
    - @sanity/groq-store bumped to 5.2.3-pink-lizard

## [0.5.3-pink-lizard](https://github.com/sanity-io/visual-editing/compare/core-loader-v0.5.2-pink-lizard...core-loader-v0.5.3-pink-lizard) (2023-11-08)

### Bug Fixes

- **deps:** update dependency @sanity/client to v6.8.0-pink-lizard.7 ([#288](https://github.com/sanity-io/visual-editing/issues/288)) ([7d63682](https://github.com/sanity-io/visual-editing/commit/7d63682b533495e75cdcef446e818e10b742329b))

### Dependencies

- The following workspace dependencies were updated
  - dependencies
    - @sanity/groq-store bumped to 5.2.2-pink-lizard

## [0.5.2-pink-lizard](https://github.com/sanity-io/visual-editing/compare/core-loader-v0.5.1-pink-lizard...core-loader-v0.5.2-pink-lizard) (2023-11-08)

### Bug Fixes

- **deps:** update dependency `@sanity/client` to v6.8.0-pink-lizard.5 ([c88e4ec](https://github.com/sanity-io/visual-editing/commit/c88e4ec3a12c4dd3d5bac5c3e9c39a52fc698603))

### Dependencies

- The following workspace dependencies were updated
  - dependencies
    - @sanity/groq-store bumped to 5.2.1-pink-lizard

## [0.5.1-pink-lizard](https://github.com/sanity-io/visual-editing/compare/core-loader-v0.5.0-pink-lizard...core-loader-v0.5.1-pink-lizard) (2023-11-08)

### Bug Fixes

- remove `console.log` ([b84d3f3](https://github.com/sanity-io/visual-editing/commit/b84d3f3ebde6f1f6989da473fefad6acff57028f))

## [0.5.0-pink-lizard](https://github.com/sanity-io/visual-editing/compare/core-loader-v0.4.4-pink-lizard...core-loader-v0.5.0-pink-lizard) (2023-11-08)

### ⚠ BREAKING CHANGES

- lazy load live mode ([#281](https://github.com/sanity-io/visual-editing/issues/281))
- renamed `studioUrl` to `allowStudioOrigin`to clarify it's CORS related

### Bug Fixes

- lazy load live mode ([#281](https://github.com/sanity-io/visual-editing/issues/281)) ([e52991c](https://github.com/sanity-io/visual-editing/commit/e52991cc974df76647c4ede51de16527c14e6c10))
- renamed `studioUrl` to `allowStudioOrigin`to clarify it's CORS related ([589a7c2](https://github.com/sanity-io/visual-editing/commit/589a7c29ef61bb53f249847b4d5b9ae78ad252f2))

## [0.4.4-pink-lizard](https://github.com/sanity-io/visual-editing/compare/core-loader-v0.4.3-pink-lizard...core-loader-v0.4.4-pink-lizard) (2023-11-07)

### Bug Fixes

- **deps:** update dependency @sanity/client to v6.8.0-pink-lizard.4 ([#278](https://github.com/sanity-io/visual-editing/issues/278)) ([f9a64c4](https://github.com/sanity-io/visual-editing/commit/f9a64c4f245da1f7beb3052fb205f422ec94221e))

## [0.4.3-pink-lizard](https://github.com/sanity-io/visual-editing/compare/core-loader-v0.4.2-pink-lizard...core-loader-v0.4.3-pink-lizard) (2023-11-07)

### Bug Fixes

- update stega implementation ([26cc0e7](https://github.com/sanity-io/visual-editing/commit/26cc0e7ed02bf194a16d337669895b02aa4b1922))

## [0.4.2-pink-lizard](https://github.com/sanity-io/visual-editing/compare/core-loader-v0.4.1-pink-lizard...core-loader-v0.4.2-pink-lizard) (2023-11-07)

### Bug Fixes

- **deps:** update dependency @sanity/client to v6.8.0-pink-lizard.3 ([#267](https://github.com/sanity-io/visual-editing/issues/267)) ([432f47b](https://github.com/sanity-io/visual-editing/commit/432f47bdd742cc863bbeb257325690b0f2063022))

## [0.4.1-pink-lizard](https://github.com/sanity-io/visual-editing/compare/core-loader-v0.4.0-pink-lizard...core-loader-v0.4.1-pink-lizard) (2023-11-05)

### Bug Fixes

- **deps:** update dependency @sanity/client to v6.8.0-pink-lizard.0 ([#264](https://github.com/sanity-io/visual-editing/issues/264)) ([010b87a](https://github.com/sanity-io/visual-editing/commit/010b87a5afbc3619a3406db405299522456854a2))

## [0.4.0-pink-lizard](https://github.com/sanity-io/visual-editing/compare/core-loader-v0.3.6-pink-lizard...core-loader-v0.4.0-pink-lizard) (2023-11-04)

### Features

- use the new `@sanity/client/stega` features ([#252](https://github.com/sanity-io/visual-editing/issues/252)) ([fa08bb2](https://github.com/sanity-io/visual-editing/commit/fa08bb24e6413bfa49adb79df256217e06ed0844))

### Bug Fixes

- **deps:** update dependency @sanity/client to v6.7.1-pink-lizard.2 ([#251](https://github.com/sanity-io/visual-editing/issues/251)) ([9f66693](https://github.com/sanity-io/visual-editing/commit/9f66693bd2e954f54987e9352f35f3fccab3ad6f))
- **deps:** update dependency @sanity/client to v6.7.1-pink-lizard.5 ([#259](https://github.com/sanity-io/visual-editing/issues/259)) ([8f2f00f](https://github.com/sanity-io/visual-editing/commit/8f2f00faef5a91dd11218b05be4c76da2ec45e0e))
- handle stega nodes in a way that supports focus ([#254](https://github.com/sanity-io/visual-editing/issues/254)) ([dce801f](https://github.com/sanity-io/visual-editing/commit/dce801f3b76e6e2bb0597345b5deacc2038e6fec))

## [0.3.6-pink-lizard](https://github.com/sanity-io/visual-editing/compare/core-loader-v0.3.5-pink-lizard...core-loader-v0.3.6-pink-lizard) (2023-11-03)

### Bug Fixes

- strip relative paths from cors targetOrigin ([c2b5b3b](https://github.com/sanity-io/visual-editing/commit/c2b5b3b781af0852bfb798f96b9c685c15f90cc0))

## [0.3.5-pink-lizard](https://github.com/sanity-io/visual-editing/compare/core-loader-v0.3.4-pink-lizard...core-loader-v0.3.5-pink-lizard) (2023-11-02)

### Bug Fixes

- **README:** add badges and links ([0fcf516](https://github.com/sanity-io/visual-editing/commit/0fcf516fb0a920c01cb4a153863d256e39395024))

## [0.3.4-pink-lizard](https://github.com/sanity-io/visual-editing/compare/core-loader-v0.3.3-pink-lizard...core-loader-v0.3.4-pink-lizard) (2023-11-02)

### Bug Fixes

- **deps:** pin dependencies ([#239](https://github.com/sanity-io/visual-editing/issues/239)) ([e1583b9](https://github.com/sanity-io/visual-editing/commit/e1583b99eb45342ffbddb68c1af66b33bc9a25d1))
- make `@sanity/groq-store` a regular dep ([b5b4490](https://github.com/sanity-io/visual-editing/commit/b5b449039002b76a83b5e170d1e2775cbd157989))

## [0.3.3-pink-lizard](https://github.com/sanity-io/visual-editing/compare/core-loader-v0.3.2-pink-lizard...core-loader-v0.3.3-pink-lizard) (2023-11-02)

### Bug Fixes

- add base readmes ([e5f3f70](https://github.com/sanity-io/visual-editing/commit/e5f3f7054090c269a98bc5d5f6ff9572a8c3725b))
- add README ([3c14ea1](https://github.com/sanity-io/visual-editing/commit/3c14ea1b362d6287f51b6af6d56c896574cd932b))
- always bundle private packages ([6be3f74](https://github.com/sanity-io/visual-editing/commit/6be3f7409216c699667d6ac400b4ce3b3a426679))
- **deps:** update dependency @sanity/client to v6.7.1-pink-lizard.0 ([#224](https://github.com/sanity-io/visual-editing/issues/224)) ([937c5cb](https://github.com/sanity-io/visual-editing/commit/937c5cbe290a260c1f0a0dccbab7c46b4ef50767))
- **deps:** Update sanity monorepo ([#222](https://github.com/sanity-io/visual-editing/issues/222)) ([dec2114](https://github.com/sanity-io/visual-editing/commit/dec2114132de1b98da5a78f92def08a5528528a7))
- load src directly ([94308f0](https://github.com/sanity-io/visual-editing/commit/94308f0ba815d89347c7201eb759cc0ba6e2bbf7))
- prepare release ([f2ce9cb](https://github.com/sanity-io/visual-editing/commit/f2ce9cb4046df2cb7581e66fcad3a5c0631778ae))

## [0.3.2-pink-lizard](https://github.com/sanity-io/visual-editing/compare/core-loader-v0.3.1-pink-lizard...core-loader-v0.3.2-pink-lizard) (2023-10-27)

### Bug Fixes

- **refactor:** composer to pages ([#202](https://github.com/sanity-io/visual-editing/issues/202)) ([e46f475](https://github.com/sanity-io/visual-editing/commit/e46f475c50438339f5c95ccf3930f9d16c43dc4b))

## [0.3.1-pink-lizard](https://github.com/sanity-io/visual-editing/compare/core-loader-v0.3.0-pink-lizard...core-loader-v0.3.1-pink-lizard) (2023-10-26)

### Bug Fixes

- remove unused code ([00e1366](https://github.com/sanity-io/visual-editing/commit/00e1366f161960d4ac58890c388f236432b6f981))
- stable "documents in use" rendering ([6e66f1d](https://github.com/sanity-io/visual-editing/commit/6e66f1dfb7838a08559579c925e04ab0bec76ecf))

## [0.3.0-pink-lizard](https://github.com/sanity-io/visual-editing/compare/core-loader-v0.2.1-pink-lizard...core-loader-v0.3.0-pink-lizard) (2023-10-25)

### Features

- add `query` API for React SSR ([e86ce61](https://github.com/sanity-io/visual-editing/commit/e86ce6151d21ce12a302d62c8346035eb78cdfc3))
- expose `unstable__cache` API for SSR ([9300036](https://github.com/sanity-io/visual-editing/commit/9300036adcdb6a7de60cfafaab58fed67c558200))

### Bug Fixes

- **deps:** upgrade `@sanity/pkg-utils` ([9236c86](https://github.com/sanity-io/visual-editing/commit/9236c86fd37a2e4dff4d5a8142846fc2a96bc538))
- update live queries whenever adding a new query ([fafb057](https://github.com/sanity-io/visual-editing/commit/fafb057c5dcd73fc08b30ae7e80ccf57be26e301))

## [0.2.1-pink-lizard](https://github.com/sanity-io/visual-editing/compare/core-loader-v0.2.0-pink-lizard...core-loader-v0.2.1-pink-lizard) (2023-10-24)

### Bug Fixes

- temp disable minify for debugging ([93265ae](https://github.com/sanity-io/visual-editing/commit/93265ae870ec204a2753665a3e435a573ab5d862))

## [0.2.0-pink-lizard](https://github.com/sanity-io/visual-editing/compare/core-loader-v0.1.8-pink-lizard...core-loader-v0.2.0-pink-lizard) (2023-10-24)

### Features

- enable warp speed editing ([#181](https://github.com/sanity-io/visual-editing/issues/181)) ([6438f25](https://github.com/sanity-io/visual-editing/commit/6438f25d1421268fbf269ae8bc95f624e363be24))

### Bug Fixes

- channels improvements ([#180](https://github.com/sanity-io/visual-editing/issues/180)) ([182cb48](https://github.com/sanity-io/visual-editing/commit/182cb489efb6e5413303fa60d33e8b6c012a0cd3))

## [0.1.8-pink-lizard](https://github.com/sanity-io/visual-editing/compare/core-loader-v0.1.7-pink-lizard...core-loader-v0.1.8-pink-lizard) (2023-10-23)

### Bug Fixes

- disable minification to ease debugging ([666f8e0](https://github.com/sanity-io/visual-editing/commit/666f8e07565a566291c7a19b7dfe65a12aed49a5))
- track studio origin ([209d5f2](https://github.com/sanity-io/visual-editing/commit/209d5f24a38c9dbbe21c882043bcd9ae177321a8))

## [0.1.7-pink-lizard](https://github.com/sanity-io/visual-editing/compare/core-loader-v0.1.6-pink-lizard...core-loader-v0.1.7-pink-lizard) (2023-10-23)

### Bug Fixes

- generate typings from bundled packages ([8201fa7](https://github.com/sanity-io/visual-editing/commit/8201fa7895c8511b44c7a7344d29a183ef2cf87b))

## [0.1.6-pink-lizard](https://github.com/sanity-io/visual-editing/compare/core-loader-v0.1.5-pink-lizard...core-loader-v0.1.6-pink-lizard) (2023-10-23)

### Bug Fixes

- remove debug console loggers ([84f4b1d](https://github.com/sanity-io/visual-editing/commit/84f4b1d06196161e94aa2333fbf5f9cbef0cc51c))

## [0.1.5-pink-lizard](https://github.com/sanity-io/visual-editing/compare/core-loader-v0.1.4-pink-lizard...core-loader-v0.1.5-pink-lizard) (2023-10-23)

### Bug Fixes

- **pink-lizard:** remove unnecessary suffix ([c7409aa](https://github.com/sanity-io/visual-editing/commit/c7409aa698a5f6e332b05537441efd0df8d33b95))

## [0.1.4-pink-lizard.0](https://github.com/sanity-io/visual-editing/compare/core-loader-v0.1.3-pink-lizard.0...core-loader-v0.1.4-pink-lizard.0) (2023-10-19)

### Bug Fixes

- add barebones svelte loader ([d4b9409](https://github.com/sanity-io/visual-editing/commit/d4b9409051823627ffe7aa0693fefdca666bd0d7))

## [0.1.3-pink-lizard.0](https://github.com/sanity-io/visual-editing/compare/core-loader-v0.1.2-pink-lizard.0...core-loader-v0.1.3-pink-lizard.0) (2023-10-19)

### Bug Fixes

- make `withKeyArraySelector` the default ([7985233](https://github.com/sanity-io/visual-editing/commit/79852338036dbbd3ac12723ff00250bf41154bff))

## [0.1.2-pink-lizard.0](https://github.com/sanity-io/visual-editing/compare/core-loader-v0.1.1-pink-lizard.0...core-loader-v0.1.2-pink-lizard.0) (2023-10-19)

### Bug Fixes

- include `CHANGELOG.md` files in private packages ([9967f1c](https://github.com/sanity-io/visual-editing/commit/9967f1c8edca69737842e1807cf8f9e725fbcd07))

## [0.1.1-pink-lizard.0](https://github.com/sanity-io/visual-editing/compare/core-loader-v0.1.0-pink-lizard.0...core-loader-v0.1.1-pink-lizard.0) (2023-10-19)

### Bug Fixes

- allow setting `resultSourceMap` to other options ([0af005f](https://github.com/sanity-io/visual-editing/commit/0af005fdac8693e2e893de80f7f761b13cf068c3))
- **deps:** update dependency @sanity/client to ^6.7.0 ([85d542f](https://github.com/sanity-io/visual-editing/commit/85d542f75888361bebf80ca7c84f6400ae311a63))

## [0.1.0-pink-lizard.0](https://github.com/sanity-io/visual-editing/compare/core-loader-v0.0.1-pink-lizard.0...core-loader-v0.1.0-pink-lizard.0) (2023-10-19)

### Features

- time for `@sanity/nuxt-loader` ([d489596](https://github.com/sanity-io/visual-editing/commit/d489596f2b9df4f14da9f0fddeb5a1c01c346457))

### Bug Fixes

- add `@sanity/client` to peer deps ([acf0bd0](https://github.com/sanity-io/visual-editing/commit/acf0bd09eced687de5ffbc4afa79dee576e1cc72))
- support refresh ([2ef0ac5](https://github.com/sanity-io/visual-editing/commit/2ef0ac5e22d831c35bdc0b42fb25dde537f4114a))
- track if channels are healthy ([4cc24a0](https://github.com/sanity-io/visual-editing/commit/4cc24a08bcfd318f4006d7c8f062d70764e22c65))
