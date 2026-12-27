import gsap from './vendor/gsap/index.js'
import { ScrollTrigger } from './vendor/gsap/ScrollTrigger.js'

gsap.registerPlugin(ScrollTrigger)

export function installScrollMotion(root, progress) {
  const media = gsap.matchMedia()
  media.add('(prefers-reduced-motion: no-preference)', () => {
    const batches = []
    const context = gsap.context(() => {
      if (progress) {
        const setProgress = gsap.quickSetter(progress, 'scaleX')
        ScrollTrigger.create({
          start: 0, end: 'max',
          onUpdate: self => setProgress(self.progress),
        })
      }

      gsap.utils.toArray('[data-motion-section]').forEach(section => {
        const title = section.querySelectorAll('.section-title__word')
        if (title.length) {
          gsap.fromTo(title, { yPercent: 110, scaleY: .72, scaleX: 1.06 }, {
            yPercent: 0, scaleY: 1, scaleX: 1, duration: 1.45, ease: 'power4.out',
            transformOrigin: 'left bottom', clearProps: 'transform',
            scrollTrigger: { trigger: section.querySelector('.section-title'), start: 'top 88%', once: true },
          })
        }
        const items = section.querySelectorAll('[data-motion-item]')
        if (items.length) {
          gsap.set(items, { y: 55, scaleY: .94, transformOrigin: 'center top' })
          ScrollTrigger.batch(items, {
            start: 'top 91%', once: true, interval: .12, batchMax: 4,
            onEnter: batch => {
              batches.push(gsap.context(() => gsap.to(batch, {
                y: 0, scaleY: 1, duration: 1.15, stagger: .13, ease: 'power3.out',
                transformOrigin: 'center top', clearProps: 'transform', overwrite: 'auto',
              }), root))
            },
          })
        }
      })

      gsap.utils.toArray('.project__visual').forEach(visual => {
        gsap.fromTo(visual, { clipPath: 'inset(100% 0 0 0)' }, {
          clipPath: 'inset(0% 0 0 0)', duration: 1.35, ease: 'power3.inOut',
          clearProps: 'clipPath',
          scrollTrigger: { trigger: visual, start: 'top 92%', once: true },
        })
      })
    }, root)

    const desktop = gsap.matchMedia()
    desktop.add('(min-width: 900px) and (pointer: fine)', () => {
      const parallax = gsap.context(() => {
        gsap.utils.toArray('.project__visual img').forEach(image => {
          gsap.fromTo(image, { yPercent: -3, scale: 1.08 }, {
            yPercent: 3, scale: 1.08, ease: 'none',
            scrollTrigger: {
              trigger: image.closest('.project__visual'),
              start: 'top bottom', end: 'bottom top', scrub: .8,
            },
          })
        })
      }, root)
      return () => parallax.revert()
    })
    return () => { desktop.revert(); batches.forEach(batch => batch.revert()); context.revert() }
  })
  return () => media.revert()
}
