import {describe, expect, test} from 'vitest'

import {getResolvedTypeKey} from '../resolvedTypeKey'

describe('getResolvedTypeKey', () => {
  test('top-level array item', () => {
    expect(getResolvedTypeKey(['sections', '[_key=="a"]'])).toBe('sections[_key=="a"]')
  })

  test('item of an array nested in an array item', () => {
    expect(getResolvedTypeKey(['sections', '[_key=="a"]', 'columns', '[_key=="b"]'])).toBe(
      'sections[_key=="a"].columns[_key=="b"]',
    )
  })

  test('deeper nesting and object fields in between', () => {
    expect(
      getResolvedTypeKey([
        'body',
        '[_key=="a"]',
        'content',
        'items',
        '[_key=="b"]',
        'cells',
        '[_key=="c"]',
      ]),
    ).toBe('body[_key=="a"].content.items[_key=="b"].cells[_key=="c"]')
  })

  test('plain field path', () => {
    expect(getResolvedTypeKey(['title'])).toBe('title')
  })
})
