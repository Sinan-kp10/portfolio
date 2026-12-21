import React, { Fragment, useEffect, useRef } from 'react'
import './VariableProximity.css'

const radius = 115
const edge = Math.exp(-2)

export default function VariableProximity({ text }) {
  const paragraph = useRef(null)

  useEffect(() => {
    const root = paragraph.current
    const words = [...root.querySelectorAll('[data-word]')]
    const reduced = matchMedia('(prefers-reduced-motion: reduce)')
    let frame = 0
    let pointer

    function paint() {
      frame = 0
      // Read all positions before updating styles to avoid forced layouts.
      const values = words.map((word) => {
        const rect = word.getBoundingClientRect()
        const x = pointer.clientX - rect.left - rect.width / 2
        const y = pointer.clientY - rect.top - rect.height / 2
        const d2 = (x * x + y * y) / (radius * radius)
        return d2 >= 1 ? '' : ((Math.exp(-2 * d2) - edge) / (1 - edge)).toFixed(3)
      })
      words.forEach((word, i) => {
        if (word.style.getPropertyValue('--near') !== values[i]) {
          word.style.setProperty('--near', values[i])
        }
      })
    }

    function move(event) {
      if (reduced.matches) return
      pointer = event
      if (!frame) frame = requestAnimationFrame(paint)
    }

    function reset() {
      cancelAnimationFrame(frame)
      frame = 0
      words.forEach((word) => word.style.removeProperty('--near'))
    }

    root.addEventListener('pointermove', move)
    root.addEventListener('pointerleave', reset)
    root.addEventListener('pointercancel', reset)
    return () => {
      cancelAnimationFrame(frame)
      root.removeEventListener('pointermove', move)
      root.removeEventListener('pointerleave', reset)
      root.removeEventListener('pointercancel', reset)
    }
  }, [text])

  return (
    <p ref={paragraph}>
      <span className="proximity-visual" aria-hidden="true">
        {text.split(' ').map((word, index) => (
          <Fragment key={index}>
            {index > 0 && ' '}
            <span data-word="">{word}</span>
          </Fragment>
        ))}
      </span>
      <span className="proximity-label">{text}</span>
    </p>
  )
}
