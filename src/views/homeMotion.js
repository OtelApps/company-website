import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

// Measure stationary frames so reverse scrolling and reflows use the same path.
function offset(origin, target, axis, size) {
  const from = origin.getBoundingClientRect()
  const to = target.getBoundingClientRect()
  return to[axis] - from[axis] + (to[size] - from[size]) / 2
}

export function startHomeMotion(home) {
  const motion = gsap.matchMedia()
  const queries = {
    animate: '(prefers-reduced-motion: no-preference)',
    desktop: '(min-width: 64rem)',
  }

  motion.add(queries, ({ conditions }) => {
    if (!conditions.animate) return

    const stage = home.querySelector('.phone-stage')
    const stack = stage.querySelector('.phone-stack')
    const dock = home.querySelector('.phone-dock')
    const sides = stage.querySelectorAll('.side-screen')
    const services = home.querySelector('.service-pair')
    const fan = home.querySelector('.staff-fan')
    const feedback = home.querySelector('.feedback-pair')
    const phone = feedback.querySelector('.feedback-phone')
    const gallery = home.querySelector('.screen-gallery')
    const observer = new ResizeObserver(() => ScrollTrigger.refresh())

    gsap.set(dock, { visibility: 'hidden' })
    gsap
      .timeline({
        scrollTrigger: {
          trigger: stage,
          start: 'clamp(center 54%)',
          endTrigger: dock,
          end: () => 'top ' + Math.min(window.innerHeight * 0.23, 360),
          scrub: 0.3,
          invalidateOnRefresh: true,
        },
      })
      .to(
        stack,
        {
          y: () => offset(stage, dock, 'top', 'height'),
          scale: () => dock.offsetWidth / stage.offsetWidth,
          ease: 'none',
          duration: 1,
        },
        0,
      )
      .to(
        stack,
        { x: () => offset(stage, dock, 'left', 'width'), duration: 0.65, ease: 'sine.inOut' },
        0.25,
      )
      .to(
        sides,
        {
          xPercent: (i) => (i ? 24 : -24),
          rotation: (i) => (i ? 6 : -6),
          duration: 0.28,
          ease: 'power1.out',
        },
        0,
      )
      .to(
        sides,
        {
          xPercent: (i) => (i ? -48 : 48),
          rotation: (i) => (i ? -5 : 5),
          scale: 0.85,
          duration: 0.4,
          ease: 'power2.inOut',
        },
        0.28,
      )
      .from(
        home.querySelector('.revenue-chart'),
        {
          scale: 0.8,
          xPercent: 10,
          opacity: 0.2,
          duration: 0.52,
          ease: 'power1.out',
        },
        0.48,
      )

    const reveal = (trigger) => ({ trigger, start: 'top 90%', end: 'center 55%', scrub: 0.35 })

    gsap.from(services.children, {
      xPercent: (i) => (i ? -35 : 35),
      yPercent: (i) => (i ? 13 : -6),
      rotation: (i) => (i ? -6 : 10),
      scale: 0.86,
      ease: 'sine.inOut',
      scrollTrigger: reveal(services),
    })

    gsap.from(fan.querySelectorAll('.gallery-screen'), {
      xPercent: (i) => [70, 33, -33, -70][i],
      yPercent: (i) => [-12, 0, 0, -6][i],
      rotation: 0,
      scale: 0.85,
      stagger: { each: 0.09, from: 'center' },
      ease: 'power2.inOut',
      scrollTrigger: reveal(fan),
    })

    gsap.from(feedback.querySelector('.feedback-menu'), {
      xPercent: 45,
      yPercent: 14,
      rotation: 9,
      scale: 0.85,
      ease: 'sine.inOut',
      scrollTrigger: reveal(feedback),
    })

    if (conditions.desktop) {
      const center = fan.querySelector('.staff-center')
      const moving = center.querySelector('img')
      const staffCopy = home.querySelector('.staff-copy')
      const feedbackCopy = home.querySelector('.feedback-copy')
      observer.observe(staffCopy)
      observer.observe(feedbackCopy)
      const gap = () => {
        const top = staffCopy.getBoundingClientRect().bottom
        const bottom = feedbackCopy.getBoundingClientRect().top
        const origin = center.getBoundingClientRect()
        return {
          y: (top + bottom - origin.top - origin.bottom) / 2,
          scale: Math.min(0.62, (bottom - top - 32) / origin.height),
        }
      }
      gsap.set(phone, { visibility: 'hidden' })
      // The gap shifts as the translated copy wraps. Cross it at the smallest scale.
      gsap
        .timeline({
          scrollTrigger: {
            trigger: center,
            start: 'center 43%',
            endTrigger: phone,
            end: 'center 52%',
            scrub: 0.3,
            invalidateOnRefresh: true,
          },
        })
        .to(
          moving,
          {
            y: () => gap().y,
            scale: () => gap().scale,
            rotation: -8,
            duration: 0.5,
            ease: 'sine.out',
          },
          0,
        )
        .to(
          moving,
          { x: () => offset(center, phone, 'left', 'width'), ease: 'power1.inOut', duration: 0.72 },
          0.14,
        )
        .to(
          moving,
          {
            y: () => offset(center, phone, 'top', 'height'),
            scale: () => phone.getBoundingClientRect().width / center.getBoundingClientRect().width,
            rotation: 0,
            duration: 0.5,
            ease: 'sine.in',
          },
          0.5,
        )
    } else {
      gsap.from(phone, {
        xPercent: -34,
        yPercent: -6,
        rotation: -5,
        ease: 'sine.inOut',
        scrollTrigger: reveal(feedback),
      })
    }

    gsap.from(gallery.children, {
      xPercent: (i) => (2.5 - i) * 86,
      yPercent: (i) => (i % 2 ? -7 : 7),
      scale: 0.8,
      stagger: { each: 0.05, from: 'center' },
      ease: 'power2.out',
      scrollTrigger: reveal(gallery),
    })

    observer.observe(home)
    return () => observer.disconnect()
  })

  return () => motion.revert()
}
