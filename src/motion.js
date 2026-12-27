import { useEffect, useRef } from 'react'

const pending = new WeakMap()

export function trackPointer(event) {
  if (event.pointerType !== 'mouse' || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
  const element = event.currentTarget
  if (pending.has(element)) return
  const clientX = event.clientX
  const clientY = event.clientY
  const frame = requestAnimationFrame(() => {
    pending.delete(element)
    const bounds = element.getBoundingClientRect()
    const x = Math.max(0, Math.min(1, (clientX - bounds.left) / bounds.width))
    const y = Math.max(0, Math.min(1, (clientY - bounds.top) / bounds.height))
    element.style.setProperty('--pointer-x', `${x * 100}%`)
    element.style.setProperty('--pointer-y', `${y * 100}%`)
    element.style.setProperty('--move-x', `${(x - .5) * 14}px`)
    element.style.setProperty('--move-y', `${(y - .5) * 14}px`)
    element.style.setProperty('--tilt-x', `${(.5 - y) * 5}deg`)
    element.style.setProperty('--tilt-y', `${(x - .5) * 5}deg`)
  })
  pending.set(element, frame)
}

export function resetPointer(event) {
  const element = event.currentTarget
  if (pending.has(element)) cancelAnimationFrame(pending.get(element))
  pending.delete(element)
  for (const property of ['--pointer-x', '--pointer-y', '--move-x', '--move-y', '--tilt-x', '--tilt-y']) {
    element.style.removeProperty(property)
  }
}

export function usePageMotion() {
  const progress = useRef(null)
  useEffect(() => {
    const root = progress.current?.closest('.site')
    const anchor = window.location.hash.slice(1)
    let anchorFrame = 0
    if (['top', 'about', 'work', 'strengths', 'contact'].includes(anchor)) {
      anchorFrame = requestAnimationFrame(() => document.getElementById(anchor)?.scrollIntoView({ behavior: 'instant' }))
    }
    let disposed = false
    let cleanup
    // Keep the animation engine off the critical rendering path.
    const frame = requestAnimationFrame(() => {
      import('./scrollMotion').then(({ installScrollMotion }) => {
        if (!disposed && root) cleanup = installScrollMotion(root, progress.current)
      }).catch(() => {})
    })
    return () => {
      disposed = true
      cancelAnimationFrame(frame)
      if (anchorFrame) cancelAnimationFrame(anchorFrame)
      cleanup?.()
    }
  }, [])
  return progress
}
