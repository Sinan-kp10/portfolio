import { useLayoutEffect, useState } from 'react'

export default function usePortfolioScroll(path) {
  const [active, setActive] = useState('Home')
  useLayoutEffect(() => {
    const blocks = [...document.querySelectorAll('section')]
    const bio = document.querySelector('#About .bio')
    const el = path.current
    const ribbon = el.closest('.ribbon')
    const cards = [...document.querySelectorAll('.deck article')]
    const titles = [...document.querySelectorAll('h2.letters')]
    const reduce = matchMedia('(prefers-reduced-motion: reduce)')
    const clamp = (n) => Math.max(0, Math.min(n, 1))
    let frame
    function render() {
      frame = 0
      const height = innerHeight
      const { top, height: h } = ribbon.getBoundingClientRect()
      const progress = reduce.matches ? 0 : clamp((height - top) / (height + h))
      const positions = cards.map((c) => c.getBoundingClientRect())
      const headings = titles.map((t) => t.getBoundingClientRect().top)
      const rect = bio.getBoundingClientRect()
      const distance = Math.max(height * 0.44, rect.height - height * 0.17)
      const read = clamp((height * 0.94 - rect.top) / distance)
      const atEnd = height + scrollY >= document.documentElement.scrollHeight - 3
      const current = blocks.findLast((block) => block.getBoundingClientRect().top < height * 0.38)
      setActive(atEnd ? 'Contact' : current?.id || 'Home')

      bio.style.setProperty('--read', read * 115 - 15 + '%')
      document.documentElement.style.setProperty('--offset', Math.min(scrollY * 0.09, 65) + 'px')
      el.setAttribute('startOffset', String(-80 - progress * 740))
      cards.forEach((card, i) => {
        // Measure the outer card so the inner panel's tilt cannot affect its own progress.
        const distance = Math.min(positions[i].height, height * 0.72)
        const entry = clamp((height - positions[i].top) / distance)
        const tilt = 18 * (1 - entry)
        card.style.setProperty('--tilt', tilt.toFixed(2) + 'deg')
        const next = positions[i + 1]
        const depth =
          !next || reduce.matches || height < 700
            ? 0
            : clamp(1 - (next.top - positions[i].top - 14) / positions[i].height)
        card.style.setProperty('--depth', depth.toFixed(3))
      })
      titles.forEach((title, i) => {
        const amount = reduce.matches
          ? 1
          : clamp((height - headings[i]) / Math.min(245, height * 0.31))
        title.style.setProperty('--amount', amount.toFixed(3))
      })
    }
    function schedule() {
      if (!frame) frame = requestAnimationFrame(render)
    }
    render()
    const observer = new ResizeObserver(schedule)
    observer.observe(document.body)
    window.addEventListener('scroll', schedule, { passive: true })
    window.addEventListener('resize', schedule)
    reduce.addEventListener('change', schedule)
    return () => {
      observer.disconnect()
      window.removeEventListener('scroll', schedule)
      window.removeEventListener('resize', schedule)
      reduce.removeEventListener('change', schedule)
      cancelAnimationFrame(frame)
    }
  }, [path])
  return active
}
