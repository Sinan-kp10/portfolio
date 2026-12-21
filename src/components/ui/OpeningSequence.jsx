import React, { useEffect, useState } from 'react'
import BrandMark from './BrandMark'
import { profile } from '../../data/content'
import './OpeningSequence.css'

export default function OpeningSequence() {
  const [visible, setVisible] = useState(
    () => !window.matchMedia('(prefers-reduced-motion: reduce)').matches,
  )

  useEffect(() => {
    if (!visible) return
    const dismiss = () => setVisible(false)
    const events = ['keydown', 'pointerdown', 'wheel', 'touchmove']
    events.forEach((event) => window.addEventListener(event, dismiss, { passive: true }))
    return () => events.forEach((event) => window.removeEventListener(event, dismiss))
  }, [visible])

  if (!visible) return null
  return (
    <div
      className="openingSequence"
      aria-hidden="true"
      onAnimationStart={(event) => {
        if (event.animationName === 'openCurtain') event.currentTarget.dataset.revealing = ''
      }}
      onAnimationEnd={(event) => {
        if (event.animationName === 'openCurtain') setVisible(false)
      }}
    >
      <div className="openingSignature">
        <BrandMark stroke="currentColor" strokeWidth=".55" />
        {Array.from(profile.name.replace(/^S/i, '') + '.').map((letter, index) => (
          <span key={index} style={{ '--order': index }}>{letter}</span>
        ))}
      </div>
    </div>
  )
}
