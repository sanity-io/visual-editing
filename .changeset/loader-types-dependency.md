---
'@sanity/react-loader': patch
'@sanity/svelte-loader': patch
---

Declare `@sanity/visual-editing-types` as a dependency. The published type declarations import from it, so strict package managers couldn't resolve the client type accepted by `setServerClient`.
