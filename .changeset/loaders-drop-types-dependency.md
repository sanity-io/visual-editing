---
'@sanity/react-loader': patch
'@sanity/svelte-loader': patch
---

Drop the direct `@sanity/visual-editing-types` dependency. The published declarations no longer import it, and get its types through `@sanity/core-loader`.
