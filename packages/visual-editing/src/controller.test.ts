import {createDataAttribute} from '@sanity/visual-editing-csm'
import {afterEach, beforeEach, describe, expect, test, vi} from 'vitest'

import {createOverlayController} from './controller'
import {setInterceptClicks} from './interceptClicks'
import type {OverlayController, OverlayMsg} from './types'

const sanityAttr = createDataAttribute({
  id: 'project-bravo',
  type: 'project',
  path: 'title',
  baseUrl: '/studio',
}).toString()

const observed = new Set<Element>()
const observeSpy = vi.fn()
let ioCallback: IntersectionObserverCallback | undefined
let roCallback: ResizeObserverCallback | undefined

function activateObserved() {
  ioCallback?.(
    [...observed].map(
      (target) =>
        ({
          target,
          isIntersecting: true,
          intersectionRatio: 1,
        }) as IntersectionObserverEntry,
    ),
    {} as IntersectionObserver,
  )
}

function messagesOfType(messages: OverlayMsg[], type: OverlayMsg['type']) {
  return messages.filter((message) => message.type === type)
}

describe('createOverlayController click interception', () => {
  const mounted: HTMLElement[] = []
  const controllers: OverlayController[] = []
  let messages: OverlayMsg[]

  beforeEach(() => {
    observed.clear()
    observeSpy.mockClear()
    ioCallback = undefined
    roCallback = undefined
    messages = []
    setInterceptClicks(true)
    vi.stubGlobal(
      'IntersectionObserver',
      class {
        observe = (el: Element) => {
          observeSpy(el)
          observed.add(el)
        }
        unobserve = (el: Element) => {
          observed.delete(el)
        }
        disconnect = () => {
          observed.clear()
        }
        constructor(callback: IntersectionObserverCallback) {
          ioCallback = callback
        }
      },
    )
    vi.stubGlobal(
      'ResizeObserver',
      class {
        observe = () => {}
        unobserve = () => {}
        disconnect = () => {}
        constructor(callback: ResizeObserverCallback) {
          roCallback = callback
        }
      },
    )
    if (!document.fonts) {
      Object.defineProperty(document, 'fonts', {
        configurable: true,
        value: {ready: Promise.resolve()},
      })
    }
  })

  afterEach(() => {
    for (const controller of controllers) {
      controller.destroy()
    }
    controllers.length = 0
    for (const el of mounted) {
      el.remove()
    }
    mounted.length = 0
    // Restore the module default (overlays start enabled)
    setInterceptClicks(true)
    vi.unstubAllGlobals()
  })

  function mountController(inFrame = true, shouldHideActions = true) {
    const overlayElement = document.createElement('div')
    document.body.appendChild(overlayElement)
    mounted.push(overlayElement)

    const controller = createOverlayController({
      handler: (message) => messages.push(message),
      overlayElement,
      inFrame,
      inPopUp: false,
      optimisticActorReady: true,
      shouldHideActions,
    })

    activateObserved()
    controllers.push(controller)
    return controller
  }

  function mountLink() {
    const link = document.createElement('a')
    link.href = '/projects/project-bravo'
    link.textContent = 'Project Bravo'
    link.dataset['sanity'] = sanityAttr
    document.body.appendChild(link)
    mounted.push(link)
    return link
  }

  function hover(el: HTMLElement) {
    el.dispatchEvent(new MouseEvent('mousemove', {bubbles: true, cancelable: true}))
  }

  test('hovered iframe click activates the overlay and blocks navigation', () => {
    const link = mountLink()
    mountController(true)
    hover(link)

    const onBubble = vi.fn()
    link.addEventListener('click', onBubble)

    const event = new MouseEvent('click', {bubbles: true, cancelable: true, button: 0})
    link.dispatchEvent(event)

    expect(event.defaultPrevented).toBe(true)
    expect(onBubble).not.toHaveBeenCalled()
    expect(messagesOfType(messages, 'element/click')).toHaveLength(1)
  })

  test.each([
    {altKey: true},
    {metaKey: true},
    {ctrlKey: true},
    {shiftKey: true},
  ] satisfies MouseEventInit[])('does not intercept a hovered click with %o', (init) => {
    const link = mountLink()
    mountController(true)
    hover(link)

    const onBubble = vi.fn()
    link.addEventListener('click', onBubble)

    const event = new MouseEvent('click', {bubbles: true, cancelable: true, button: 0, ...init})
    link.dispatchEvent(event)

    expect(event.defaultPrevented).toBe(false)
    expect(onBubble).toHaveBeenCalledTimes(1)
    expect(messagesOfType(messages, 'element/click')).toHaveLength(0)
  })

  test('does not intercept once overlays are toggled off', () => {
    // `preventDefault` is gated on `interceptClicks`, not merely `inFrame` or
    // the controller being activated.
    const link = mountLink()
    mountController(true)
    hover(link)
    setInterceptClicks(false)

    const onBubble = vi.fn()
    link.addEventListener('click', onBubble)

    const event = new MouseEvent('click', {bubbles: true, cancelable: true, button: 0})
    link.dispatchEvent(event)

    expect(event.defaultPrevented).toBe(false)
    expect(onBubble).toHaveBeenCalledTimes(1)
    expect(messagesOfType(messages, 'element/click')).toHaveLength(0)
  })

  test('does not cancel clicks when the Open in Studio action is shown', () => {
    const link = mountLink()
    mountController(true, false)
    hover(link)

    const onBubble = vi.fn()
    link.addEventListener('click', onBubble)

    const event = new MouseEvent('click', {bubbles: true, cancelable: true, button: 0})
    link.dispatchEvent(event)

    // Click-to-edit still reports the click, but navigation is not blocked
    expect(event.defaultPrevented).toBe(false)
    expect(onBubble).toHaveBeenCalledTimes(1)
    expect(messagesOfType(messages, 'element/click')).toHaveLength(1)
  })

  test('does not cancel mousedown on a hovered link', () => {
    const link = mountLink()
    mountController(true)
    hover(link)

    const event = new MouseEvent('mousedown', {bubbles: true, cancelable: true, button: 0})
    link.dispatchEvent(event)

    expect(event.defaultPrevented).toBe(false)
  })

  test('does not block navigation when the overlay is not hovered', () => {
    const link = mountLink()
    mountController(true)

    const onBubble = vi.fn()
    link.addEventListener('click', onBubble)

    const event = new MouseEvent('click', {bubbles: true, cancelable: true, button: 0})
    link.dispatchEvent(event)

    expect(event.defaultPrevented).toBe(false)
    expect(onBubble).toHaveBeenCalledTimes(1)
    expect(messagesOfType(messages, 'element/click')).toHaveLength(0)
  })

  test('clicks outside overlay UI blur the overlays', () => {
    mountController(true)

    document.body.dispatchEvent(new MouseEvent('click', {bubbles: true, cancelable: true}))

    expect(messagesOfType(messages, 'overlay/blur')).toHaveLength(1)
  })

  test('clicks on overlay UI elements do not blur the overlays', () => {
    mountController(true)

    // React renders the boolean JSX attribute as `data-sanity-overlay-element="true"`
    const overlayUi = document.createElement('div')
    overlayUi.setAttribute('data-sanity-overlay-element', 'true')
    document.body.appendChild(overlayUi)
    mounted.push(overlayUi)

    const event = new MouseEvent('click', {bubbles: true, cancelable: true})
    overlayUi.dispatchEvent(event)

    expect(event.defaultPrevented).toBe(false)
    expect(messagesOfType(messages, 'overlay/blur')).toHaveLength(0)
  })

  test('userland capture overlay elements swallow the click', () => {
    mountController(true)

    // Userland can mark its own DOM with `data-sanity-overlay-element="capture"`
    const captureUi = document.createElement('div')
    captureUi.setAttribute('data-sanity-overlay-element', 'capture')
    document.body.appendChild(captureUi)
    mounted.push(captureUi)

    const event = new MouseEvent('click', {bubbles: true, cancelable: true})
    captureUi.dispatchEvent(event)

    expect(event.defaultPrevented).toBe(true)
    expect(messagesOfType(messages, 'overlay/blur')).toHaveLength(0)
  })

  function sendIntersection(target: Element, entry: Partial<IntersectionObserverEntry>) {
    ioCallback?.(
      [{target, isIntersecting: true, ...entry} as IntersectionObserverEntry],
      {} as IntersectionObserver,
    )
  }

  test('activates an element taller than the viewport once it fills it', () => {
    const link = mountLink()
    mountController(true)

    // A 4000px element in a 900px viewport can never reach a 0.3
    // intersection ratio. A sliver on screen is not enough...
    sendIntersection(link, {
      intersectionRatio: 0.01,
      intersectionRect: {height: 40} as DOMRectReadOnly,
      rootBounds: {height: 900} as DOMRectReadOnly,
    })
    hover(link)
    const sliverClick = new MouseEvent('click', {bubbles: true, cancelable: true, button: 0})
    link.dispatchEvent(sliverClick)
    expect(sliverClick.defaultPrevented).toBe(false)
    expect(messagesOfType(messages, 'element/click')).toHaveLength(0)

    // ...but filling the viewport is, even below a 0.3 ratio.
    sendIntersection(link, {
      intersectionRatio: 0.225,
      intersectionRect: {height: 900} as DOMRectReadOnly,
      rootBounds: {height: 900} as DOMRectReadOnly,
    })
    hover(link)
    const tallClick = new MouseEvent('click', {bubbles: true, cancelable: true, button: 0})
    link.dispatchEvent(tallClick)
    expect(tallClick.defaultPrevented).toBe(true)
    expect(messagesOfType(messages, 'element/click')).toHaveLength(1)
  })

  test('activates an element whose visible share never reaches 1% of its own area', () => {
    const link = mountLink()
    mountController(true)

    // A cross-origin iframe reports no `rootBounds`, so the iframe viewport is used.
    // The element is ~1300x the viewport height, so its ratio stays below 0.01.
    sendIntersection(link, {
      intersectionRatio: 0.0008,
      intersectionRect: {height: 20} as DOMRectReadOnly,
      rootBounds: null,
    })
    hover(link)
    const sliverClick = new MouseEvent('click', {bubbles: true, cancelable: true, button: 0})
    link.dispatchEvent(sliverClick)
    expect(sliverClick.defaultPrevented).toBe(false)

    // Scrolling re-observes the element, which reports its current intersection
    observeSpy.mockClear()
    window.dispatchEvent(new Event('scroll'))
    expect(observeSpy).toHaveBeenCalledWith(link)

    sendIntersection(link, {
      intersectionRatio: 0.0009,
      intersectionRect: {height: window.innerHeight} as DOMRectReadOnly,
      rootBounds: null,
    })
    hover(link)
    const tallClick = new MouseEvent('click', {bubbles: true, cancelable: true, button: 0})
    link.dispatchEvent(tallClick)
    expect(tallClick.defaultPrevented).toBe(true)
    expect(messagesOfType(messages, 'element/click')).toHaveLength(1)
  })

  test('deactivates a large element once scrolling leaves only a sliver of it', () => {
    const link = mountLink()
    mountController(true)

    sendIntersection(link, {
      intersectionRatio: 0.0009,
      intersectionRect: {height: window.innerHeight} as DOMRectReadOnly,
      rootBounds: null,
    })
    expect(messagesOfType(messages, 'element/activate')).toHaveLength(1)

    observeSpy.mockClear()
    window.dispatchEvent(new Event('scroll'))
    expect(observeSpy).toHaveBeenCalledWith(link)

    sendIntersection(link, {
      intersectionRatio: 0.0001,
      intersectionRect: {height: 20} as DOMRectReadOnly,
      rootBounds: null,
    })
    expect(messagesOfType(messages, 'element/deactivate')).toHaveLength(1)

    hover(link)
    const event = new MouseEvent('click', {bubbles: true, cancelable: true, button: 0})
    link.dispatchEvent(event)
    expect(event.defaultPrevented).toBe(false)
    expect(messagesOfType(messages, 'element/click')).toHaveLength(0)
  })

  test('re-checks a partially visible element when its layout changes', () => {
    const link = mountLink()
    mountController(true)

    sendIntersection(link, {
      intersectionRatio: 0.0001,
      intersectionRect: {height: 20} as DOMRectReadOnly,
      rootBounds: null,
    })

    observeSpy.mockClear()
    roCallback?.([{target: link} as unknown as ResizeObserverEntry], {} as ResizeObserver)
    expect(observeSpy).toHaveBeenCalledWith(link)
  })

  test('re-checks every partially visible element sharing a resized measure element', () => {
    const wrapper = document.createElement('div')
    const first = document.createElement('a')
    const second = document.createElement('a')
    for (const link of [first, second]) {
      link.dataset['sanity'] = sanityAttr
      link.style.display = 'inline'
      wrapper.appendChild(link)
    }
    document.body.appendChild(wrapper)
    mounted.push(wrapper)
    mountController(true)

    const sliver = {
      intersectionRatio: 0.0001,
      intersectionRect: {height: 20} as DOMRectReadOnly,
      rootBounds: null,
    }
    sendIntersection(first, sliver)
    sendIntersection(second, sliver)

    observeSpy.mockClear()
    messages.length = 0
    roCallback?.([{target: wrapper} as unknown as ResizeObserverEntry], {} as ResizeObserver)

    expect(observeSpy).toHaveBeenCalledWith(first)
    expect(observeSpy).toHaveBeenCalledWith(second)
    expect(messagesOfType(messages, 'element/updateRect')).toHaveLength(2)
  })

  test('repeated intersection callbacks keep the hover state balanced', () => {
    const link = mountLink()
    mountController(true)
    hover(link)

    sendIntersection(link, {
      intersectionRatio: 0.5,
      intersectionRect: {height: window.innerHeight} as DOMRectReadOnly,
      rootBounds: null,
    })
    hover(link)

    expect(messagesOfType(messages, 'element/activate')).toHaveLength(1)
    expect(messagesOfType(messages, 'element/mouseenter')).toHaveLength(1)

    link.dispatchEvent(new MouseEvent('mouseleave', {bubbles: false, relatedTarget: document.body}))

    const onBubble = vi.fn()
    link.addEventListener('click', onBubble)
    const event = new MouseEvent('click', {bubbles: true, cancelable: true, button: 0})
    link.dispatchEvent(event)

    expect(event.defaultPrevented).toBe(false)
    expect(onBubble).toHaveBeenCalledTimes(1)
    expect(messagesOfType(messages, 'element/click')).toHaveLength(0)
  })
})
