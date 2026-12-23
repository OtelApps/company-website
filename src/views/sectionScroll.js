import { gsap } from 'gsap'
import { ScrollToPlugin } from 'gsap/ScrollToPlugin'

gsap.registerPlugin(ScrollToPlugin)

export function sectionRange(section, first = false) {
  const header = document.querySelector('header').offsetHeight
  const inset = window.innerWidth < 768 ? header : 0
  const height = window.innerHeight - inset
  const panel =
    section.querySelector(':scope > .columns, :scope > .page-gutter:only-child') ?? section
  const box = panel.getBoundingClientRect()
  const style = getComputedStyle(panel)
  const start = window.scrollY + box.top + parseFloat(style.paddingTop)
  const end = window.scrollY + box.bottom - parseFloat(style.paddingBottom)
  const center = (start + end - height) / 2 - inset

  // The header returns on the way up. Both coordinates represent the same stop.
  const limit = document.documentElement.scrollHeight - window.innerHeight
  const down = first ? 0 : Math.max(0, Math.min(center, start - inset - 12, limit))
  const up = Math.max(0, Math.min(down, start - header - 12))
  const bottom = Math.max(up, Math.min(end - window.innerHeight + 12, limit))
  return { down, up, bottom, step: Math.min(height * 0.85, window.innerHeight - header - 12) }
}

function pageSections(main) {
  const sections = main.querySelectorAll(':scope > section')
  if (sections.length) return sections

  // Keep side-by-side form columns together. Long articles scroll in overlapping screens.
  const article = main.querySelector(':scope > article')
  if (article && getComputedStyle(article).flexDirection === 'column') return article.children
  return [main]
}

function nextPosition(main, footer, direction) {
  const stops = []
  const tolerance = 24
  for (const section of [...pageSections(main), footer]) {
    const { down, up, bottom, step } = sectionRange(section, !stops.length)
    if (step <= 0) return
    // On the way back the header may cover a line that fit on the way down.
    const top = direction > 0 ? down : up
    const steps = bottom - top > tolerance ? Math.ceil((bottom - top) / step) : 0
    // Keep both alignments paired unless only the return trip needs an extra stop.
    const extraOnReturn = steps > 0 && bottom - down <= tolerance
    stops.push({ down: extraOnReturn ? up : down, up })
    for (let i = 1; i <= steps; i++) {
      const y = top + ((bottom - top) * i) / steps
      stops.push({ down: y, up: y })
    }
  }
  // Focusing or resizing the demo can leave it just outside its resting position.
  return direction > 0
    ? stops.find(({ up }) => up > window.scrollY + tolerance)?.down
    : stops.findLast(({ down }) => down < window.scrollY - tolerance)?.up
}

export function startSectionScroll(main, footer) {
  let tween
  let moving
  let queued = false
  let lastWheel = -Infinity
  let lastDelta = 0
  let lastDecrease = -Infinity
  let innerGesture = false
  let touch
  let swiped

  function finish() {
    tween = null
    if (queued) {
      queued = false
      move(moving)
    }
  }

  function move(direction) {
    direction = Math.sign(direction)
    if (tween) {
      // Remember at most one separate gesture. Reversing retraces the current step.
      if (direction === moving) {
        queued = true
      } else if (tween.time() === 0) {
        // GSAP doesn't fire onReverseComplete before the first frame.
        tween.kill()
      } else {
        queued = false
        moving = direction
        tween.reversed(!tween.reversed())
      }
      return true
    }
    const y = nextPosition(main, footer, direction)
    if (y == null) return false
    moving = direction
    tween = gsap.to(window, {
      scrollTo: { y, autoKill: true },
      duration: 0.85,
      ease: 'power2.inOut',
      onComplete: finish,
      onReverseComplete: finish,
      onInterrupt: () => {
        tween = null
        queued = false
      },
    })
    return true
  }

  function wheelStep(delta, inner = false) {
    const now = performance.now()
    const continuous = now - lastWheel <= 200 && delta * lastDelta > 0
    // Reaching the edge of an inner list must not transfer the same gesture to the page.
    innerGesture = inner || (continuous && innerGesture)
    if (!continuous || Math.abs(delta) > Math.abs(lastDelta)) lastDecrease = -Infinity
    else if (Math.abs(delta) < Math.abs(lastDelta)) lastDecrease = now
    lastWheel = now
    lastDelta = delta
    // A held wheel may advance again, a decaying trackpad gesture may not.
    if (inner) return false
    if (innerGesture || (continuous && (tween || now - lastDecrease <= 200))) return true
    return move(delta)
  }

  function demoScroll(event) {
    const frame = main.querySelector('#vyzkouset-aplikaci iframe')
    if (event.target !== frame || window.visualViewport?.scale > 1) return
    const { deltaY, insidePhone } = event.detail ?? {}
    if (Number.isFinite(deltaY) && deltaY !== 0) wheelStep(deltaY, insidePhone)
  }

  function canScrollInside(target, delta) {
    const panel = target.closest?.('.overflow-y-auto')
    if (!panel) return false
    return delta < 0
      ? panel.scrollTop > 1
      : panel.scrollTop + panel.clientHeight < panel.scrollHeight - 1
  }

  function ignore(event) {
    return (
      !event.cancelable ||
      event.defaultPrevented ||
      window.visualViewport?.scale > 1 ||
      event.target.closest?.('header .fixed, dialog, input, textarea, select, [contenteditable]')
    )
  }

  function wheel(event) {
    if (
      ignore(event) ||
      event.ctrlKey ||
      event.metaKey ||
      event.shiftKey ||
      Math.abs(event.deltaX) >= Math.abs(event.deltaY)
    )
      return
    if (wheelStep(event.deltaY, canScrollInside(event.target, event.deltaY))) event.preventDefault()
  }

  function begin(event) {
    swiped = false
    touch = event.touches.length === 1 ? event.touches[0] : null
  }

  function swipe(event) {
    if (event.touches.length !== 1) touch = null
    if (!touch || ignore(event)) return
    if (swiped) return event.preventDefault()
    const dy = touch.clientY - event.touches[0].clientY
    if (Math.abs(dy) <= Math.abs(touch.clientX - event.touches[0].clientX)) return
    if (canScrollInside(event.target, dy)) {
      touch = null
      return
    }
    if (Math.abs(dy) < 24) return event.preventDefault()
    swiped = move(dy)
    if (swiped) event.preventDefault()
  }

  const listeners = new AbortController()
  const options = { passive: false, signal: listeners.signal }
  main.addEventListener('otelapps-demo:scroll', demoScroll, options)
  window.addEventListener('wheel', wheel, options)
  window.addEventListener('touchstart', begin, { ...options, passive: true })
  window.addEventListener('touchmove', swipe, options)
  return () => {
    listeners.abort()
    tween?.kill()
  }
}
