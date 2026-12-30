---
'@sanity/visual-editing': patch
---

Fix overlays never activating for elements taller than ~3.3x the viewport: an element now also counts as visible when the part on screen fills 30% of the viewport height, not only when 30% of the element itself is visible.
