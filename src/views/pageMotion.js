import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { startSectionScroll } from './sectionScroll'

gsap.registerPlugin(ScrollTrigger)

function assembleScreen(screen, compact) {
  const device = screen.dataset.motion === 'device'
  const direction = () => {
    const frame = screen.getBoundingClientRect()
    return frame.left + frame.width / 2 < window.innerWidth / 2 ? -1 : 1
  }
  const scene = gsap.timeline({
    scrollTrigger: {
      trigger: screen,
      start: 'clamp(top 92%)',
      end: 'bottom 10%',
      invalidateOnRefresh: true,
      scrub: 0.3,
    },
  })
  scene
    .from(screen, {
      x: () => direction() * (compact ? 8 : 20),
      y: compact ? 12 : 24,
      rotation: () => direction() * (device ? 4 : 1.5),
      scale: device ? 0.84 : 0.9,
      duration: 0.56,
      ease: 'power1.out',
    })
    .to(screen, { scale: 0.95, y: -12, duration: 0.24, ease: 'sine.in' }, 0.76)

  const layers = screen.querySelectorAll('[data-motion-layer]')
  if (layers.length) {
    // Set all staggered layers before the first scroll, including the delayed ones.
    gsap.set(layers, {
      x: (_, layer) => ({ left: -24, right: 24 })[layer.dataset.motionLayer] ?? 0,
      xPercent: (_, layer) => (layer.dataset.motionLayer === 'chart' ? -32 : 0),
      y: (_, layer) => (layer.dataset.motionLayer === 'pin' ? -32 : 12),
      scale: (_, layer) => (layer.dataset.motionLayer === 'pin' ? 0.55 : 0.92),
    })
    scene.to(
      layers,
      {
        x: 0,
        xPercent: 0,
        y: 0,
        scale: 1,
        stagger: { amount: 0.25 },
        duration: 0.32,
        ease: 'sine.out',
      },
      0.12,
    )
  }
}

function spreadScreens(group) {
  const screens = group.children
  const center = (screens.length - 1) / 2
  gsap.set(screens, {
    zIndex: (i) => screens.length - Math.round(Math.abs(i - center)),
  })
  gsap[group.dataset.motionDirection === 'collapse' ? 'to' : 'from'](screens, {
    xPercent: (i) => (center - i) * 55,
    yPercent: (i) => Math.abs(i - center) * 3,
    rotation: (i) => (i - center) * (screens.length > 3 ? 4 : 9),
    scale: (i) => 1 - Math.abs(i - center) * 0.055,
    ease: 'sine.inOut',
    scrollTrigger: {
      trigger: group,
      start: 'clamp(top 92%)',
      // Leave room to unfold a short gallery that is already visible at page load.
      end: () =>
        Math.max(
          180,
          group.getBoundingClientRect().top +
            window.scrollY +
            group.offsetHeight / 2 -
            window.innerHeight * 0.54,
        ),
      scrub: 0.3,
    },
  })
}

function liftCards(group) {
  const gallery = group.dataset.motion === 'gallery'
  for (const [index, item] of Array.from(group.children).entries()) {
    const side = index % 2 ? 1 : -1
    gsap.from(item, {
      xPercent: gallery ? -side * 12 : 0,
      y: 24 + (index % 3) * 12,
      scale: gallery ? 0.82 : 0.96,
      rotation: gallery ? side * 4 : 0,
      ease: 'power1.out',
      scrollTrigger: {
        trigger: item,
        start: 'top 96%',
        end: 'center 62%',
        scrub: 0.3,
      },
    })
  }
}

export function startPageMotion(root) {
  const motion = gsap.matchMedia()
  motion.add(
    {
      animate: 'screen and (prefers-reduced-motion: no-preference)',
      compact: '(max-width: 767px)',
      desktop: '(min-width: 64rem)',
    },
    ({ conditions }) => {
      if (!conditions.animate) return
      const stopScroll = startSectionScroll(root.querySelector('main'), root.nextElementSibling)
      if (!root.querySelector('[data-motion]')) return stopScroll

      for (const screen of root.querySelectorAll('[data-motion="device"], [data-motion="panel"]')) {
        assembleScreen(screen, conditions.compact)
      }
      for (const group of root.querySelectorAll('[data-motion="spread"]')) spreadScreens(group)
      for (const group of root.querySelectorAll('[data-motion="cards"], [data-motion="gallery"]')) {
        liftCards(group)
      }
      for (const rail of root.querySelectorAll('[data-motion="reading"]')) {
        gsap.to(rail, {
          scaleX: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: rail.parentElement,
            start: 0,
            end: 'clamp(bottom bottom)',
            scrub: true,
          },
        })
      }
      const observer = new ResizeObserver(() => ScrollTrigger.refresh())
      observer.observe(root)
      return () => {
        stopScroll()
        observer.disconnect()
      }
    },
  )
  return () => motion.revert()
}
