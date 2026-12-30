# Changelog

## 3.3.0

### Minor Changes

- [#3932](https://github.com/sanity-io/visual-editing/pull/3932) [`95d7024`](https://github.com/sanity-io/visual-editing/commit/95d7024904d78ad2206abfc5dbf2c4b264ffc32a) Thanks [@stipsan](https://github.com/stipsan)! - Accept `@sveltejs/kit` 3. The peer dependency is now `2.x || 3.x` (was `2.x`).

### Patch Changes

- [#3932](https://github.com/sanity-io/visual-editing/pull/3932) [`95d7024`](https://github.com/sanity-io/visual-editing/commit/95d7024904d78ad2206abfc5dbf2c4b264ffc32a) Thanks [@stipsan](https://github.com/stipsan)! - Update `fast-deep-equal` to 3.1.5.

- [#3932](https://github.com/sanity-io/visual-editing/pull/3932) [`95d7024`](https://github.com/sanity-io/visual-editing/commit/95d7024904d78ad2206abfc5dbf2c4b264ffc32a) Thanks [@stipsan](https://github.com/stipsan)! - Drop the direct `@sanity/visual-editing-types` dependency. The published declarations no longer import it, and get its types through `@sanity/core-loader`.

- [#3932](https://github.com/sanity-io/visual-editing/pull/3932) [`95d7024`](https://github.com/sanity-io/visual-editing/commit/95d7024904d78ad2206abfc5dbf2c4b264ffc32a) Thanks [@stipsan](https://github.com/stipsan)! - Build the Svelte exports with `@sveltejs/package` 4. Runtime files now live in `dist/src` (`dist-svelte/src` for `@sanity/visual-editing/svelte`) and declarations in `dist/types`, and the package entry points point there. The `Handle` type returned by `handlePreview`, `handleLoadQuery` and `createRequestHandler` now resolves with both SvelteKit 2 and 3.

## 3.2.4

### Patch Changes

- [#3914](https://github.com/sanity-io/visual-editing/pull/3914) [`63ca036`](https://github.com/sanity-io/visual-editing/commit/63ca036268c00fd890c954edb74d16f984abcdeb) Thanks [@stipsan](https://github.com/stipsan)! - Update `@sanity/client` to `^8.18.0`.

- [#3914](https://github.com/sanity-io/visual-editing/pull/3914) [`63ca036`](https://github.com/sanity-io/visual-editing/commit/63ca036268c00fd890c954edb74d16f984abcdeb) Thanks [@stipsan](https://github.com/stipsan)! - Declare `@sanity/visual-editing-types` as a dependency. The published type declarations import from it, so strict package managers couldn't resolve the client type accepted by `setServerClient`.
- Updated dependencies [[`63ca036`](https://github.com/sanity-io/visual-editing/commit/63ca036268c00fd890c954edb74d16f984abcdeb), [`73eb532`](https://github.com/sanity-io/visual-editing/commit/73eb5323aa4c8c69d1387032407b1ee7a0b662e0)]:
  - @sanity/core-loader@2.3.2

## 3.2.3

No changes in this release.

## 3.2.2

### Patch Changes

- Updated dependencies [[`ebc5c53`](https://github.com/sanity-io/visual-editing/commit/ebc5c5356d4bf2db08d8b221aec27219a7069187)]:
  - @sanity/core-loader@2.3.1

## 3.2.1

### Patch Changes

- [#3771](https://github.com/sanity-io/visual-editing/pull/3771) [`07f2d7a`](https://github.com/sanity-io/visual-editing/commit/07f2d7a7d6541d6768184fe2a0ee99f064461b9e) Thanks [@stipsan](https://github.com/stipsan)! - Ship TypeScript declarations for `@sanity/svelte-loader` and `@sanity/visual-editing/svelte` again. Since the switch to `@sanity/tsconfig` (which enables `noEmitOnError`), `svelte-package` silently emitted no `.d.ts` files, so imports such as `import type {LoaderLocals} from '@sanity/svelte-loader'` failed with "Could not find a declaration file for module".

## 3.2.0

### Minor Changes

- [#3756](https://github.com/sanity-io/visual-editing/pull/3756) [`d3ec726`](https://github.com/sanity-io/visual-editing/commit/d3ec7262719af2509f882a9e68a396ea4ecdf4a1) Thanks [@stipsan](https://github.com/stipsan)! - feat: infer types from branded `.groq` queries in `loadQuery` and `useQuery`

  Your `+page.server.ts` and `+page.svelte` can stop repeating themselves. `loadQuery` and `useQuery`, including its `{query, params, options}` form, now read the result and params types straight off a branded query, like the default export of a `.groq` file imported through [`@sanity-labs/groq-content-mapper`](https://github.com/sanity-labs/groq-content-mapper).

  Before:

  ```ts
  const initial = await loadQuery<PostQueryResult>(postQuery, {slug})
  const q = useQuery<PostQueryResult>({query: postQuery, params: {slug}, options: {initial}})
  ```

  After:

  ```ts
  import postQuery from './post.groq' with {type: 'text'}

  const initial = await loadQuery(postQuery, {slug})
  const q = useQuery({query: postQuery, params: {slug}, options: {initial}})
  //    ^? Readable<{data: PostQueryResult, ...}>, with `slug` required and checked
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
          // "schemas": [{"include": "src/lib/queries/shop", "schema": "./shop.json"}], // only when querying more than one project or dataset
        },
      },
    ],
  }
  ```

  Reading the brand is experimental, as it is in `@sanity/client`, and needs `@sanity/client@^8.11.0`, which is now the minimum. Plain strings, `defineQuery`, `SanityQueries` registrations, `initial`-driven inference and explicit generics type exactly as before, and an explicit generic still wins over the brand.

### Patch Changes

- Updated dependencies [[`d3ec726`](https://github.com/sanity-io/visual-editing/commit/d3ec7262719af2509f882a9e68a396ea4ecdf4a1), [`c376033`](https://github.com/sanity-io/visual-editing/commit/c3760338c8a6bf3dba2329c33ef44e728110faac), [`6962d15`](https://github.com/sanity-io/visual-editing/commit/6962d155a2a0aaffadf48dca0621f979937c9163)]:
  - @sanity/core-loader@2.3.0

## 3.1.3

### Patch Changes

- [#3619](https://github.com/sanity-io/visual-editing/pull/3619) [`13166c3`](https://github.com/sanity-io/visual-editing/commit/13166c3fec324525bb2e3d3ff699c93abc7562c7) Thanks [@squiggler-app](https://github.com/apps/squiggler-app)! - fix(deps): update dependency @sanity/client to v8

- [#3666](https://github.com/sanity-io/visual-editing/pull/3666) [`e9dd8e3`](https://github.com/sanity-io/visual-editing/commit/e9dd8e3b7cf276b23cb43eb638b2c3eb54c677d0) Thanks [@squiggler-app](https://github.com/apps/squiggler-app)! - fix(deps): update dependency @sanity/client to ^8.5.0
- Updated dependencies [[`13166c3`](https://github.com/sanity-io/visual-editing/commit/13166c3fec324525bb2e3d3ff699c93abc7562c7), [`e9dd8e3`](https://github.com/sanity-io/visual-editing/commit/e9dd8e3b7cf276b23cb43eb638b2c3eb54c677d0)]:
  - @sanity/core-loader@2.2.3

## 3.1.2

### Patch Changes

- Updated dependencies []:
  - @sanity/core-loader@2.2.2

## 3.1.1

### Patch Changes

- Updated dependencies []:
  - @sanity/core-loader@2.2.1

## 3.1.0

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

- Updated dependencies [[`8748e20`](https://github.com/sanity-io/visual-editing/commit/8748e20f7a89635f33c0eba4d79d6987a2a6939d), [`8748e20`](https://github.com/sanity-io/visual-editing/commit/8748e20f7a89635f33c0eba4d79d6987a2a6939d)]:
  - @sanity/core-loader@2.2.0

## 3.0.4

## 3.0.3

## 3.0.2

## 3.0.1

### Patch Changes

- [#3560](https://github.com/sanity-io/visual-editing/pull/3560) [`30ddf14`](https://github.com/sanity-io/visual-editing/commit/30ddf1414558d60f2b1178764f1d952dddc9c4c5) Thanks [@squiggler-app](https://github.com/apps/squiggler-app)! - fix(deps): update dependency @sanity/client to ^7.26.2

- Updated dependencies [[`30ddf14`](https://github.com/sanity-io/visual-editing/commit/30ddf1414558d60f2b1178764f1d952dddc9c4c5), [`46291d1`](https://github.com/sanity-io/visual-editing/commit/46291d1e713233bf5febfc8d082d1d82c2f329a5), [`6e88ecc`](https://github.com/sanity-io/visual-editing/commit/6e88ecc8ba5ff771d82a5359087c18c38fa07493), [`af1c91e`](https://github.com/sanity-io/visual-editing/commit/af1c91e998a18fc591e2ed1a6331807e26ee7f62)]:
  - @sanity/core-loader@2.1.4

## 3.0.0

### Patch Changes

- Updated dependencies [[`957dcf6`](https://github.com/sanity-io/visual-editing/commit/957dcf6d43eb2179b365273241ce866bf1ab28c7), [`b6ced53`](https://github.com/sanity-io/visual-editing/commit/b6ced53e2a64b8f16ca9807023929af4f589d488)]:
  - @sanity/visual-editing@6.0.0
  - @sanity/core-loader@2.1.3

## 2.1.4

### Patch Changes

- [#3548](https://github.com/sanity-io/visual-editing/pull/3548) [`e98a4a2`](https://github.com/sanity-io/visual-editing/commit/e98a4a2d4868b298f3d50eb92cbb848d15ba2225) Thanks [@stipsan](https://github.com/stipsan)! - fix(deps): bump shared dependencies to latest (sanity ^6.6.0, react ^19.2.8, typescript 6.0.3, @sanity/pkg-utils ^11.0.13, styled-components ^6.4.4)

- Updated dependencies [[`e98a4a2`](https://github.com/sanity-io/visual-editing/commit/e98a4a2d4868b298f3d50eb92cbb848d15ba2225)]:
  - @sanity/core-loader@2.1.2

## 2.1.3

## 2.1.2

## 2.1.1

### Patch Changes

- Updated dependencies []:
  - @sanity/core-loader@2.1.1

## 2.1.0

### Minor Changes

- [#3500](https://github.com/sanity-io/visual-editing/pull/3500) [`12a7ed2`](https://github.com/sanity-io/visual-editing/commit/12a7ed2c7f8aefefc1a527ed584bcc73393881c6) Thanks [@pedrobonamin](https://github.com/pedrobonamin)! - Pass editing variants through loaders and visual editing alongside perspective.

### Patch Changes

- Updated dependencies [[`12a7ed2`](https://github.com/sanity-io/visual-editing/commit/12a7ed2c7f8aefefc1a527ed584bcc73393881c6)]:
  - @sanity/core-loader@2.1.0

## 2.0.28

## 2.0.27

### Patch Changes

- Updated dependencies []:
  - @sanity/core-loader@2.0.14

## 2.0.26

### Patch Changes

- [#3477](https://github.com/sanity-io/visual-editing/pull/3477) [`0332f7f`](https://github.com/sanity-io/visual-editing/commit/0332f7faba74f349c7b3ce6ea8270350469307de) Thanks [@renovate](https://github.com/apps/renovate)! - fix(deps): update dependency @sanity/client to ^7.23.0

- Updated dependencies [[`0332f7f`](https://github.com/sanity-io/visual-editing/commit/0332f7faba74f349c7b3ce6ea8270350469307de), [`ae57240`](https://github.com/sanity-io/visual-editing/commit/ae57240927e2d2d1a51e4d6bd6a15e0620398fe1)]:
  - @sanity/core-loader@2.0.13

## 2.0.25

## 2.0.24

### Patch Changes

- [#3452](https://github.com/sanity-io/visual-editing/pull/3452) [`3554859`](https://github.com/sanity-io/visual-editing/commit/3554859a38fcd5f8966ca80979ef1cbb3b7dc80f) Thanks [@renovate](https://github.com/apps/renovate)! - fix(deps): update dependency @sanity/client to ^7.22.1

- Updated dependencies [[`159968b`](https://github.com/sanity-io/visual-editing/commit/159968bdfbb9c040c8202faaaa26efbc0a1e0b04), [`3554859`](https://github.com/sanity-io/visual-editing/commit/3554859a38fcd5f8966ca80979ef1cbb3b7dc80f)]:
  - @sanity/core-loader@2.0.12

## 2.0.23

### Patch Changes

- Updated dependencies [[`5772cca`](https://github.com/sanity-io/visual-editing/commit/5772ccac5b165e6c3aff1b127b0b0419588e5197)]:
  - @sanity/core-loader@2.0.11
  - @sanity/visual-editing@5.4.2

## 2.0.22

### Patch Changes

- Updated dependencies [[`93a955c`](https://github.com/sanity-io/visual-editing/commit/93a955cf46411c04e8f3ab3d4f0ceb6539d1639c), [`4b9f4e0`](https://github.com/sanity-io/visual-editing/commit/4b9f4e02c923d0139b90c82fff79483e71c6ff7b), [`4b9f4e0`](https://github.com/sanity-io/visual-editing/commit/4b9f4e02c923d0139b90c82fff79483e71c6ff7b)]:
  - @sanity/visual-editing@5.4.1
  - @sanity/core-loader@2.0.10

## 2.0.21

### Patch Changes

- Updated dependencies [[`05151f6`](https://github.com/sanity-io/visual-editing/commit/05151f66240c847fecbded28970ce5ca8650a034)]:
  - @sanity/visual-editing@5.4.0

## 2.0.20

### Patch Changes

- Updated dependencies []:
  - @sanity/visual-editing@5.3.6

## 2.0.19

### Patch Changes

- [`82a9bc1`](https://github.com/sanity-io/visual-editing/commit/82a9bc1e5179ac7c7e4a878cbe0339362dd22e06) Thanks [@stipsan](https://github.com/stipsan)! - Update Sanity dependency ranges.

- Updated dependencies [[`82a9bc1`](https://github.com/sanity-io/visual-editing/commit/82a9bc1e5179ac7c7e4a878cbe0339362dd22e06)]:
  - @sanity/core-loader@2.0.9
  - @sanity/visual-editing@5.3.5

## 2.0.18

### Patch Changes

- [#3386](https://github.com/sanity-io/visual-editing/pull/3386) [`2b09955`](https://github.com/sanity-io/visual-editing/commit/2b09955d5dc783d861f256d6728e1be4ebcf8729) Thanks [@copilot-swe-agent](https://github.com/apps/copilot-swe-agent)! - fix(deps): update @sanity/client to ^7.21.0

- Updated dependencies [[`2b09955`](https://github.com/sanity-io/visual-editing/commit/2b09955d5dc783d861f256d6728e1be4ebcf8729)]:
  - @sanity/visual-editing@5.3.4
  - @sanity/core-loader@2.0.8

## [2.0.17](https://github.com/sanity-io/visual-editing/compare/svelte-loader-v2.0.16...svelte-loader-v2.0.17) (2026-03-25)

### Dependencies

- The following workspace dependencies were updated
  - devDependencies
    - @sanity/visual-editing bumped to 5.3.3
  - peerDependencies
    - @sanity/visual-editing bumped to 5.3.3

## [2.0.16](https://github.com/sanity-io/visual-editing/compare/svelte-loader-v2.0.15...svelte-loader-v2.0.16) (2026-03-25)

### Dependencies

- The following workspace dependencies were updated
  - devDependencies
    - @sanity/visual-editing bumped to 5.3.2
  - peerDependencies
    - @sanity/visual-editing bumped to 5.3.2

## [2.0.15](https://github.com/sanity-io/visual-editing/compare/svelte-loader-v2.0.14...svelte-loader-v2.0.15) (2026-03-19)

### Bug Fixes

- **deps:** upgrade `@sanity/client` to v7.18.0 ([f8bbe8e](https://github.com/sanity-io/visual-editing/commit/f8bbe8e70003f8bbf93a33f8355381d488b9f8db))

### Dependencies

- The following workspace dependencies were updated
  - dependencies
    - @sanity/core-loader bumped to 2.0.7
  - devDependencies
    - @sanity/visual-editing bumped to 5.3.1
  - peerDependencies
    - @sanity/visual-editing bumped to 5.3.1

## [2.0.14](https://github.com/sanity-io/visual-editing/compare/svelte-loader-v2.0.13...svelte-loader-v2.0.14) (2026-03-06)

### Dependencies

- The following workspace dependencies were updated
  - devDependencies
    - @sanity/visual-editing bumped to 5.3.0
  - peerDependencies
    - @sanity/visual-editing bumped to 5.3.0

## [2.0.13](https://github.com/sanity-io/visual-editing/compare/svelte-loader-v2.0.12...svelte-loader-v2.0.13) (2026-02-06)

### Dependencies

- The following workspace dependencies were updated
  - devDependencies
    - @sanity/visual-editing bumped to 5.2.1
  - peerDependencies
    - @sanity/visual-editing bumped to 5.2.1

## [2.0.12](https://github.com/sanity-io/visual-editing/compare/svelte-loader-v2.0.11...svelte-loader-v2.0.12) (2026-02-06)

### Dependencies

- The following workspace dependencies were updated
  - devDependencies
    - @sanity/visual-editing bumped to 5.2.0
  - peerDependencies
    - @sanity/visual-editing bumped to 5.2.0

## [2.0.11](https://github.com/sanity-io/visual-editing/compare/svelte-loader-v2.0.10...svelte-loader-v2.0.11) (2026-02-03)

### Bug Fixes

- **deps:** update non-major ([bce7118](https://github.com/sanity-io/visual-editing/commit/bce71184463bc8fc8e5e55d14db660c3eb5fb35f))

### Dependencies

- The following workspace dependencies were updated
  - dependencies
    - @sanity/core-loader bumped to 2.0.6
  - devDependencies
    - @sanity/visual-editing bumped to 5.1.2
  - peerDependencies
    - @sanity/visual-editing bumped to 5.1.2

## [2.0.10](https://github.com/sanity-io/visual-editing/compare/svelte-loader-v2.0.9...svelte-loader-v2.0.10) (2026-01-23)

### Dependencies

- The following workspace dependencies were updated
  - devDependencies
    - @sanity/visual-editing bumped to 5.1.1
  - peerDependencies
    - @sanity/visual-editing bumped to 5.1.1

## [2.0.9](https://github.com/sanity-io/visual-editing/compare/svelte-loader-v2.0.8...svelte-loader-v2.0.9) (2026-01-13)

### Dependencies

- The following workspace dependencies were updated
  - devDependencies
    - @sanity/visual-editing bumped to 5.1.0
  - peerDependencies
    - @sanity/visual-editing bumped to 5.1.0

## [2.0.8](https://github.com/sanity-io/visual-editing/compare/svelte-loader-v2.0.7...svelte-loader-v2.0.8) (2025-12-31)

### Bug Fixes

- replace some `catalog:` prefixes with regular semver ([0f7fe31](https://github.com/sanity-io/visual-editing/commit/0f7fe31b1a889cb6f07f5bc4626df726a7ae7e43))

### Dependencies

- The following workspace dependencies were updated
  - dependencies
    - @sanity/core-loader bumped to 2.0.5
  - devDependencies
    - @sanity/visual-editing bumped to 5.0.4
  - peerDependencies
    - @sanity/visual-editing bumped to 5.0.4

## [2.0.7](https://github.com/sanity-io/visual-editing/compare/svelte-loader-v2.0.6...svelte-loader-v2.0.7) (2025-12-17)

### Bug Fixes

- use `@sanity/tsconfig` and upgrade `@sanity/pkg-utils` ([#3318](https://github.com/sanity-io/visual-editing/issues/3318)) ([e624b3b](https://github.com/sanity-io/visual-editing/commit/e624b3b9000c881b8a5834ea7c2258f3acda943f))

### Dependencies

- The following workspace dependencies were updated
  - dependencies
    - @sanity/core-loader bumped to 2.0.4
  - devDependencies
    - @sanity/visual-editing bumped to 5.0.3
  - peerDependencies
    - @sanity/visual-editing bumped to 5.0.3

## [2.0.6](https://github.com/sanity-io/visual-editing/compare/svelte-loader-v2.0.5...svelte-loader-v2.0.6) (2025-12-17)

### Dependencies

- The following workspace dependencies were updated
  - dependencies
    - @sanity/core-loader bumped to 2.0.3
  - devDependencies
    - @sanity/visual-editing bumped to 5.0.2
  - peerDependencies
    - @sanity/visual-editing bumped to 5.0.2

## [2.0.5](https://github.com/sanity-io/visual-editing/compare/svelte-loader-v2.0.4...svelte-loader-v2.0.5) (2025-12-16)

### Dependencies

- The following workspace dependencies were updated
  - dependencies
    - @sanity/core-loader bumped to 2.0.2
  - devDependencies
    - @sanity/visual-editing bumped to 5.0.1
  - peerDependencies
    - @sanity/visual-editing bumped to 5.0.1

## [2.0.4](https://github.com/sanity-io/visual-editing/compare/svelte-loader-v2.0.3...svelte-loader-v2.0.4) (2025-12-16)

### Dependencies

- The following workspace dependencies were updated
  - dependencies
    - @sanity/core-loader bumped to 2.0.1
  - devDependencies
    - @sanity/visual-editing bumped to 5.0.0
  - peerDependencies
    - @sanity/visual-editing bumped to 5.0.0

## [2.0.3](https://github.com/sanity-io/visual-editing/compare/svelte-loader-v2.0.2...svelte-loader-v2.0.3) (2025-12-10)

### Dependencies

- The following workspace dependencies were updated
  - devDependencies
    - @sanity/visual-editing bumped to 4.0.3
  - peerDependencies
    - @sanity/visual-editing bumped to 4.0.3

## [2.0.2](https://github.com/sanity-io/visual-editing/compare/svelte-loader-v2.0.1...svelte-loader-v2.0.2) (2025-11-21)

### Dependencies

- The following workspace dependencies were updated
  - devDependencies
    - @sanity/visual-editing bumped to 4.0.2
  - peerDependencies
    - @sanity/visual-editing bumped to 4.0.2

## [2.0.1](https://github.com/sanity-io/visual-editing/compare/svelte-loader-v2.0.0...svelte-loader-v2.0.1) (2025-11-20)

### Dependencies

- The following workspace dependencies were updated
  - devDependencies
    - @sanity/visual-editing bumped to 4.0.1
  - peerDependencies
    - @sanity/visual-editing bumped to 4.0.1

## [2.0.0](https://github.com/sanity-io/visual-editing/compare/svelte-loader-v1.13.57...svelte-loader-v2.0.0) (2025-10-26)

### ⚠ BREAKING CHANGES

- @sanity/core-loader bumped to 2.0.0

### Bug Fixes

- @sanity/core-loader bumped to 2.0.0 ([e762ade](https://github.com/sanity-io/visual-editing/commit/e762adeca00e3416a5b81b19d3e12c577176a4b2))

### Dependencies

- The following workspace dependencies were updated
  - dependencies
    - @sanity/core-loader bumped to 2.0.0
  - devDependencies
    - @sanity/visual-editing bumped to 4.0.0
  - peerDependencies
    - @sanity/visual-editing bumped to 4.0.0

## [1.13.57](https://github.com/sanity-io/visual-editing/compare/svelte-loader-v1.13.56...svelte-loader-v1.13.57) (2025-10-20)

### Dependencies

- The following workspace dependencies were updated
  - devDependencies
    - @sanity/visual-editing bumped to 3.2.4
  - peerDependencies
    - @sanity/visual-editing bumped to 3.2.4

## [1.13.56](https://github.com/sanity-io/visual-editing/compare/svelte-loader-v1.13.55...svelte-loader-v1.13.56) (2025-10-16)

### Dependencies

- The following workspace dependencies were updated
  - devDependencies
    - @sanity/visual-editing bumped to 3.2.3
  - peerDependencies
    - @sanity/visual-editing bumped to 3.2.3

## [1.13.55](https://github.com/sanity-io/visual-editing/compare/svelte-loader-v1.13.54...svelte-loader-v1.13.55) (2025-10-16)

### Dependencies

- The following workspace dependencies were updated
  - dependencies
    - @sanity/core-loader bumped to 1.8.21
  - devDependencies
    - @sanity/visual-editing bumped to 3.2.2
  - peerDependencies
    - @sanity/visual-editing bumped to 3.2.2

## [1.13.54](https://github.com/sanity-io/visual-editing/compare/svelte-loader-v1.13.53...svelte-loader-v1.13.54) (2025-10-16)

### Dependencies

- The following workspace dependencies were updated
  - dependencies
    - @sanity/core-loader bumped to 1.8.20
  - devDependencies
    - @sanity/visual-editing bumped to 3.2.1
  - peerDependencies
    - @sanity/visual-editing bumped to 3.2.1

## [1.13.53](https://github.com/sanity-io/visual-editing/compare/svelte-loader-v1.13.52...svelte-loader-v1.13.53) (2025-10-15)

### Dependencies

- The following workspace dependencies were updated
  - dependencies
    - @sanity/core-loader bumped to 1.8.19
  - devDependencies
    - @sanity/visual-editing bumped to 3.2.0
  - peerDependencies
    - @sanity/visual-editing bumped to 3.2.0

## [1.13.52](https://github.com/sanity-io/visual-editing/compare/svelte-loader-v1.13.51...svelte-loader-v1.13.52) (2025-10-15)

### Dependencies

- The following workspace dependencies were updated
  - devDependencies
    - @sanity/visual-editing bumped to 3.1.0
  - peerDependencies
    - @sanity/visual-editing bumped to 3.1.0

## [1.13.51](https://github.com/sanity-io/visual-editing/compare/svelte-loader-v1.13.50...svelte-loader-v1.13.51) (2025-09-09)

### Dependencies

- The following workspace dependencies were updated
  - devDependencies
    - @sanity/visual-editing bumped to 3.0.5
  - peerDependencies
    - @sanity/visual-editing bumped to 3.0.5

## [1.13.50](https://github.com/sanity-io/visual-editing/compare/svelte-loader-v1.13.49...svelte-loader-v1.13.50) (2025-09-05)

### Dependencies

- The following workspace dependencies were updated
  - dependencies
    - @sanity/core-loader bumped to 1.8.18
  - devDependencies
    - @sanity/visual-editing bumped to 3.0.4
  - peerDependencies
    - @sanity/visual-editing bumped to 3.0.4

## [1.13.49](https://github.com/sanity-io/visual-editing/compare/svelte-loader-v1.13.48...svelte-loader-v1.13.49) (2025-08-15)

### Dependencies

- The following workspace dependencies were updated
  - devDependencies
    - @sanity/visual-editing bumped to 3.0.3
  - peerDependencies
    - @sanity/visual-editing bumped to 3.0.3

## [1.13.48](https://github.com/sanity-io/visual-editing/compare/svelte-loader-v1.13.47...svelte-loader-v1.13.48) (2025-08-05)

### Dependencies

- The following workspace dependencies were updated
  - dependencies
    - @sanity/core-loader bumped to 1.8.17
  - devDependencies
    - @sanity/visual-editing bumped to 3.0.2
  - peerDependencies
    - @sanity/visual-editing bumped to 3.0.2

## [1.13.47](https://github.com/sanity-io/visual-editing/compare/svelte-loader-v1.13.46...svelte-loader-v1.13.47) (2025-08-01)

### Dependencies

- The following workspace dependencies were updated
  - dependencies
    - @sanity/core-loader bumped to 1.8.16
  - devDependencies
    - @sanity/visual-editing bumped to 3.0.1
  - peerDependencies
    - @sanity/visual-editing bumped to 3.0.1

## [1.13.46](https://github.com/sanity-io/visual-editing/compare/svelte-loader-v1.13.45...svelte-loader-v1.13.46) (2025-07-24)

### Dependencies

- The following workspace dependencies were updated
  - dependencies
    - @sanity/core-loader bumped to 1.8.15
  - devDependencies
    - @sanity/visual-editing bumped to 3.0.0
  - peerDependencies
    - @sanity/visual-editing bumped to 3.0.0

## [1.13.45](https://github.com/sanity-io/visual-editing/compare/svelte-loader-v1.13.44...svelte-loader-v1.13.45) (2025-07-21)

### Bug Fixes

- **deps:** update dependency @sanity/pkg-utils to v7 ([#3125](https://github.com/sanity-io/visual-editing/issues/3125)) ([58d123b](https://github.com/sanity-io/visual-editing/commit/58d123bace5c58f634f239bea88e1d975ec5c963))

### Dependencies

- The following workspace dependencies were updated
  - dependencies
    - @sanity/core-loader bumped to 1.8.14
  - devDependencies
    - @sanity/visual-editing bumped to 2.15.4
  - peerDependencies
    - @sanity/visual-editing bumped to 2.15.4

## [1.13.44](https://github.com/sanity-io/visual-editing/compare/svelte-loader-v1.13.43...svelte-loader-v1.13.44) (2025-07-17)

### Bug Fixes

- **deps:** update dependency @sanity/client to ^7.8.0 ([95f2802](https://github.com/sanity-io/visual-editing/commit/95f2802ab1220a55eebd8816098fe6ae80982370))

### Dependencies

- The following workspace dependencies were updated
  - dependencies
    - @sanity/core-loader bumped to 1.8.13
  - devDependencies
    - @sanity/visual-editing bumped to 2.15.3
  - peerDependencies
    - @sanity/visual-editing bumped to 2.15.3

## [1.13.43](https://github.com/sanity-io/visual-editing/compare/svelte-loader-v1.13.42...svelte-loader-v1.13.43) (2025-07-11)

### Dependencies

- The following workspace dependencies were updated
  - dependencies
    - @sanity/core-loader bumped to 1.8.12
  - devDependencies
    - @sanity/visual-editing bumped to 2.15.2
  - peerDependencies
    - @sanity/visual-editing bumped to 2.15.2

## [1.13.42](https://github.com/sanity-io/visual-editing/compare/svelte-loader-v1.13.41...svelte-loader-v1.13.42) (2025-07-10)

### Bug Fixes

- **deps:** update dependency @sanity/client to v7.6.0 ([#3020](https://github.com/sanity-io/visual-editing/issues/3020)) ([039b859](https://github.com/sanity-io/visual-editing/commit/039b859f2190453e2d7530f2f9c99ba1209e4808))
- **deps:** Update dependency @sanity/visual-editing to v2.15.0 ([#3021](https://github.com/sanity-io/visual-editing/issues/3021)) ([1e93df5](https://github.com/sanity-io/visual-editing/commit/1e93df5c89be5e57aca4154192c8c0208941bc8c))

### Dependencies

- The following workspace dependencies were updated
  - dependencies
    - @sanity/core-loader bumped to 1.8.11
  - devDependencies
    - @sanity/visual-editing bumped to 2.15.1
  - peerDependencies
    - @sanity/visual-editing bumped from 2.15.0 to 2.15.1

## [1.13.41](https://github.com/sanity-io/visual-editing/compare/svelte-loader-v1.13.40...svelte-loader-v1.13.41) (2025-05-29)

### Dependencies

- The following workspace dependencies were updated
  - dependencies
    - @sanity/core-loader bumped to 1.8.10
  - devDependencies
    - @sanity/visual-editing bumped to 2.15.0
  - peerDependencies
    - @sanity/visual-editing bumped from 2.x to 2.15.0

## [1.13.40](https://github.com/sanity-io/visual-editing/compare/svelte-loader-v1.13.39...svelte-loader-v1.13.40) (2025-05-23)

### Dependencies

- The following workspace dependencies were updated
  - devDependencies
    - @sanity/visual-editing bumped to 2.14.0
  - peerDependencies
    - @sanity/visual-editing bumped from 2.x to 2.14.0

## [1.13.39](https://github.com/sanity-io/visual-editing/compare/svelte-loader-v1.13.38...svelte-loader-v1.13.39) (2025-05-21)

### Dependencies

- The following workspace dependencies were updated
  - dependencies
    - @sanity/core-loader bumped to 1.8.9
  - devDependencies
    - @sanity/visual-editing bumped to 2.13.22
  - peerDependencies
    - @sanity/visual-editing bumped from 2.x to 2.13.22

## [1.13.38](https://github.com/sanity-io/visual-editing/compare/svelte-loader-v1.13.37...svelte-loader-v1.13.38) (2025-05-07)

### Bug Fixes

- **deps:** update dependency @sanity/client to v7.1.0 ([#2984](https://github.com/sanity-io/visual-editing/issues/2984)) ([a9f8b89](https://github.com/sanity-io/visual-editing/commit/a9f8b898e4d6d6556336e69c3916ec06456db1f9))

### Dependencies

- The following workspace dependencies were updated
  - dependencies
    - @sanity/core-loader bumped to 1.8.8
  - devDependencies
    - @sanity/visual-editing bumped to 2.13.21
  - peerDependencies
    - @sanity/visual-editing bumped from 2.x to 2.13.21

## [1.13.37](https://github.com/sanity-io/visual-editing/compare/svelte-loader-v1.13.36...svelte-loader-v1.13.37) (2025-04-30)

### Dependencies

- The following workspace dependencies were updated
  - dependencies
    - @sanity/core-loader bumped to 1.8.7
  - devDependencies
    - @sanity/visual-editing bumped to 2.13.20
  - peerDependencies
    - @sanity/visual-editing bumped from 2.x to 2.13.20

## [1.13.36](https://github.com/sanity-io/visual-editing/compare/svelte-loader-v1.13.35...svelte-loader-v1.13.36) (2025-04-30)

### Bug Fixes

- **deps:** update dependency @sanity/client to v7 ([#2964](https://github.com/sanity-io/visual-editing/issues/2964)) ([473f7ed](https://github.com/sanity-io/visual-editing/commit/473f7edc872a6bc926dcbc7ecbb355fb7fa23229))

### Dependencies

- The following workspace dependencies were updated
  - dependencies
    - @sanity/core-loader bumped to 1.8.6
  - devDependencies
    - @sanity/visual-editing bumped to 2.13.19
  - peerDependencies
    - @sanity/visual-editing bumped from 2.x to 2.13.19

## [1.13.35](https://github.com/sanity-io/visual-editing/compare/svelte-loader-v1.13.34...svelte-loader-v1.13.35) (2025-04-11)

### Bug Fixes

- **deps:** update dependency @sanity/client to ^6.29.0 ([2a8ff1e](https://github.com/sanity-io/visual-editing/commit/2a8ff1e9369b8a27bb3c122d5f5f9046be43c5a1))

### Dependencies

- The following workspace dependencies were updated
  - dependencies
    - @sanity/core-loader bumped to 1.8.5
  - devDependencies
    - @sanity/visual-editing bumped to 2.13.18
  - peerDependencies
    - @sanity/visual-editing bumped from 2.x to 2.13.18

## [1.13.34](https://github.com/sanity-io/visual-editing/compare/svelte-loader-v1.13.33...svelte-loader-v1.13.34) (2025-04-10)

### Dependencies

- The following workspace dependencies were updated
  - dependencies
    - @sanity/core-loader bumped to 1.8.4

## [1.13.33](https://github.com/sanity-io/visual-editing/compare/svelte-loader-v1.13.32...svelte-loader-v1.13.33) (2025-04-10)

### Dependencies

- The following workspace dependencies were updated
  - dependencies
    - @sanity/core-loader bumped to 1.8.3
  - devDependencies
    - @sanity/visual-editing bumped to 2.13.17
  - peerDependencies
    - @sanity/visual-editing bumped from 2.x to 2.13.17

## [1.13.32](https://github.com/sanity-io/visual-editing/compare/svelte-loader-v1.13.31...svelte-loader-v1.13.32) (2025-04-10)

### Dependencies

- The following workspace dependencies were updated
  - dependencies
    - @sanity/core-loader bumped to 1.8.2
  - devDependencies
    - @sanity/visual-editing bumped to 2.13.16
  - peerDependencies
    - @sanity/visual-editing bumped from 2.x to 2.13.16

## [1.13.31](https://github.com/sanity-io/visual-editing/compare/svelte-loader-v1.13.30...svelte-loader-v1.13.31) (2025-04-01)

### Bug Fixes

- **deps:** update dependency @sanity/client to ^6.28.4 ([#2884](https://github.com/sanity-io/visual-editing/issues/2884)) ([be6dca0](https://github.com/sanity-io/visual-editing/commit/be6dca0867a2f47abccb0cec837968362f7130f5))

### Dependencies

- The following workspace dependencies were updated
  - dependencies
    - @sanity/core-loader bumped to 1.8.1
  - devDependencies
    - @sanity/visual-editing bumped to 2.13.15
  - peerDependencies
    - @sanity/visual-editing bumped from 2.x to 2.13.15

## [1.13.30](https://github.com/sanity-io/visual-editing/compare/svelte-loader-v1.13.29...svelte-loader-v1.13.30) (2025-03-24)

### Dependencies

- The following workspace dependencies were updated
  - dependencies
    - @sanity/core-loader bumped to 1.8.0
  - devDependencies
    - @sanity/visual-editing bumped to 2.13.14
  - peerDependencies
    - @sanity/visual-editing bumped from 2.x to 2.13.14

## [1.13.29](https://github.com/sanity-io/visual-editing/compare/svelte-loader-v1.13.28...svelte-loader-v1.13.29) (2025-03-21)

### Dependencies

- The following workspace dependencies were updated
  - dependencies
    - @sanity/core-loader bumped to 1.7.42
  - devDependencies
    - @sanity/visual-editing bumped to 2.13.13
  - peerDependencies
    - @sanity/visual-editing bumped from 2.x to 2.13.13

## [1.13.28](https://github.com/sanity-io/visual-editing/compare/svelte-loader-v1.13.27...svelte-loader-v1.13.28) (2025-03-17)

### Dependencies

- The following workspace dependencies were updated
  - dependencies
    - @sanity/core-loader bumped to 1.7.41
  - devDependencies
    - @sanity/visual-editing bumped to 2.13.12
  - peerDependencies
    - @sanity/visual-editing bumped from 2.x to 2.13.12

## [1.13.27](https://github.com/sanity-io/visual-editing/compare/svelte-loader-v1.13.26...svelte-loader-v1.13.27) (2025-03-14)

### Dependencies

- The following workspace dependencies were updated
  - dependencies
    - @sanity/core-loader bumped to 1.7.40
  - devDependencies
    - @sanity/visual-editing bumped to 2.13.11
  - peerDependencies
    - @sanity/visual-editing bumped from 2.x to 2.13.11

## [1.13.26](https://github.com/sanity-io/visual-editing/compare/svelte-loader-v1.13.25...svelte-loader-v1.13.26) (2025-03-13)

### Dependencies

- The following workspace dependencies were updated
  - devDependencies
    - @sanity/visual-editing bumped to 2.13.10
  - peerDependencies
    - @sanity/visual-editing bumped from 2.x to 2.13.10

## [1.13.25](https://github.com/sanity-io/visual-editing/compare/svelte-loader-v1.13.24...svelte-loader-v1.13.25) (2025-03-12)

### Dependencies

- The following workspace dependencies were updated
  - devDependencies
    - @sanity/visual-editing bumped to 2.13.9
  - peerDependencies
    - @sanity/visual-editing bumped from 2.x to 2.13.9

## [1.13.24](https://github.com/sanity-io/visual-editing/compare/svelte-loader-v1.13.23...svelte-loader-v1.13.24) (2025-03-12)

### Bug Fixes

- **deps:** update dependency @sanity/client to ^6.28.2 ([#2779](https://github.com/sanity-io/visual-editing/issues/2779)) ([6336984](https://github.com/sanity-io/visual-editing/commit/63369840603698bace92a6b317b830461f65e3ff))
- **deps:** update dependency @sanity/client to ^6.28.3 ([#2808](https://github.com/sanity-io/visual-editing/issues/2808)) ([a2f657d](https://github.com/sanity-io/visual-editing/commit/a2f657dd8a3b63a229492eb5790932da7cacace5))

### Dependencies

- The following workspace dependencies were updated
  - dependencies
    - @sanity/core-loader bumped to 1.7.39
  - devDependencies
    - @sanity/visual-editing bumped to 2.13.8
  - peerDependencies
    - @sanity/visual-editing bumped from 2.x to 2.13.8

## [1.13.23](https://github.com/sanity-io/visual-editing/compare/svelte-loader-v1.13.22...svelte-loader-v1.13.23) (2025-03-03)

### Dependencies

- The following workspace dependencies were updated
  - dependencies
    - @sanity/core-loader bumped to 1.7.38
  - devDependencies
    - @sanity/visual-editing bumped to 2.13.7
  - peerDependencies
    - @sanity/visual-editing bumped from 2.x to 2.13.7

## [1.13.22](https://github.com/sanity-io/visual-editing/compare/svelte-loader-v1.13.21...svelte-loader-v1.13.22) (2025-02-24)

### Dependencies

- The following workspace dependencies were updated
  - dependencies
    - @sanity/core-loader bumped to 1.7.37
  - devDependencies
    - @sanity/visual-editing bumped to 2.13.6
  - peerDependencies
    - @sanity/visual-editing bumped from 2.x to 2.13.6

## [1.13.21](https://github.com/sanity-io/visual-editing/compare/svelte-loader-v1.13.20...svelte-loader-v1.13.21) (2025-02-18)

### Dependencies

- The following workspace dependencies were updated
  - devDependencies
    - @sanity/visual-editing bumped to 2.13.5
  - peerDependencies
    - @sanity/visual-editing bumped from 2.x to 2.13.5

## [1.13.20](https://github.com/sanity-io/visual-editing/compare/svelte-loader-v1.13.19...svelte-loader-v1.13.20) (2025-02-18)

### Dependencies

- The following workspace dependencies were updated
  - devDependencies
    - @sanity/visual-editing bumped to 2.13.4
  - peerDependencies
    - @sanity/visual-editing bumped from 2.x to 2.13.4

## [1.13.19](https://github.com/sanity-io/visual-editing/compare/svelte-loader-v1.13.18...svelte-loader-v1.13.19) (2025-02-17)

### Dependencies

- The following workspace dependencies were updated
  - dependencies
    - @sanity/core-loader bumped to 1.7.36
  - devDependencies
    - @sanity/visual-editing bumped to 2.13.3
  - peerDependencies
    - @sanity/visual-editing bumped from 2.x to 2.13.3

## [1.13.18](https://github.com/sanity-io/visual-editing/compare/svelte-loader-v1.13.17...svelte-loader-v1.13.18) (2025-02-12)

### Bug Fixes

- replace `previewDrafts` with `drafts` ([#2676](https://github.com/sanity-io/visual-editing/issues/2676)) ([9db9390](https://github.com/sanity-io/visual-editing/commit/9db9390970d66d5df5c9dc79c82c35d7f2cd0726))

### Dependencies

- The following workspace dependencies were updated
  - dependencies
    - @sanity/core-loader bumped to 1.7.35
  - devDependencies
    - @sanity/visual-editing bumped to 2.13.2
  - peerDependencies
    - @sanity/visual-editing bumped from 2.x to 2.13.2

## [1.13.17](https://github.com/sanity-io/visual-editing/compare/svelte-loader-v1.13.16...svelte-loader-v1.13.17) (2025-02-10)

### Bug Fixes

- relax semver ([8af6dd0](https://github.com/sanity-io/visual-editing/commit/8af6dd0d5fb3f0cf6fc9f749d8ca2e1b4a2f4abc))

### Dependencies

- The following workspace dependencies were updated
  - dependencies
    - @sanity/core-loader bumped to 1.7.34
  - devDependencies
    - @sanity/visual-editing bumped to 2.13.1
  - peerDependencies
    - @sanity/visual-editing bumped from 2.x to 2.13.1

## [1.13.16](https://github.com/sanity-io/visual-editing/compare/svelte-loader-v1.13.15...svelte-loader-v1.13.16) (2025-02-07)

### Dependencies

- The following workspace dependencies were updated
  - dependencies
    - @sanity/core-loader bumped to 1.7.33
  - devDependencies
    - @sanity/visual-editing bumped to 2.13.0
  - peerDependencies
    - @sanity/visual-editing bumped from 2.x to 2.13.0

## [1.13.15](https://github.com/sanity-io/visual-editing/compare/svelte-loader-v1.13.14...svelte-loader-v1.13.15) (2025-02-05)

### Dependencies

- The following workspace dependencies were updated
  - devDependencies
    - @sanity/visual-editing bumped to 2.12.14
  - peerDependencies
    - @sanity/visual-editing bumped from 2.x to 2.12.14

## [1.13.14](https://github.com/sanity-io/visual-editing/compare/svelte-loader-v1.13.13...svelte-loader-v1.13.14) (2025-02-05)

### Dependencies

- The following workspace dependencies were updated
  - devDependencies
    - @sanity/visual-editing bumped to 2.12.13
  - peerDependencies
    - @sanity/visual-editing bumped from 2.x to 2.12.13

## [1.13.13](https://github.com/sanity-io/visual-editing/compare/svelte-loader-v1.13.12...svelte-loader-v1.13.13) (2025-02-04)

### Dependencies

- The following workspace dependencies were updated
  - devDependencies
    - @sanity/visual-editing bumped to 2.12.12
  - peerDependencies
    - @sanity/visual-editing bumped from 2.x to 2.12.12

## [1.13.12](https://github.com/sanity-io/visual-editing/compare/svelte-loader-v1.13.11...svelte-loader-v1.13.12) (2025-01-30)

### Dependencies

- The following workspace dependencies were updated
  - devDependencies
    - @sanity/visual-editing bumped to 2.12.11
  - peerDependencies
    - @sanity/visual-editing bumped from 2.x to 2.12.11

## [1.13.11](https://github.com/sanity-io/visual-editing/compare/svelte-loader-v1.13.10...svelte-loader-v1.13.11) (2025-01-30)

### Dependencies

- The following workspace dependencies were updated
  - dependencies
    - @sanity/core-loader bumped to 1.7.32

## [1.13.10](https://github.com/sanity-io/visual-editing/compare/svelte-loader-v1.13.9...svelte-loader-v1.13.10) (2025-01-28)

### Bug Fixes

- **deps:** update dependency @sanity/client to ^6.27.2 ([#2578](https://github.com/sanity-io/visual-editing/issues/2578)) ([de598b8](https://github.com/sanity-io/visual-editing/commit/de598b8b05fae82755faee31162ecb005af65b02))

### Dependencies

- The following workspace dependencies were updated
  - dependencies
    - @sanity/core-loader bumped to 1.7.31
  - devDependencies
    - @sanity/visual-editing bumped to 2.12.10
  - peerDependencies
    - @sanity/visual-editing bumped from 2.x to 2.12.10

## [1.13.9](https://github.com/sanity-io/visual-editing/compare/svelte-loader-v1.13.8...svelte-loader-v1.13.9) (2025-01-27)

### Dependencies

- The following workspace dependencies were updated
  - devDependencies
    - @sanity/visual-editing bumped to 2.12.9
  - peerDependencies
    - @sanity/visual-editing bumped from 2.x to 2.12.9

## [1.13.8](https://github.com/sanity-io/visual-editing/compare/svelte-loader-v1.13.7...svelte-loader-v1.13.8) (2025-01-23)

### Dependencies

- The following workspace dependencies were updated
  - devDependencies
    - @sanity/visual-editing bumped to 2.12.8
  - peerDependencies
    - @sanity/visual-editing bumped from 2.x to 2.12.8

## [1.13.7](https://github.com/sanity-io/visual-editing/compare/svelte-loader-v1.13.6...svelte-loader-v1.13.7) (2025-01-22)

### Bug Fixes

- **deps:** update dependency @sanity/client to ^6.27.0 (main) ([#2548](https://github.com/sanity-io/visual-editing/issues/2548)) ([faeb98f](https://github.com/sanity-io/visual-editing/commit/faeb98f5b0f029409c1d5c4e2e0bd4c2e0512cbb))

### Dependencies

- The following workspace dependencies were updated
  - dependencies
    - @sanity/core-loader bumped to 1.7.30
  - devDependencies
    - @sanity/visual-editing bumped to 2.12.7
  - peerDependencies
    - @sanity/visual-editing bumped from 2.x to 2.12.7

## [1.13.6](https://github.com/sanity-io/visual-editing/compare/svelte-loader-v1.13.5...svelte-loader-v1.13.6) (2025-01-22)

### Bug Fixes

- **deps:** update dependency @sanity/client to ^6.26.0 ([#2539](https://github.com/sanity-io/visual-editing/issues/2539)) ([668143a](https://github.com/sanity-io/visual-editing/commit/668143a55ab81e29140c7b3aa04ca5501b4acdb9))

### Dependencies

- The following workspace dependencies were updated
  - dependencies
    - @sanity/core-loader bumped to 1.7.29
  - devDependencies
    - @sanity/visual-editing bumped to 2.12.6
  - peerDependencies
    - @sanity/visual-editing bumped from 2.x to 2.12.6

## [1.13.5](https://github.com/sanity-io/visual-editing/compare/svelte-loader-v1.13.4...svelte-loader-v1.13.5) (2025-01-21)

### Dependencies

- The following workspace dependencies were updated
  - dependencies
    - @sanity/core-loader bumped to 1.7.28
  - devDependencies
    - @sanity/visual-editing bumped to 2.12.5
  - peerDependencies
    - @sanity/visual-editing bumped from 2.x to 2.12.5

## [1.13.4](https://github.com/sanity-io/visual-editing/compare/svelte-loader-v1.13.3...svelte-loader-v1.13.4) (2025-01-20)

### Dependencies

- The following workspace dependencies were updated
  - devDependencies
    - @sanity/visual-editing bumped to 2.12.4
  - peerDependencies
    - @sanity/visual-editing bumped from 2.x to 2.12.4

## [1.13.3](https://github.com/sanity-io/visual-editing/compare/svelte-loader-v1.13.2...svelte-loader-v1.13.3) (2025-01-17)

### Bug Fixes

- replace `@repo/visual-editing-helpers` ([#2520](https://github.com/sanity-io/visual-editing/issues/2520)) ([7784f6f](https://github.com/sanity-io/visual-editing/commit/7784f6f54eb455ec1fe4ec50c387a87a875aceae))

### Dependencies

- The following workspace dependencies were updated
  - dependencies
    - @sanity/core-loader bumped to 1.7.27
  - devDependencies
    - @sanity/visual-editing bumped to 2.12.3
  - peerDependencies
    - @sanity/visual-editing bumped from 2.x to 2.12.3

## [1.13.2](https://github.com/sanity-io/visual-editing/compare/svelte-loader-v1.13.1...svelte-loader-v1.13.2) (2025-01-14)

### Dependencies

- The following workspace dependencies were updated
  - dependencies
    - @sanity/core-loader bumped to 1.7.26
  - devDependencies
    - @sanity/visual-editing bumped to 2.12.2
  - peerDependencies
    - @sanity/visual-editing bumped from 2.x to 2.12.2

## [1.13.1](https://github.com/sanity-io/visual-editing/compare/svelte-loader-v1.13.0...svelte-loader-v1.13.1) (2025-01-13)

### Dependencies

- The following workspace dependencies were updated
  - devDependencies
    - @sanity/visual-editing bumped to 2.12.1
  - peerDependencies
    - @sanity/visual-editing bumped from 2.x to 2.12.1

## [1.13.0](https://github.com/sanity-io/visual-editing/compare/svelte-loader-v1.12.43...svelte-loader-v1.13.0) (2025-01-10)

### Features

- add optional redirect override to svelte preview handler ([#2363](https://github.com/sanity-io/visual-editing/issues/2363)) ([ba2c3b2](https://github.com/sanity-io/visual-editing/commit/ba2c3b2071192c1b88c05aba0267053ccf8c1023))

### Dependencies

- The following workspace dependencies were updated
  - devDependencies
    - @sanity/visual-editing bumped to 2.12.0
  - peerDependencies
    - @sanity/visual-editing bumped from 2.x to 2.12.0

## [1.12.43](https://github.com/sanity-io/visual-editing/compare/svelte-loader-v1.12.42...svelte-loader-v1.12.43) (2025-01-09)

### Dependencies

- The following workspace dependencies were updated
  - dependencies
    - @sanity/core-loader bumped to 1.7.25
  - devDependencies
    - @sanity/visual-editing bumped to 2.11.9

## [1.12.42](https://github.com/sanity-io/visual-editing/compare/svelte-loader-v1.12.41...svelte-loader-v1.12.42) (2025-01-09)

### Dependencies

- The following workspace dependencies were updated
  - dependencies
    - @sanity/core-loader bumped to 1.7.24
  - devDependencies
    - @sanity/preview-url-secret bumped to 2.0.7
    - @sanity/visual-editing bumped to 2.11.8

## [1.12.41](https://github.com/sanity-io/visual-editing/compare/svelte-loader-v1.12.40...svelte-loader-v1.12.41) (2025-01-09)

### Dependencies

- The following workspace dependencies were updated
  - devDependencies
    - @sanity/preview-url-secret bumped to 2.0.6
    - @sanity/visual-editing bumped to 2.11.7

## [1.12.40](https://github.com/sanity-io/visual-editing/compare/svelte-loader-v1.12.39...svelte-loader-v1.12.40) (2025-01-08)

### Dependencies

- The following workspace dependencies were updated
  - devDependencies
    - @sanity/visual-editing bumped to 2.11.6

## [1.12.39](https://github.com/sanity-io/visual-editing/compare/svelte-loader-v1.12.38...svelte-loader-v1.12.39) (2025-01-06)

### Dependencies

- The following workspace dependencies were updated
  - dependencies
    - @sanity/core-loader bumped to 1.7.23
  - devDependencies
    - @sanity/visual-editing bumped to 2.11.5

## [1.12.38](https://github.com/sanity-io/visual-editing/compare/svelte-loader-v1.12.37...svelte-loader-v1.12.38) (2025-01-02)

### Dependencies

- The following workspace dependencies were updated
  - devDependencies
    - @sanity/visual-editing bumped to 2.11.4

## [1.12.37](https://github.com/sanity-io/visual-editing/compare/svelte-loader-v1.12.36...svelte-loader-v1.12.37) (2024-12-21)

### Dependencies

- The following workspace dependencies were updated
  - devDependencies
    - @sanity/visual-editing bumped to 2.11.3

## [1.12.36](https://github.com/sanity-io/visual-editing/compare/svelte-loader-v1.12.35...svelte-loader-v1.12.36) (2024-12-21)

### Dependencies

- The following workspace dependencies were updated
  - devDependencies
    - @sanity/visual-editing bumped to 2.11.2

## [1.12.35](https://github.com/sanity-io/visual-editing/compare/svelte-loader-v1.12.34...svelte-loader-v1.12.35) (2024-12-21)

### Dependencies

- The following workspace dependencies were updated
  - dependencies
    - @sanity/core-loader bumped to 1.7.22
  - devDependencies
    - @sanity/visual-editing bumped to 2.11.1

## [1.12.34](https://github.com/sanity-io/visual-editing/compare/svelte-loader-v1.12.33...svelte-loader-v1.12.34) (2024-12-19)

### Dependencies

- The following workspace dependencies were updated
  - devDependencies
    - @sanity/visual-editing bumped to 2.11.0

## [1.12.33](https://github.com/sanity-io/visual-editing/compare/svelte-loader-v1.12.32...svelte-loader-v1.12.33) (2024-12-16)

### Dependencies

- The following workspace dependencies were updated
  - devDependencies
    - @sanity/visual-editing bumped to 2.10.10

## [1.12.32](https://github.com/sanity-io/visual-editing/compare/svelte-loader-v1.12.31...svelte-loader-v1.12.32) (2024-12-16)

### Dependencies

- The following workspace dependencies were updated
  - dependencies
    - @sanity/core-loader bumped to 1.7.21
  - devDependencies
    - @sanity/visual-editing bumped to 2.10.9

## [1.12.31](https://github.com/sanity-io/visual-editing/compare/svelte-loader-v1.12.30...svelte-loader-v1.12.31) (2024-12-16)

### Dependencies

- The following workspace dependencies were updated
  - dependencies
    - @sanity/core-loader bumped to 1.7.20
  - devDependencies
    - @sanity/visual-editing bumped to 2.10.8

## [1.12.30](https://github.com/sanity-io/visual-editing/compare/svelte-loader-v1.12.29...svelte-loader-v1.12.30) (2024-12-12)

### Dependencies

- The following workspace dependencies were updated
  - devDependencies
    - @sanity/visual-editing bumped to 2.10.7

## [1.12.29](https://github.com/sanity-io/visual-editing/compare/svelte-loader-v1.12.28...svelte-loader-v1.12.29) (2024-12-09)

### Dependencies

- The following workspace dependencies were updated
  - devDependencies
    - @sanity/visual-editing bumped to 2.10.6

## [1.12.28](https://github.com/sanity-io/visual-editing/compare/svelte-loader-v1.12.27...svelte-loader-v1.12.28) (2024-12-06)

### Dependencies

- The following workspace dependencies were updated
  - devDependencies
    - @sanity/visual-editing bumped to 2.10.5

## [1.12.27](https://github.com/sanity-io/visual-editing/compare/svelte-loader-v1.12.26...svelte-loader-v1.12.27) (2024-12-05)

### Dependencies

- The following workspace dependencies were updated
  - dependencies
    - @sanity/core-loader bumped to 1.7.19
  - devDependencies
    - @sanity/visual-editing bumped to 2.10.4

## [1.12.26](https://github.com/sanity-io/visual-editing/compare/svelte-loader-v1.12.25...svelte-loader-v1.12.26) (2024-12-03)

### Dependencies

- The following workspace dependencies were updated
  - dependencies
    - @sanity/core-loader bumped to 1.7.18

## [1.12.25](https://github.com/sanity-io/visual-editing/compare/svelte-loader-v1.12.24...svelte-loader-v1.12.25) (2024-12-03)

### Bug Fixes

- use direct dependency on `@sanity/client` ([43f8d13](https://github.com/sanity-io/visual-editing/commit/43f8d13051bba95f73c006a597b6a67ba4588e5a))

### Dependencies

- The following workspace dependencies were updated
  - dependencies
    - @sanity/core-loader bumped to 1.7.17

## [1.12.24](https://github.com/sanity-io/visual-editing/compare/svelte-loader-v1.12.23...svelte-loader-v1.12.24) (2024-12-03)

### Dependencies

- The following workspace dependencies were updated
  - dependencies
    - @sanity/core-loader bumped to 1.7.16

## [1.12.23](https://github.com/sanity-io/visual-editing/compare/svelte-loader-v1.12.22...svelte-loader-v1.12.23) (2024-12-02)

### Bug Fixes

- **deps:** update dependency @sanity/client to ^6.23.0 ([#2244](https://github.com/sanity-io/visual-editing/issues/2244)) ([eeacde8](https://github.com/sanity-io/visual-editing/commit/eeacde893e6534b14344581456e3e2147b84f75b))

### Dependencies

- The following workspace dependencies were updated
  - dependencies
    - @sanity/core-loader bumped to 1.7.15
  - devDependencies
    - @sanity/preview-url-secret bumped to 2.0.5
    - @sanity/visual-editing bumped to 2.10.3

## [1.12.22](https://github.com/sanity-io/visual-editing/compare/svelte-loader-v1.12.21...svelte-loader-v1.12.22) (2024-11-28)

### Dependencies

- The following workspace dependencies were updated
  - devDependencies
    - @sanity/visual-editing bumped to 2.10.2

## [1.12.21](https://github.com/sanity-io/visual-editing/compare/svelte-loader-v1.12.20...svelte-loader-v1.12.21) (2024-11-28)

### Dependencies

- The following workspace dependencies were updated
  - dependencies
    - @sanity/core-loader bumped to 1.7.14
  - devDependencies
    - @sanity/visual-editing bumped to 2.10.1

## [1.12.20](https://github.com/sanity-io/visual-editing/compare/svelte-loader-v1.12.19...svelte-loader-v1.12.20) (2024-11-27)

### Dependencies

- The following workspace dependencies were updated
  - devDependencies
    - @sanity/visual-editing bumped to 2.10.0

## [1.12.19](https://github.com/sanity-io/visual-editing/compare/svelte-loader-v1.12.18...svelte-loader-v1.12.19) (2024-11-26)

### Dependencies

- The following workspace dependencies were updated
  - dependencies
    - @sanity/core-loader bumped to 1.7.13
  - devDependencies
    - @sanity/visual-editing bumped to 2.9.0

## [1.12.18](https://github.com/sanity-io/visual-editing/compare/svelte-loader-v1.12.17...svelte-loader-v1.12.18) (2024-11-19)

### Bug Fixes

- **deps:** update dependency @sanity/client to ^6.22.5 ([#2185](https://github.com/sanity-io/visual-editing/issues/2185)) ([da0aa32](https://github.com/sanity-io/visual-editing/commit/da0aa328063f1711687f8459ca00fd95a0b69ccb))

### Dependencies

- The following workspace dependencies were updated
  - dependencies
    - @sanity/core-loader bumped to 1.7.12
  - devDependencies
    - @sanity/preview-url-secret bumped to 2.0.4
    - @sanity/visual-editing bumped to 2.8.0

## [1.12.17](https://github.com/sanity-io/visual-editing/compare/svelte-loader-v1.12.16...svelte-loader-v1.12.17) (2024-11-15)

### Dependencies

- The following workspace dependencies were updated
  - devDependencies
    - @sanity/visual-editing bumped to 2.7.2

## [1.12.16](https://github.com/sanity-io/visual-editing/compare/svelte-loader-v1.12.15...svelte-loader-v1.12.16) (2024-11-14)

### Dependencies

- The following workspace dependencies were updated
  - dependencies
    - @sanity/core-loader bumped to 1.7.11
  - devDependencies
    - @sanity/visual-editing bumped to 2.7.1

## [1.12.15](https://github.com/sanity-io/visual-editing/compare/svelte-loader-v1.12.14...svelte-loader-v1.12.15) (2024-11-12)

### Dependencies

- The following workspace dependencies were updated
  - dependencies
    - @sanity/core-loader bumped to 1.7.10
  - devDependencies
    - @sanity/visual-editing bumped to 2.7.0

## [1.12.14](https://github.com/sanity-io/visual-editing/compare/svelte-loader-v1.12.13...svelte-loader-v1.12.14) (2024-11-12)

### Bug Fixes

- **deps:** update dependency @sanity/client to ^6.22.4 ([#2132](https://github.com/sanity-io/visual-editing/issues/2132)) ([4f96d9a](https://github.com/sanity-io/visual-editing/commit/4f96d9a539094173caf1644a67f168492f3a35c4))

### Dependencies

- The following workspace dependencies were updated
  - dependencies
    - @sanity/core-loader bumped to 1.7.9
  - devDependencies
    - @sanity/preview-url-secret bumped to 2.0.3
    - @sanity/visual-editing bumped to 2.6.0

## [1.12.13](https://github.com/sanity-io/visual-editing/compare/svelte-loader-v1.12.12...svelte-loader-v1.12.13) (2024-11-07)

### Dependencies

- The following workspace dependencies were updated
  - devDependencies
    - @sanity/preview-url-secret bumped to 2.0.2
    - @sanity/visual-editing bumped to 2.5.2

## [1.12.12](https://github.com/sanity-io/visual-editing/compare/svelte-loader-v1.12.11...svelte-loader-v1.12.12) (2024-11-06)

### Bug Fixes

- **deps:** update dependency @sanity/client to ^6.22.3 ([0b78719](https://github.com/sanity-io/visual-editing/commit/0b7871937422d0d8dfe7851bd1603141f0c434c4))

### Dependencies

- The following workspace dependencies were updated
  - dependencies
    - @sanity/core-loader bumped to 1.7.8
  - devDependencies
    - @sanity/preview-url-secret bumped to 2.0.1
    - @sanity/visual-editing bumped to 2.5.1

## [1.12.11](https://github.com/sanity-io/visual-editing/compare/svelte-loader-v1.12.10...svelte-loader-v1.12.11) (2024-11-06)

### Dependencies

- The following workspace dependencies were updated
  - devDependencies
    - @sanity/visual-editing bumped to 2.5.0

## [1.12.10](https://github.com/sanity-io/visual-editing/compare/svelte-loader-v1.12.9...svelte-loader-v1.12.10) (2024-11-05)

### Dependencies

- The following workspace dependencies were updated
  - devDependencies
    - @sanity/visual-editing bumped to 2.4.4

## [1.12.9](https://github.com/sanity-io/visual-editing/compare/svelte-loader-v1.12.8...svelte-loader-v1.12.9) (2024-11-04)

### Dependencies

- The following workspace dependencies were updated
  - dependencies
    - @sanity/core-loader bumped to 1.7.7
  - devDependencies
    - @sanity/visual-editing bumped to 2.4.3

## [1.12.8](https://github.com/sanity-io/visual-editing/compare/svelte-loader-v1.12.7...svelte-loader-v1.12.8) (2024-10-28)

### Dependencies

- The following workspace dependencies were updated
  - dependencies
    - @sanity/core-loader bumped to 1.7.6
  - devDependencies
    - @sanity/visual-editing bumped to 2.4.2

## [1.12.7](https://github.com/sanity-io/visual-editing/compare/svelte-loader-v1.12.6...svelte-loader-v1.12.7) (2024-10-24)

### Dependencies

- The following workspace dependencies were updated
  - dependencies
    - @sanity/core-loader bumped to 1.7.5
  - devDependencies
    - @sanity/visual-editing bumped to 2.4.1

## [1.12.6](https://github.com/sanity-io/visual-editing/compare/svelte-loader-v1.12.5...svelte-loader-v1.12.6) (2024-10-24)

### Dependencies

- The following workspace dependencies were updated
  - dependencies
    - @sanity/core-loader bumped to 1.7.4
  - devDependencies
    - @sanity/visual-editing bumped to 2.4.0

## [1.12.5](https://github.com/sanity-io/visual-editing/compare/svelte-loader-v1.12.4...svelte-loader-v1.12.5) (2024-10-24)

### Dependencies

- The following workspace dependencies were updated
  - devDependencies
    - @sanity/visual-editing bumped to 2.3.2

## [1.12.4](https://github.com/sanity-io/visual-editing/compare/svelte-loader-v1.12.3...svelte-loader-v1.12.4) (2024-10-23)

### Dependencies

- The following workspace dependencies were updated
  - dependencies
    - @sanity/core-loader bumped to 1.7.3
  - devDependencies
    - @sanity/visual-editing bumped to 2.3.1

## [1.12.3](https://github.com/sanity-io/visual-editing/compare/svelte-loader-v1.12.2...svelte-loader-v1.12.3) (2024-10-22)

### Dependencies

- The following workspace dependencies were updated
  - devDependencies
    - @sanity/visual-editing bumped to 2.3.0

## [1.12.2](https://github.com/sanity-io/visual-editing/compare/svelte-loader-v1.12.1...svelte-loader-v1.12.2) (2024-10-21)

### Dependencies

- The following workspace dependencies were updated
  - dependencies
    - @sanity/core-loader bumped to 1.7.2
  - devDependencies
    - @sanity/visual-editing bumped to 2.2.2

## [1.12.1](https://github.com/sanity-io/visual-editing/compare/svelte-loader-v1.12.0...svelte-loader-v1.12.1) (2024-10-21)

### Bug Fixes

- **comlink:** handle heartbeat compatibility correctly ([#2006](https://github.com/sanity-io/visual-editing/issues/2006)) ([65af1e1](https://github.com/sanity-io/visual-editing/commit/65af1e17aa329d5f5282152d4b77bca8750a539f))

### Dependencies

- The following workspace dependencies were updated
  - dependencies
    - @sanity/core-loader bumped to 1.7.1
  - devDependencies
    - @sanity/visual-editing bumped to 2.2.1

## [1.12.0](https://github.com/sanity-io/visual-editing/compare/svelte-loader-v1.11.37...svelte-loader-v1.12.0) (2024-10-21)

### Features

- add svelte loader `LiveMode`, improve stega handling ([#1873](https://github.com/sanity-io/visual-editing/issues/1873)) ([2c3bfbe](https://github.com/sanity-io/visual-editing/commit/2c3bfbec47af19b441869424a7513e0617337ee9))

### Bug Fixes

- **deps:** update dependency @sanity/client to ^6.22.2 ([8617331](https://github.com/sanity-io/visual-editing/commit/86173315ffc6704c26d5f2d6e5fe6fed1838ad0d))
- **svelte-loader:** add svelte export condition ([#1881](https://github.com/sanity-io/visual-editing/issues/1881)) ([ff13da8](https://github.com/sanity-io/visual-editing/commit/ff13da87e8de759d1c189b3ade4be26f3871858c))

### Dependencies

- The following workspace dependencies were updated
  - dependencies
    - @sanity/core-loader bumped to 1.7.0
  - devDependencies
    - @sanity/preview-url-secret bumped to 2.0.0
    - @sanity/visual-editing bumped to 2.2.0

## [1.11.37](https://github.com/sanity-io/visual-editing/compare/svelte-loader-v1.11.36...svelte-loader-v1.11.37) (2024-09-11)

### Bug Fixes

- **deps:** update dependency @sanity/client to ^6.21.3 ([#1793](https://github.com/sanity-io/visual-editing/issues/1793)) ([1dc1b1b](https://github.com/sanity-io/visual-editing/commit/1dc1b1b9222e6a2f36d6b807415dc1a9b0a2426a))

### Dependencies

- The following workspace dependencies were updated
  - dependencies
    - @sanity/core-loader bumped to 1.6.23
  - devDependencies
    - @sanity/preview-url-secret bumped to 1.6.21
    - @sanity/visual-editing bumped to 2.1.10

## [1.11.36](https://github.com/sanity-io/visual-editing/compare/svelte-loader-v1.11.35...svelte-loader-v1.11.36) (2024-08-12)

### Bug Fixes

- **deps:** update dependency @sanity/client to v6.21.2 ([#1749](https://github.com/sanity-io/visual-editing/issues/1749)) ([b9efdd2](https://github.com/sanity-io/visual-editing/commit/b9efdd2a672fdef518bc22a29a25992c938ba1ef))

### Dependencies

- The following workspace dependencies were updated
  - dependencies
    - @sanity/core-loader bumped to 1.6.22
  - devDependencies
    - @sanity/preview-url-secret bumped to 1.6.20
    - @sanity/visual-editing bumped to 2.1.9

## [1.11.35](https://github.com/sanity-io/visual-editing/compare/svelte-loader-v1.11.34...svelte-loader-v1.11.35) (2024-08-05)

### Dependencies

- The following workspace dependencies were updated
  - devDependencies
    - @sanity/visual-editing bumped from 2.1.7 to 2.1.8

## [1.11.34](https://github.com/sanity-io/visual-editing/compare/svelte-loader-v1.11.33...svelte-loader-v1.11.34) (2024-08-02)

### Bug Fixes

- **deps:** update dependency @sanity/client to v6.21.1 ([#1704](https://github.com/sanity-io/visual-editing/issues/1704)) ([32f1ef8](https://github.com/sanity-io/visual-editing/commit/32f1ef8582134a130d6325320274a981217ee2e8))
- pass `tag` and `headers` options to fetch ([#1701](https://github.com/sanity-io/visual-editing/issues/1701)) ([41f8165](https://github.com/sanity-io/visual-editing/commit/41f816574d1acdd5bfae6a28086a7e1bfdefc3d1))

### Dependencies

- The following workspace dependencies were updated
  - dependencies
    - @sanity/core-loader bumped from 1.6.20 to 1.6.21
  - devDependencies
    - @sanity/preview-url-secret bumped from ^1.6.18 to ^1.6.19
    - @sanity/visual-editing bumped from 2.1.6 to 2.1.7

## [1.11.33](https://github.com/sanity-io/visual-editing/compare/svelte-loader-v1.11.32...svelte-loader-v1.11.33) (2024-07-03)

### Bug Fixes

- **deps:** update dependency @sanity/client to v6.20.1 ([#1680](https://github.com/sanity-io/visual-editing/issues/1680)) ([bb89688](https://github.com/sanity-io/visual-editing/commit/bb8968816838a60a32242ce803a3ef804f2f885e))

### Dependencies

- The following workspace dependencies were updated
  - dependencies
    - @sanity/core-loader bumped from 1.6.19 to 1.6.20
  - devDependencies
    - @sanity/preview-url-secret bumped from ^1.6.17 to ^1.6.18
    - @sanity/visual-editing bumped from 2.1.5 to 2.1.6

## [1.11.32](https://github.com/sanity-io/visual-editing/compare/svelte-loader-v1.11.31...svelte-loader-v1.11.32) (2024-06-13)

### Dependencies

- The following workspace dependencies were updated
  - dependencies
    - @sanity/core-loader bumped from 1.6.18 to 1.6.19
  - devDependencies
    - @sanity/visual-editing bumped from 2.1.4 to 2.1.5

## [1.11.31](https://github.com/sanity-io/visual-editing/compare/svelte-loader-v1.11.30...svelte-loader-v1.11.31) (2024-06-07)

### Dependencies

- The following workspace dependencies were updated
  - dependencies
    - @sanity/core-loader bumped from 1.6.17 to 1.6.18
  - devDependencies
    - @sanity/visual-editing bumped from 2.1.3 to 2.1.4

## [1.11.30](https://github.com/sanity-io/visual-editing/compare/svelte-loader-v1.11.29...svelte-loader-v1.11.30) (2024-05-30)

### Bug Fixes

- **deps:** update dependency @sanity/client to v6.19.1 ([#1602](https://github.com/sanity-io/visual-editing/issues/1602)) ([ebaa50c](https://github.com/sanity-io/visual-editing/commit/ebaa50ca0bf6f6324819a9b3ceb85eb1326d7d72))

### Dependencies

- The following workspace dependencies were updated
  - dependencies
    - @sanity/core-loader bumped from 1.6.16 to 1.6.17
  - devDependencies
    - @sanity/preview-url-secret bumped from ^1.6.16 to ^1.6.17
    - @sanity/visual-editing bumped from 2.1.2 to 2.1.3

## [1.11.29](https://github.com/sanity-io/visual-editing/compare/svelte-loader-v1.11.28...svelte-loader-v1.11.29) (2024-05-29)

### Dependencies

- The following workspace dependencies were updated
  - devDependencies
    - @sanity/preview-url-secret bumped from ^1.6.15 to ^1.6.16
    - @sanity/visual-editing bumped from 2.1.1 to 2.1.2

## [1.11.28](https://github.com/sanity-io/visual-editing/compare/svelte-loader-v1.11.27...svelte-loader-v1.11.28) (2024-05-29)

### Dependencies

- The following workspace dependencies were updated
  - devDependencies
    - @sanity/visual-editing bumped from 2.1.0 to 2.1.1

## [1.11.27](https://github.com/sanity-io/visual-editing/compare/svelte-loader-v1.11.26...svelte-loader-v1.11.27) (2024-05-28)

### Bug Fixes

- **deps:** update dependency @sanity/client to v6.19.0 ([#1575](https://github.com/sanity-io/visual-editing/issues/1575)) ([f0094a1](https://github.com/sanity-io/visual-editing/commit/f0094a1ee716f856cc424f82bc68ca2b99881575))

### Dependencies

- The following workspace dependencies were updated
  - dependencies
    - @sanity/core-loader bumped from 1.6.15 to 1.6.16
  - devDependencies
    - @sanity/preview-url-secret bumped from ^1.6.14 to ^1.6.15
    - @sanity/visual-editing bumped from 2.0.0 to 2.1.0

## [1.11.26](https://github.com/sanity-io/visual-editing/compare/svelte-loader-v1.11.25...svelte-loader-v1.11.26) (2024-05-28)

### Dependencies

- The following workspace dependencies were updated
  - devDependencies
    - @sanity/visual-editing bumped from 1.8.22 to 2.0.0

## [1.11.25](https://github.com/sanity-io/visual-editing/compare/svelte-loader-v1.11.24...svelte-loader-v1.11.25) (2024-05-27)

### Bug Fixes

- **deps:** update dependency @sanity/client to v6.18.3 ([#1563](https://github.com/sanity-io/visual-editing/issues/1563)) ([609a3b1](https://github.com/sanity-io/visual-editing/commit/609a3b1ad00b0809ba1f926328cee4d082668bf1))

### Dependencies

- The following workspace dependencies were updated
  - dependencies
    - @sanity/core-loader bumped from 1.6.14 to 1.6.15
  - devDependencies
    - @sanity/preview-url-secret bumped from ^1.6.13 to ^1.6.14
    - @sanity/visual-editing bumped from 1.8.21 to 1.8.22

## [1.11.24](https://github.com/sanity-io/visual-editing/compare/svelte-loader-v1.11.23...svelte-loader-v1.11.24) (2024-05-15)

### Bug Fixes

- improve lazy loading of `enableVisualEditing` ([#1528](https://github.com/sanity-io/visual-editing/issues/1528)) ([2f83a85](https://github.com/sanity-io/visual-editing/commit/2f83a85dbca0fb63f918c544f6c35d67840aaae6))

### Dependencies

- The following workspace dependencies were updated
  - devDependencies
    - @sanity/visual-editing bumped to 1.8.21

## [1.11.23](https://github.com/sanity-io/visual-editing/compare/svelte-loader-v1.11.22...svelte-loader-v1.11.23) (2024-05-15)

### Bug Fixes

- **deps:** update dependency @sanity/client to v6.18.2 ([#1519](https://github.com/sanity-io/visual-editing/issues/1519)) ([78c387e](https://github.com/sanity-io/visual-editing/commit/78c387eba9c29c9a6f6e7d6b392a04a9cd5724ab))

### Dependencies

- The following workspace dependencies were updated
  - dependencies
    - @sanity/core-loader bumped from 1.6.13 to 1.6.14
  - devDependencies
    - @sanity/preview-url-secret bumped from ^1.6.12 to ^1.6.13
    - @sanity/visual-editing bumped from 1.8.19 to 1.8.20

## [1.11.22](https://github.com/sanity-io/visual-editing/compare/svelte-loader-v1.11.21...svelte-loader-v1.11.22) (2024-05-13)

### Dependencies

- The following workspace dependencies were updated
  - dependencies
    - @sanity/core-loader bumped from 1.6.12 to 1.6.13
  - devDependencies
    - @sanity/visual-editing bumped from 1.8.18 to 1.8.19

## [1.11.21](https://github.com/sanity-io/visual-editing/compare/svelte-loader-v1.11.20...svelte-loader-v1.11.21) (2024-05-05)

### Bug Fixes

- **deps:** update dependency @sanity/client to v6.17.2 ([#1449](https://github.com/sanity-io/visual-editing/issues/1449)) ([928b45c](https://github.com/sanity-io/visual-editing/commit/928b45c47c66c5e1ddbe8b00783efd399b9fa17a))

### Dependencies

- The following workspace dependencies were updated
  - dependencies
    - @sanity/core-loader bumped from 1.6.11 to 1.6.12
  - devDependencies
    - @sanity/preview-url-secret bumped from ^1.6.11 to ^1.6.12
    - @sanity/visual-editing bumped from 1.8.17 to 1.8.18

## [1.11.20](https://github.com/sanity-io/visual-editing/compare/svelte-loader-v1.11.19...svelte-loader-v1.11.20) (2024-05-02)

### Dependencies

- The following workspace dependencies were updated
  - devDependencies
    - @sanity/visual-editing bumped from 1.8.16 to 1.8.17

## [1.11.19](https://github.com/sanity-io/visual-editing/compare/svelte-loader-v1.11.18...svelte-loader-v1.11.19) (2024-04-29)

### Dependencies

- The following workspace dependencies were updated
  - dependencies
    - @sanity/core-loader bumped from 1.6.10 to 1.6.11

## [1.11.18](https://github.com/sanity-io/visual-editing/compare/svelte-loader-v1.11.17...svelte-loader-v1.11.18) (2024-04-26)

### Dependencies

- The following workspace dependencies were updated
  - dependencies
    - @sanity/core-loader bumped from 1.6.9 to 1.6.10
  - devDependencies
    - @sanity/visual-editing bumped from 1.8.15 to 1.8.16

## [1.11.17](https://github.com/sanity-io/visual-editing/compare/svelte-loader-v1.11.16...svelte-loader-v1.11.17) (2024-04-22)

### Bug Fixes

- **deps:** update dependency @sanity/client to v6.15.20 ([#1385](https://github.com/sanity-io/visual-editing/issues/1385)) ([8ead6bf](https://github.com/sanity-io/visual-editing/commit/8ead6bf64505b194ebe1b084d6f5b6d4f1d7196e))

### Dependencies

- The following workspace dependencies were updated
  - dependencies
    - @sanity/core-loader bumped from 1.6.8 to 1.6.9
  - devDependencies
    - @sanity/preview-url-secret bumped from ^1.6.10 to ^1.6.11
    - @sanity/visual-editing bumped from 1.8.14 to 1.8.15

## [1.11.16](https://github.com/sanity-io/visual-editing/compare/svelte-loader-v1.11.15...svelte-loader-v1.11.16) (2024-04-19)

### Bug Fixes

- **deps:** update dependency @sanity/client to v6.15.19 ([#1374](https://github.com/sanity-io/visual-editing/issues/1374)) ([fde2034](https://github.com/sanity-io/visual-editing/commit/fde203405fe8899fd1bd241523853b732c095b37))

### Dependencies

- The following workspace dependencies were updated
  - dependencies
    - @sanity/core-loader bumped from 1.6.7 to 1.6.8
  - devDependencies
    - @sanity/preview-url-secret bumped from ^1.6.9 to ^1.6.10
    - @sanity/visual-editing bumped from 1.8.13 to 1.8.14

## [1.11.15](https://github.com/sanity-io/visual-editing/compare/svelte-loader-v1.11.14...svelte-loader-v1.11.15) (2024-04-19)

### Dependencies

- The following workspace dependencies were updated
  - devDependencies
    - @sanity/visual-editing bumped from 1.8.12 to 1.8.13

## [1.11.14](https://github.com/sanity-io/visual-editing/compare/svelte-loader-v1.11.13...svelte-loader-v1.11.14) (2024-04-17)

### Dependencies

- The following workspace dependencies were updated
  - devDependencies
    - @sanity/visual-editing bumped from 1.8.11 to 1.8.12

## [1.11.13](https://github.com/sanity-io/visual-editing/compare/svelte-loader-v1.11.12...svelte-loader-v1.11.13) (2024-04-17)

### Bug Fixes

- **deps:** update dependency @sanity/client to v6.15.17 ([d203cbd](https://github.com/sanity-io/visual-editing/commit/d203cbd6a9aa1b289c41667406540da30ca72be1))
- inline `async-cache-dedupe` to improve ESM interop ([cb53fbd](https://github.com/sanity-io/visual-editing/commit/cb53fbd1348887443a7aa55808d73e8060865371))

### Dependencies

- The following workspace dependencies were updated
  - dependencies
    - @sanity/core-loader bumped from 1.6.6 to 1.6.7
  - devDependencies
    - @sanity/preview-url-secret bumped from ^1.6.8 to ^1.6.9
    - @sanity/visual-editing bumped from 1.8.10 to 1.8.11

## [1.11.12](https://github.com/sanity-io/visual-editing/compare/svelte-loader-v1.11.11...svelte-loader-v1.11.12) (2024-04-16)

### Dependencies

- The following workspace dependencies were updated
  - devDependencies
    - @sanity/visual-editing bumped from 1.8.9 to 1.8.10

## [1.11.11](https://github.com/sanity-io/visual-editing/compare/svelte-loader-v1.11.10...svelte-loader-v1.11.11) (2024-04-16)

### Bug Fixes

- **deps:** update dependency @sanity/client to v6.15.13 ([#1327](https://github.com/sanity-io/visual-editing/issues/1327)) ([a52f2c2](https://github.com/sanity-io/visual-editing/commit/a52f2c2180e1da09a8166e516aaeb206e13e13ae))

### Dependencies

- The following workspace dependencies were updated
  - dependencies
    - @sanity/core-loader bumped from 1.6.5 to 1.6.6
  - devDependencies
    - @sanity/preview-url-secret bumped from ^1.6.7 to ^1.6.8
    - @sanity/visual-editing bumped from 1.8.8 to 1.8.9

## [1.11.10](https://github.com/sanity-io/visual-editing/compare/svelte-loader-v1.11.9...svelte-loader-v1.11.10) (2024-04-11)

### Dependencies

- The following workspace dependencies were updated
  - devDependencies
    - @sanity/visual-editing bumped from 1.8.7 to 1.8.8

## [1.11.9](https://github.com/sanity-io/visual-editing/compare/svelte-loader-v1.11.8...svelte-loader-v1.11.9) (2024-04-05)

### Bug Fixes

- **deps:** update dependency @sanity/client to v6.15.11 ([#1273](https://github.com/sanity-io/visual-editing/issues/1273)) ([d2131b7](https://github.com/sanity-io/visual-editing/commit/d2131b7ec338b9d00a0040c6113b78b828ef4f2f))

### Dependencies

- The following workspace dependencies were updated
  - dependencies
    - @sanity/core-loader bumped from 1.6.4 to 1.6.5
  - devDependencies
    - @sanity/preview-url-secret bumped from ^1.6.6 to ^1.6.7
    - @sanity/visual-editing bumped from 1.8.6 to 1.8.7

## [1.11.8](https://github.com/sanity-io/visual-editing/compare/svelte-loader-v1.11.7...svelte-loader-v1.11.8) (2024-04-05)

### Bug Fixes

- **deps:** update dependency @sanity/client to v6.15.10 ([#1258](https://github.com/sanity-io/visual-editing/issues/1258)) ([9bf3cdb](https://github.com/sanity-io/visual-editing/commit/9bf3cdbcb7924cdcb96b7de15a159457385e8fec))

### Dependencies

- The following workspace dependencies were updated
  - dependencies
    - @sanity/core-loader bumped from 1.6.3 to 1.6.4
  - devDependencies
    - @sanity/preview-url-secret bumped from ^1.6.5 to ^1.6.6
    - @sanity/visual-editing bumped from 1.8.5 to 1.8.6

## [1.11.7](https://github.com/sanity-io/visual-editing/compare/svelte-loader-v1.11.6...svelte-loader-v1.11.7) (2024-04-02)

### Dependencies

- The following workspace dependencies were updated
  - dependencies
    - @sanity/core-loader bumped from 1.6.2 to 1.6.3
  - devDependencies
    - @sanity/visual-editing bumped from 1.8.4 to 1.8.5

## [1.11.6](https://github.com/sanity-io/visual-editing/compare/svelte-loader-v1.11.5...svelte-loader-v1.11.6) (2024-03-21)

### Dependencies

- The following workspace dependencies were updated
  - devDependencies
    - @sanity/visual-editing bumped from 1.8.3 to 1.8.4

## [1.11.5](https://github.com/sanity-io/visual-editing/compare/svelte-loader-v1.11.4...svelte-loader-v1.11.5) (2024-03-20)

### Bug Fixes

- ship TS Node16 compatible typings ([a21794d](https://github.com/sanity-io/visual-editing/commit/a21794dec5001867279a5979403220060b1d16f0))

### Dependencies

- The following workspace dependencies were updated
  - dependencies
    - @sanity/core-loader bumped from 1.6.1 to 1.6.2
  - devDependencies
    - @sanity/preview-url-secret bumped from ^1.6.4 to ^1.6.5
    - @sanity/visual-editing bumped from 1.8.2 to 1.8.3

## [1.11.4](https://github.com/sanity-io/visual-editing/compare/svelte-loader-v1.11.3...svelte-loader-v1.11.4) (2024-03-18)

### Dependencies

- The following workspace dependencies were updated
  - devDependencies
    - @sanity/visual-editing bumped from 1.8.1 to 1.8.2

## [1.11.3](https://github.com/sanity-io/visual-editing/compare/svelte-loader-v1.11.2...svelte-loader-v1.11.3) (2024-03-15)

### Dependencies

- The following workspace dependencies were updated
  - devDependencies
    - @sanity/visual-editing bumped from 1.8.0 to 1.8.1

## [1.11.2](https://github.com/sanity-io/visual-editing/compare/svelte-loader-v1.11.1...svelte-loader-v1.11.2) (2024-03-15)

### Dependencies

- The following workspace dependencies were updated
  - devDependencies
    - @sanity/visual-editing bumped from 1.7.1 to 1.8.0

## [1.11.0](https://github.com/sanity-io/visual-editing/compare/svelte-loader-v1.10.0...svelte-loader-v1.11.0) (2024-03-11)

### Features

- **svelte-loader:** support passing single object to `useQuery` ([#1084](https://github.com/sanity-io/visual-editing/issues/1084)) ([ab0921b](https://github.com/sanity-io/visual-editing/commit/ab0921b27702796d3e64287301c4dc5297f66a86))

## [1.10.0](https://github.com/sanity-io/visual-editing/compare/svelte-loader-v1.9.0...svelte-loader-v1.10.0) (2024-03-07)

### Features

- **visual-editing:** export svelte preview store, deprecate in loader ([#1064](https://github.com/sanity-io/visual-editing/issues/1064)) ([07cda92](https://github.com/sanity-io/visual-editing/commit/07cda92f233d8f43721eaf26f5939eeaea002fca))

### Dependencies

- The following workspace dependencies were updated
  - dependencies
    - @sanity/core-loader bumped from 1.6.0 to 1.6.1
  - devDependencies
    - @sanity/visual-editing bumped to 1.7.0

## [1.9.0](https://github.com/sanity-io/visual-editing/compare/svelte-loader-v1.8.1...svelte-loader-v1.9.0) (2024-03-06)

### Features

- **visual-editing:** add sveltekit specific exports ([#1038](https://github.com/sanity-io/visual-editing/issues/1038)) ([d36d24d](https://github.com/sanity-io/visual-editing/commit/d36d24df425ab4234f6aa05eed9cb6171b7802ce))

### Dependencies

- The following workspace dependencies were updated
  - dependencies
    - @sanity/core-loader bumped from 1.5.1 to 1.6.0
  - devDependencies
    - @sanity/visual-editing bumped to 1.6.0

## [1.8.1](https://github.com/sanity-io/visual-editing/compare/svelte-loader-v1.8.0...svelte-loader-v1.8.1) (2024-03-01)

### Bug Fixes

- support calling `setServerClient` more than once ([#1034](https://github.com/sanity-io/visual-editing/issues/1034)) ([14bdd0b](https://github.com/sanity-io/visual-editing/commit/14bdd0ba89222f99b2a73db17a6b7132d3bab3a1))

### Dependencies

- The following workspace dependencies were updated
  - dependencies
    - @sanity/core-loader bumped from 1.5.0 to 1.5.1

## [1.8.0](https://github.com/sanity-io/visual-editing/compare/svelte-loader-v1.7.7...svelte-loader-v1.8.0) (2024-02-27)

### Features

- **core-loader:** createDataAttribute ([#961](https://github.com/sanity-io/visual-editing/issues/961)) ([6e12777](https://github.com/sanity-io/visual-editing/commit/6e12777df69580e28ef74a17abf8def534ed4311))

### Bug Fixes

- allow encoding draft ids ([#982](https://github.com/sanity-io/visual-editing/issues/982)) ([637a33d](https://github.com/sanity-io/visual-editing/commit/637a33d8dbfd22fc7a664f0d828cf2450556cc73))

### Dependencies

- The following workspace dependencies were updated
  - dependencies
    - @sanity/core-loader bumped from 1.4.6 to 1.5.0

## [1.7.7](https://github.com/sanity-io/visual-editing/compare/svelte-loader-v1.7.6...svelte-loader-v1.7.7) (2024-02-26)

### Bug Fixes

- **deps:** update dependency @sanity/client to v6.14.4 ([#1002](https://github.com/sanity-io/visual-editing/issues/1002)) ([1239cb2](https://github.com/sanity-io/visual-editing/commit/1239cb24da0f9132f6093f8ae9eccd275565fc7d))

### Dependencies

- The following workspace dependencies were updated
  - dependencies
    - @sanity/core-loader bumped from 1.4.5 to 1.4.6
  - devDependencies
    - @sanity/preview-url-secret bumped from ^1.6.3 to ^1.6.4

## [1.7.4](https://github.com/sanity-io/visual-editing/compare/svelte-loader-v1.7.3...svelte-loader-v1.7.4) (2024-02-16)

### Bug Fixes

- **deps:** update dependency @sanity/client to v6.13.3 ([#929](https://github.com/sanity-io/visual-editing/issues/929)) ([f711adc](https://github.com/sanity-io/visual-editing/commit/f711adc089198de325c55bc43a02c062ef9eef0e))

### Dependencies

- The following workspace dependencies were updated
  - dependencies
    - @sanity/core-loader bumped from 1.4.2 to 1.4.3
  - devDependencies
    - @sanity/preview-url-secret bumped from ^1.6.2 to ^1.6.3

## [1.7.3](https://github.com/sanity-io/visual-editing/compare/svelte-loader-v1.7.2...svelte-loader-v1.7.3) (2024-02-15)

### Bug Fixes

- **deps:** update dependency @sanity/client to v6.13.3 ([#921](https://github.com/sanity-io/visual-editing/issues/921)) ([e150d8d](https://github.com/sanity-io/visual-editing/commit/e150d8d375a0fc12d8b9d4d11f04454a93a6a2c0))

### Dependencies

- The following workspace dependencies were updated
  - dependencies
    - @sanity/core-loader bumped from 1.4.1 to 1.4.2
  - devDependencies
    - @sanity/preview-url-secret bumped from ^1.6.1 to ^1.6.2

## [1.7.2](https://github.com/sanity-io/visual-editing/compare/svelte-loader-v1.7.1...svelte-loader-v1.7.2) (2024-02-05)

### Bug Fixes

- rename `@sanity/overlays` to `@sanity/visual-editing` ([#834](https://github.com/sanity-io/visual-editing/issues/834)) ([1d28908](https://github.com/sanity-io/visual-editing/commit/1d289084dd2d631230141fbdc5043c709ecebdea))

### Dependencies

- The following workspace dependencies were updated
  - dependencies
    - @sanity/core-loader bumped from 1.4.0 to 1.4.1
  - devDependencies
    - @sanity/preview-url-secret bumped from ^1.6.0 to ^1.6.1

## [1.7.0](https://github.com/sanity-io/visual-editing/compare/svelte-loader-v1.6.6...svelte-loader-v1.7.0) (2024-02-02)

### Features

- **svelte-loader:** preview support ([#780](https://github.com/sanity-io/visual-editing/issues/780)) ([23aca02](https://github.com/sanity-io/visual-editing/commit/23aca029d0b2502c8b0709fdf1d39e25baac06d0))

### Bug Fixes

- **deps:** update dependency @sanity/preview-url-secret to ^1.5.5 ([#806](https://github.com/sanity-io/visual-editing/issues/806)) ([d63df86](https://github.com/sanity-io/visual-editing/commit/d63df8680b38ffe7e4148241c9c875c7508c6385))

### Dependencies

- The following workspace dependencies were updated
  - dependencies
    - @sanity/core-loader bumped from 1.3.10 to 1.4.0

## [1.6.6](https://github.com/sanity-io/visual-editing/compare/svelte-loader-v1.6.5...svelte-loader-v1.6.6) (2024-01-29)

### Bug Fixes

- **deps:** update dependency @sanity/client to ^6.12.3 ([#787](https://github.com/sanity-io/visual-editing/issues/787)) ([634d8a3](https://github.com/sanity-io/visual-editing/commit/634d8a35f4db4ac04157f5e3d01eff9abfba2f99))

### Dependencies

- The following workspace dependencies were updated
  - dependencies
    - @sanity/core-loader bumped from 1.3.9 to 1.3.10

## [1.6.5](https://github.com/sanity-io/visual-editing/compare/svelte-loader-v1.6.4...svelte-loader-v1.6.5) (2024-01-26)

### Bug Fixes

- **deps:** update dependency @sanity/client to ^6.11.2 ([#745](https://github.com/sanity-io/visual-editing/issues/745)) ([7f24dd6](https://github.com/sanity-io/visual-editing/commit/7f24dd64c3e1147c77b8b92a7ca5635f2bde4b39))
- **deps:** update dependency @sanity/client to ^6.11.3 ([#755](https://github.com/sanity-io/visual-editing/issues/755)) ([148ce5a](https://github.com/sanity-io/visual-editing/commit/148ce5acad111fe885a2d21662e0e1d61094916a))
- **deps:** update dependency @sanity/client to ^6.12.1 ([782f51e](https://github.com/sanity-io/visual-editing/commit/782f51ede5b3d1f0cc996dbe8636bbe127518a36))
- **deps:** update dependency @sanity/client to ^6.12.1 ([#774](https://github.com/sanity-io/visual-editing/issues/774)) ([4ba2074](https://github.com/sanity-io/visual-editing/commit/4ba2074d807fb6c69c17b783cba1d7154846782f))

### Dependencies

- The following workspace dependencies were updated
  - dependencies
    - @sanity/core-loader bumped from 1.3.8 to 1.3.9

## [1.6.2](https://github.com/sanity-io/visual-editing/compare/svelte-loader-v1.6.1...svelte-loader-v1.6.2) (2024-01-10)

### Bug Fixes

- **deps:** update dependency @sanity/client to ^6.11.1 ([#666](https://github.com/sanity-io/visual-editing/issues/666)) ([487d552](https://github.com/sanity-io/visual-editing/commit/487d552ffdef039ab9807a440df3b1a66b9fa064))

### Dependencies

- The following workspace dependencies were updated
  - dependencies
    - @sanity/core-loader bumped from 1.3.5 to 1.3.6

## [1.6.1](https://github.com/sanity-io/visual-editing/compare/svelte-loader-v1.6.0...svelte-loader-v1.6.1) (2024-01-10)

### Bug Fixes

- **svelte-loader:** prevent excessive useQuery state updates ([#658](https://github.com/sanity-io/visual-editing/issues/658)) ([3eee8f3](https://github.com/sanity-io/visual-editing/commit/3eee8f3391c20c33400a88650af49a741cc68a4a))
- **svelte-loader:** prevent unnecessary fetcher state updates ([#662](https://github.com/sanity-io/visual-editing/issues/662)) ([6097d70](https://github.com/sanity-io/visual-editing/commit/6097d701dbfc27c8418813b0c5ff4c921b15b005))
- use client perspective in loadQuery if not passed explicitly ([#661](https://github.com/sanity-io/visual-editing/issues/661)) ([c210633](https://github.com/sanity-io/visual-editing/commit/c21063323ae269f14b3933921d9d2362455e9cf9))

### Dependencies

- The following workspace dependencies were updated
  - dependencies
    - @sanity/core-loader bumped from 1.3.4 to 1.3.5

## [1.6.0](https://github.com/sanity-io/visual-editing/compare/svelte-loader-v1.5.0...svelte-loader-v1.6.0) (2024-01-10)

### Features

- **svelte-loader:** simplify api, expose shortcut setup ([#644](https://github.com/sanity-io/visual-editing/issues/644)) ([140b1ee](https://github.com/sanity-io/visual-editing/commit/140b1eee8e2bb861a5db32a457b776b5dd7278b8))

### Bug Fixes

- **deps:** update dependency @sanity/client to ^6.11.0 ([#649](https://github.com/sanity-io/visual-editing/issues/649)) ([b94f848](https://github.com/sanity-io/visual-editing/commit/b94f8482e2928f77748b75a4b26536b33cf21330))

### Dependencies

- The following workspace dependencies were updated
  - dependencies
    - @sanity/core-loader bumped from 1.3.3 to 1.3.4
  - devDependencies
    - @sanity/channels bumped from 0.3.0 to 0.4.0

## [1.5.0](https://github.com/sanity-io/visual-editing/compare/svelte-loader-v1.4.3...svelte-loader-v1.5.0) (2024-01-05)

### Features

- **react-loader:** add `stega` and `useCdn` options to `loadQuery` ([#626](https://github.com/sanity-io/visual-editing/issues/626)) ([ae9618e](https://github.com/sanity-io/visual-editing/commit/ae9618e43d597b582b391805ba4df489e91ecab4))

## [1.4.0](https://github.com/sanity-io/visual-editing/compare/svelte-loader-v1.3.0...svelte-loader-v1.4.0) (2023-12-12)

### Features

- add `.scope` method to `encodeDataAttribute` function ([#557](https://github.com/sanity-io/visual-editing/issues/557)) ([61e03da](https://github.com/sanity-io/visual-editing/commit/61e03dad26e61321bb3ac92636109237c80a6289))

### Dependencies

- The following workspace dependencies were updated
  - dependencies
    - @sanity/core-loader bumped from 1.2.0 to 1.3.0

## [1.3.0](https://github.com/sanity-io/visual-editing/compare/svelte-loader-v1.2.2...svelte-loader-v1.3.0) (2023-12-12)

### Features

- **channels:** simplify implementation and API ([#542](https://github.com/sanity-io/visual-editing/issues/542)) ([4854e7f](https://github.com/sanity-io/visual-editing/commit/4854e7f22dabe1aafad340342d1dbc209a94e9e0))

### Bug Fixes

- deprecate `allowStudioOrigin`, as it's no longer needed ([7ad52a0](https://github.com/sanity-io/visual-editing/commit/7ad52a03dfc05e3b3b7323468be4ebb1ae78c78a))
- **deps:** update dependency @sanity/client to ^6.10.0 ([#551](https://github.com/sanity-io/visual-editing/issues/551)) ([5dc24c9](https://github.com/sanity-io/visual-editing/commit/5dc24c98bb84d7bc6dea5e77ac88dc4ca2cc9c6b))

### Dependencies

- The following workspace dependencies were updated
  - dependencies
    - @sanity/core-loader bumped from 1.1.4 to 1.2.0
  - devDependencies
    - @sanity/channels bumped from 0.1.0 to 0.2.0

## [1.2.1](https://github.com/sanity-io/visual-editing/compare/svelte-loader-v1.2.0...svelte-loader-v1.2.1) (2023-12-07)

### Bug Fixes

- **deps:** update dependency @sanity/client to ^6.9.3 ([#517](https://github.com/sanity-io/visual-editing/issues/517)) ([39528c8](https://github.com/sanity-io/visual-editing/commit/39528c8dc3f4898ad596c686513d9c13df9368e1))

### Dependencies

- The following workspace dependencies were updated
  - dependencies
    - @sanity/core-loader bumped from 1.1.2 to 1.1.3

## [1.2.0](https://github.com/sanity-io/visual-editing/compare/svelte-loader-v1.1.1...svelte-loader-v1.2.0) (2023-12-06)

### Features

- **svelte-loader:** feature parity ([#482](https://github.com/sanity-io/visual-editing/issues/482)) ([88dcb8b](https://github.com/sanity-io/visual-editing/commit/88dcb8b4ea05a5d84fa90d522a92ce2ae2869221))

### Dependencies

- The following workspace dependencies were updated
  - dependencies
    - @sanity/core-loader bumped from 1.1.1 to 1.1.2

## [1.1.0](https://github.com/sanity-io/visual-editing/compare/svelte-loader-v1.0.4...svelte-loader-v1.1.0) (2023-12-05)

### Features

- add new `same-origin` option ([#471](https://github.com/sanity-io/visual-editing/issues/471)) ([09621ad](https://github.com/sanity-io/visual-editing/commit/09621ad85897d4c600cbf7a011f8ddcfed75841e))

### Dependencies

- The following workspace dependencies were updated
  - dependencies
    - @sanity/core-loader bumped from 1.0.3 to 1.1.0

## [1.0.4](https://github.com/sanity-io/visual-editing/compare/svelte-loader-v1.0.3...svelte-loader-v1.0.4) (2023-11-29)

### Bug Fixes

- **deps:** update dependency @sanity/client to ^6.9.0 ([#434](https://github.com/sanity-io/visual-editing/issues/434)) ([c7c8ec5](https://github.com/sanity-io/visual-editing/commit/c7c8ec59e6503060eb60800bac4a494e39c1595c))
- **deps:** update dependency @sanity/client to ^6.9.1 ([#437](https://github.com/sanity-io/visual-editing/issues/437)) ([6974b0d](https://github.com/sanity-io/visual-editing/commit/6974b0d6fabd9911af40f6a1de645473b47df19d))

### Dependencies

- The following workspace dependencies were updated
  - dependencies
    - @sanity/core-loader bumped to 1.0.3

## [1.0.3](https://github.com/sanity-io/visual-editing/compare/svelte-loader-v1.0.2...svelte-loader-v1.0.3) (2023-11-27)

### Bug Fixes

- set `tag` in `fetch` and `listen` methods ([4867aee](https://github.com/sanity-io/visual-editing/commit/4867aee5bd0f2b33445852ee7fcb17bd29804564))

### Dependencies

- The following workspace dependencies were updated
  - dependencies
    - @sanity/core-loader bumped to 1.0.2

## [1.0.2](https://github.com/sanity-io/visual-editing/compare/svelte-loader-v1.0.1...svelte-loader-v1.0.2) (2023-11-16)

### Bug Fixes

- **docs:** remove experimental badges ([874d884](https://github.com/sanity-io/visual-editing/commit/874d884f390d50b70256a6ac6098cb5f81247c53))

## [1.0.1](https://github.com/sanity-io/visual-editing/compare/svelte-loader-v1.0.0...svelte-loader-v1.0.1) (2023-11-16)

### Bug Fixes

- **deps:** update dependency @sanity/client to ^6.8.6 ([#374](https://github.com/sanity-io/visual-editing/issues/374)) ([f62967a](https://github.com/sanity-io/visual-editing/commit/f62967a2068844b358357c7c2254cd1d9228ba6d))

### Dependencies

- The following workspace dependencies were updated
  - dependencies
    - @sanity/core-loader bumped to 1.0.1

## [1.0.0](https://github.com/sanity-io/visual-editing/compare/svelte-loader-v0.5.0-pink-lizard...svelte-loader-v1.0.0) (2023-11-15)

### Features

- production ready release ([#246](https://github.com/sanity-io/visual-editing/issues/246)) ([993c3cc](https://github.com/sanity-io/visual-editing/commit/993c3cc621921971087053950a1dc88fd9e34762))

### Dependencies

- The following workspace dependencies were updated
  - dependencies
    - @sanity/core-loader bumped to 1.0.0

## [0.5.0-pink-lizard](https://github.com/sanity-io/visual-editing/compare/svelte-loader-v0.4.8-pink-lizard...svelte-loader-v0.5.0-pink-lizard) (2023-11-15)

### ⚠ BREAKING CHANGES

- rename `query` to `loadQuery`

### Bug Fixes

- rename `query` to `loadQuery` ([228dfc3](https://github.com/sanity-io/visual-editing/commit/228dfc3d2c5838d2124302e514ca9530ee92fbb8))

## [0.4.8-pink-lizard](https://github.com/sanity-io/visual-editing/compare/svelte-loader-v0.4.7-pink-lizard...svelte-loader-v0.4.8-pink-lizard) (2023-11-13)

### Bug Fixes

- **deps:** Update dependency @sanity/client to ^6.8.2 ([#356](https://github.com/sanity-io/visual-editing/issues/356)) ([b80dfa5](https://github.com/sanity-io/visual-editing/commit/b80dfa519c9790efdfdc0590ad7eb3f56998ea01))
- **deps:** Update dependency @sanity/client to ^6.8.4 ([5dbbe06](https://github.com/sanity-io/visual-editing/commit/5dbbe062ac1dd71a251e70d15caa1c5d53a505f6))
- **deps:** Update dependency @sanity/client to ^6.8.5 ([#361](https://github.com/sanity-io/visual-editing/issues/361)) ([e8e61c1](https://github.com/sanity-io/visual-editing/commit/e8e61c1a377b2737db60a1c3e42160794b26ad9b))

### Dependencies

- The following workspace dependencies were updated
  - dependencies
    - @sanity/core-loader bumped to 0.9.0-pink-lizard

## [0.4.7-pink-lizard](https://github.com/sanity-io/visual-editing/compare/svelte-loader-v0.4.6-pink-lizard...svelte-loader-v0.4.7-pink-lizard) (2023-11-13)

### Bug Fixes

- **deps:** Update dependency @sanity/client to ^6.8.1 ([#351](https://github.com/sanity-io/visual-editing/issues/351)) ([6efe86f](https://github.com/sanity-io/visual-editing/commit/6efe86f7589ae8e0b2e64e1c5b6c439b5ec5292d))

### Dependencies

- The following workspace dependencies were updated
  - dependencies
    - @sanity/core-loader bumped to 0.8.1-pink-lizard

## [0.4.5-pink-lizard](https://github.com/sanity-io/visual-editing/compare/svelte-loader-v0.4.4-pink-lizard...svelte-loader-v0.4.5-pink-lizard) (2023-11-10)

### Bug Fixes

- **deps:** update dependency `@sanity/client` to ^6.8.0 ([4e11e0c](https://github.com/sanity-io/visual-editing/commit/4e11e0c1efd01e889c269d6a270b7c761b776fc0))

### Dependencies

- The following workspace dependencies were updated
  - dependencies
    - @sanity/core-loader bumped to 0.7.5-pink-lizard

## [0.4.2-pink-lizard](https://github.com/sanity-io/visual-editing/compare/svelte-loader-v0.4.1-pink-lizard...svelte-loader-v0.4.2-pink-lizard) (2023-11-08)

### Bug Fixes

- **deps:** update dependency @sanity/client to v6.8.0-pink-lizard.12 ([#301](https://github.com/sanity-io/visual-editing/issues/301)) ([c939d32](https://github.com/sanity-io/visual-editing/commit/c939d323065a0f9c287174befbb84b0d1dfeb2e6))

### Dependencies

- The following workspace dependencies were updated
  - dependencies
    - @sanity/core-loader bumped to 0.7.2-pink-lizard

## [0.4.1-pink-lizard](https://github.com/sanity-io/visual-editing/compare/svelte-loader-v0.4.0-pink-lizard...svelte-loader-v0.4.1-pink-lizard) (2023-11-08)

### Bug Fixes

- **deps:** update dependency @sanity/client to v6.8.0-pink-lizard.12 ([#298](https://github.com/sanity-io/visual-editing/issues/298)) ([4bfbfff](https://github.com/sanity-io/visual-editing/commit/4bfbfffb8fab9e3440fb525babd2df0120fc4900))

### Dependencies

- The following workspace dependencies were updated
  - dependencies
    - @sanity/core-loader bumped to 0.7.1-pink-lizard

## [0.4.0-pink-lizard](https://github.com/sanity-io/visual-editing/compare/svelte-loader-v0.3.4-pink-lizard...svelte-loader-v0.4.0-pink-lizard) (2023-11-08)

### ⚠ BREAKING CHANGES

- `initialData` and `initialSourceMap` are now grouped by `initial`

### Bug Fixes

- `initialData` and `initialSourceMap` are now grouped by `initial` ([30f8cfd](https://github.com/sanity-io/visual-editing/commit/30f8cfdf284c940e5589820e1c72b5c50da17cbd))
- **deps:** update dependency @sanity/client to v6.8.0-pink-lizard.9 ([#295](https://github.com/sanity-io/visual-editing/issues/295)) ([6335f36](https://github.com/sanity-io/visual-editing/commit/6335f36c0c5324499ccbd42256e3a5d317e3a709))

### Dependencies

- The following workspace dependencies were updated
  - dependencies
    - @sanity/core-loader bumped to 0.7.0-pink-lizard

## [0.3.4-pink-lizard](https://github.com/sanity-io/visual-editing/compare/svelte-loader-v0.3.3-pink-lizard...svelte-loader-v0.3.4-pink-lizard) (2023-11-08)

### Bug Fixes

- **deps:** update dependency @sanity/client to v6.8.0-pink-lizard.8 ([#291](https://github.com/sanity-io/visual-editing/issues/291)) ([9623639](https://github.com/sanity-io/visual-editing/commit/9623639ac7c333ee7b13c253a61a7f9d4f9f599a))

### Dependencies

- The following workspace dependencies were updated
  - dependencies
    - @sanity/core-loader bumped to 0.6.0-pink-lizard

## [0.3.3-pink-lizard](https://github.com/sanity-io/visual-editing/compare/svelte-loader-v0.3.2-pink-lizard...svelte-loader-v0.3.3-pink-lizard) (2023-11-08)

### Bug Fixes

- **deps:** update dependency @sanity/client to v6.8.0-pink-lizard.7 ([#288](https://github.com/sanity-io/visual-editing/issues/288)) ([7d63682](https://github.com/sanity-io/visual-editing/commit/7d63682b533495e75cdcef446e818e10b742329b))

### Dependencies

- The following workspace dependencies were updated
  - dependencies
    - @sanity/core-loader bumped to 0.5.3-pink-lizard

## [0.3.2-pink-lizard](https://github.com/sanity-io/visual-editing/compare/svelte-loader-v0.3.1-pink-lizard...svelte-loader-v0.3.2-pink-lizard) (2023-11-08)

### Bug Fixes

- **deps:** update dependency `@sanity/client` to v6.8.0-pink-lizard.5 ([c88e4ec](https://github.com/sanity-io/visual-editing/commit/c88e4ec3a12c4dd3d5bac5c3e9c39a52fc698603))

### Dependencies

- The following workspace dependencies were updated
  - dependencies
    - @sanity/core-loader bumped to 0.5.2-pink-lizard

## [0.3.0-pink-lizard](https://github.com/sanity-io/visual-editing/compare/svelte-loader-v0.2.3-pink-lizard...svelte-loader-v0.3.0-pink-lizard) (2023-11-08)

### ⚠ BREAKING CHANGES

- lazy load live mode ([#281](https://github.com/sanity-io/visual-editing/issues/281))

### Bug Fixes

- lazy load live mode ([#281](https://github.com/sanity-io/visual-editing/issues/281)) ([e52991c](https://github.com/sanity-io/visual-editing/commit/e52991cc974df76647c4ede51de16527c14e6c10))

## [0.2.3-pink-lizard](https://github.com/sanity-io/visual-editing/compare/svelte-loader-v0.2.2-pink-lizard...svelte-loader-v0.2.3-pink-lizard) (2023-11-07)

### Bug Fixes

- **deps:** update dependency @sanity/client to v6.8.0-pink-lizard.4 ([#278](https://github.com/sanity-io/visual-editing/issues/278)) ([f9a64c4](https://github.com/sanity-io/visual-editing/commit/f9a64c4f245da1f7beb3052fb205f422ec94221e))

## [0.2.2-pink-lizard](https://github.com/sanity-io/visual-editing/compare/svelte-loader-v0.2.1-pink-lizard...svelte-loader-v0.2.2-pink-lizard) (2023-11-07)

### Bug Fixes

- **deps:** update dependency @sanity/client to v6.8.0-pink-lizard.3 ([#267](https://github.com/sanity-io/visual-editing/issues/267)) ([432f47b](https://github.com/sanity-io/visual-editing/commit/432f47bdd742cc863bbeb257325690b0f2063022))

## [0.2.1-pink-lizard](https://github.com/sanity-io/visual-editing/compare/svelte-loader-v0.2.0-pink-lizard...svelte-loader-v0.2.1-pink-lizard) (2023-11-05)

### Bug Fixes

- **deps:** update dependency @sanity/client to v6.8.0-pink-lizard.0 ([#264](https://github.com/sanity-io/visual-editing/issues/264)) ([010b87a](https://github.com/sanity-io/visual-editing/commit/010b87a5afbc3619a3406db405299522456854a2))

## [0.2.0-pink-lizard](https://github.com/sanity-io/visual-editing/compare/svelte-loader-v0.1.5-pink-lizard...svelte-loader-v0.2.0-pink-lizard) (2023-11-04)

### Features

- use the new `@sanity/client/stega` features ([#252](https://github.com/sanity-io/visual-editing/issues/252)) ([fa08bb2](https://github.com/sanity-io/visual-editing/commit/fa08bb24e6413bfa49adb79df256217e06ed0844))

### Bug Fixes

- **deps:** update dependency @sanity/client to v6.7.1-pink-lizard.2 ([#251](https://github.com/sanity-io/visual-editing/issues/251)) ([9f66693](https://github.com/sanity-io/visual-editing/commit/9f66693bd2e954f54987e9352f35f3fccab3ad6f))
- **deps:** update dependency @sanity/client to v6.7.1-pink-lizard.5 ([#259](https://github.com/sanity-io/visual-editing/issues/259)) ([8f2f00f](https://github.com/sanity-io/visual-editing/commit/8f2f00faef5a91dd11218b05be4c76da2ec45e0e))
- handle stega nodes in a way that supports focus ([#254](https://github.com/sanity-io/visual-editing/issues/254)) ([dce801f](https://github.com/sanity-io/visual-editing/commit/dce801f3b76e6e2bb0597345b5deacc2038e6fec))

## [0.1.5-pink-lizard](https://github.com/sanity-io/visual-editing/compare/svelte-loader-v0.1.4-pink-lizard...svelte-loader-v0.1.5-pink-lizard) (2023-11-02)

### Bug Fixes

- **README:** add badges and links ([0fcf516](https://github.com/sanity-io/visual-editing/commit/0fcf516fb0a920c01cb4a153863d256e39395024))

## [0.1.4-pink-lizard](https://github.com/sanity-io/visual-editing/compare/svelte-loader-v0.1.3-pink-lizard...svelte-loader-v0.1.4-pink-lizard) (2023-11-02)

### Bug Fixes

- **deps:** pin dependencies ([#239](https://github.com/sanity-io/visual-editing/issues/239)) ([e1583b9](https://github.com/sanity-io/visual-editing/commit/e1583b99eb45342ffbddb68c1af66b33bc9a25d1))
- set `@sanity/core-loader` as typical dep ([cbda01c](https://github.com/sanity-io/visual-editing/commit/cbda01c70ce9f76c5f624a73ecdff7e094511619))

## [0.1.3-pink-lizard](https://github.com/sanity-io/visual-editing/compare/svelte-loader-v0.1.2-pink-lizard...svelte-loader-v0.1.3-pink-lizard) (2023-11-02)

### Bug Fixes

- add README ([3c14ea1](https://github.com/sanity-io/visual-editing/commit/3c14ea1b362d6287f51b6af6d56c896574cd932b))
- always bundle private packages ([6be3f74](https://github.com/sanity-io/visual-editing/commit/6be3f7409216c699667d6ac400b4ce3b3a426679))
- **deps:** update dependency @sanity/client to v6.7.1-pink-lizard.0 ([#224](https://github.com/sanity-io/visual-editing/issues/224)) ([937c5cb](https://github.com/sanity-io/visual-editing/commit/937c5cbe290a260c1f0a0dccbab7c46b4ef50767))
- **deps:** Update sanity monorepo ([#222](https://github.com/sanity-io/visual-editing/issues/222)) ([dec2114](https://github.com/sanity-io/visual-editing/commit/dec2114132de1b98da5a78f92def08a5528528a7))
- load src directly ([94308f0](https://github.com/sanity-io/visual-editing/commit/94308f0ba815d89347c7201eb759cc0ba6e2bbf7))
- prepare release ([f2ce9cb](https://github.com/sanity-io/visual-editing/commit/f2ce9cb4046df2cb7581e66fcad3a5c0631778ae))

## [0.1.2-pink-lizard](https://github.com/sanity-io/visual-editing/compare/svelte-loader-v0.1.1-pink-lizard...svelte-loader-v0.1.2-pink-lizard) (2023-10-25)

### Bug Fixes

- **deps:** upgrade `@sanity/pkg-utils` ([9236c86](https://github.com/sanity-io/visual-editing/commit/9236c86fd37a2e4dff4d5a8142846fc2a96bc538))

## [0.1.1-pink-lizard](https://github.com/sanity-io/visual-editing/compare/svelte-loader-v0.1.0-pink-lizard...svelte-loader-v0.1.1-pink-lizard) (2023-10-24)

### Bug Fixes

- temp disable minify for debugging ([93265ae](https://github.com/sanity-io/visual-editing/commit/93265ae870ec204a2753665a3e435a573ab5d862))

## [0.1.0-pink-lizard](https://github.com/sanity-io/visual-editing/compare/svelte-loader-v0.0.8-pink-lizard...svelte-loader-v0.1.0-pink-lizard) (2023-10-24)

### Features

- enable warp speed editing ([#181](https://github.com/sanity-io/visual-editing/issues/181)) ([6438f25](https://github.com/sanity-io/visual-editing/commit/6438f25d1421268fbf269ae8bc95f624e363be24))

## [0.0.8-pink-lizard](https://github.com/sanity-io/visual-editing/compare/svelte-loader-v0.0.7-pink-lizard...svelte-loader-v0.0.8-pink-lizard) (2023-10-23)

### Bug Fixes

- disable minification to ease debugging ([666f8e0](https://github.com/sanity-io/visual-editing/commit/666f8e07565a566291c7a19b7dfe65a12aed49a5))

## [0.0.7-pink-lizard](https://github.com/sanity-io/visual-editing/compare/svelte-loader-v0.0.6-pink-lizard...svelte-loader-v0.0.7-pink-lizard) (2023-10-23)

### Bug Fixes

- generate typings from bundled packages ([8201fa7](https://github.com/sanity-io/visual-editing/commit/8201fa7895c8511b44c7a7344d29a183ef2cf87b))

## [0.0.6-pink-lizard](https://github.com/sanity-io/visual-editing/compare/svelte-loader-v0.0.5-pink-lizard...svelte-loader-v0.0.6-pink-lizard) (2023-10-23)

### Bug Fixes

- **pink-lizard:** remove unnecessary suffix ([c7409aa](https://github.com/sanity-io/visual-editing/commit/c7409aa698a5f6e332b05537441efd0df8d33b95))

## [0.0.5-pink-lizard.0](https://github.com/sanity-io/visual-editing/compare/svelte-loader-v0.0.4-pink-lizard.0...svelte-loader-v0.0.5-pink-lizard.0) (2023-10-19)

### Bug Fixes

- add barebones svelte loader ([d4b9409](https://github.com/sanity-io/visual-editing/commit/d4b9409051823627ffe7aa0693fefdca666bd0d7))

## [0.0.4-pink-lizard.0](https://github.com/sanity-io/visual-editing/compare/svelte-loader-v0.0.3-pink-lizard.0...svelte-loader-v0.0.4-pink-lizard.0) (2023-10-19)

### Bug Fixes

- include `CHANGELOG.md` files in private packages ([9967f1c](https://github.com/sanity-io/visual-editing/commit/9967f1c8edca69737842e1807cf8f9e725fbcd07))

## [0.0.3-pink-lizard.0](https://github.com/sanity-io/visual-editing/compare/svelte-loader-v0.0.2-pink-lizard.0...svelte-loader-v0.0.3-pink-lizard.0) (2023-10-19)

### Bug Fixes

- **deps:** update dependency @sanity/client to ^6.7.0 ([85d542f](https://github.com/sanity-io/visual-editing/commit/85d542f75888361bebf80ca7c84f6400ae311a63))

## [0.0.2-pink-lizard.0](https://github.com/sanity-io/visual-editing/compare/svelte-loader-v0.0.1-pink-lizard.0...svelte-loader-v0.0.2-pink-lizard.0) (2023-10-19)

### Bug Fixes

- add `@sanity/client` to peer deps ([acf0bd0](https://github.com/sanity-io/visual-editing/commit/acf0bd09eced687de5ffbc4afa79dee576e1cc72))
