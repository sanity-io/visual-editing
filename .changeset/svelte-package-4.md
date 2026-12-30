---
'@sanity/svelte-loader': patch
'@sanity/visual-editing': patch
---

Build the Svelte exports with `@sveltejs/package` 4. Runtime files now live in `dist/src` (`dist-svelte/src` for `@sanity/visual-editing/svelte`) and declarations in `dist/types`, and the package entry points point there. The `Handle` type returned by `handlePreview`, `handleLoadQuery` and `createRequestHandler` now resolves with both SvelteKit 2 and 3.
