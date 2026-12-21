import React from 'react'
import { skills } from '../../data/content'

export default function Ribbon({ pathRef }) {
  const words = [skills.Frontend[0], ...skills.Backend.slice(0, 3), ...skills.Frontend.slice(1, 3)]
  return (
    <div className="ribbon" aria-hidden="true">
      <svg viewBox="0 0 1440 184" preserveAspectRatio="xMidYMid slice">
        <defs>
          <path id="wave" d="M-120 70 C540 240 850 -40 1560 104" />
        </defs>
        <use href="#wave" stroke="currentColor" strokeWidth="96" fill="none" />
        <text dy="16">
          <textPath ref={pathRef} href="#wave">
            {Array.from({ length: 5 }, (_, i) =>
              words.map((word, j) => (
                <tspan key={i + '-' + j}>
                  {word}
                  <tspan fill="var(--accent)">　✳　</tspan>
                </tspan>
              )),
            )}
          </textPath>
        </text>
      </svg>
    </div>
  )
}
