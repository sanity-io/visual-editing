import baseConfig from '@repo/package.config'
import {defineConfig} from '@sanity/pkg-utils'

export default defineConfig({
  ...baseConfig,
  // `@sanity/visual-editing` isn't designed to be server side rendered
  runtime: 'browser',
  define: {
    'process.env.NODE_ENV': 'production',
  },
  reactCompiler: {transform: 'oxc', target: '19'},
  // `false` means "don't manage the field": `package.json#sideEffects` is hand-maintained
  sideEffects: false,
  strictOptions: {noSanityClientPeerDependency: 'off'},
})
