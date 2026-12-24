import {createClient, type SanityClient} from '@sanity/client'
import {describe, expect, test, vi} from 'vitest'

import {createQueryStore} from '../../src/createQueryStore/universal'

/** `loadQuery` and the options it passes to `client.fetch`, with stega on or off in the client's config. */
function setup(enabled: boolean) {
  const client = createClient({
    projectId: 'abc123',
    dataset: 'production',
    apiVersion: '2024-01-01',
    useCdn: false,
    stega: {enabled, studioUrl: '/studio'},
  })
  const fetch = vi.fn().mockResolvedValue({result: 'title', resultSourceMap: undefined})
  // `setServerClient` derives its own client, so the stub has to follow it
  const withConfig = client.withConfig.bind(client)
  client.withConfig = (config) => Object.assign(withConfig(config), {fetch}) as SanityClient
  client.fetch = fetch
  const {loadQuery, setServerClient} = createQueryStore({client: false, ssr: true})
  setServerClient(client)
  return {loadQuery, fetch}
}

describe('loadQuery with published content', () => {
  test.each([
    {config: true, stega: false},
    {config: false, stega: true},
  ])('stega: $stega overrides $config in the client config', async ({config, stega}) => {
    const {loadQuery, fetch} = setup(config)
    await loadQuery('*[0].title', {}, {stega})
    expect(fetch).toHaveBeenCalledOnce()
    expect(fetch).toHaveBeenCalledWith('*[0].title', {}, expect.objectContaining({stega}))
  })

  test.each([true, false])('defaults to stega: %s from the client config', async (config) => {
    const {loadQuery, fetch} = setup(config)
    await loadQuery('*[0].title')
    expect(fetch).toHaveBeenCalledWith('*[0].title', {}, expect.objectContaining({stega: config}))
  })
})
