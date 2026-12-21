import React from 'react'
export function Heading({ children, hero = false }) {
  const Tag = hero ? 'h1' : 'h2'
  return (
    <Tag className={hero ? 'letters opening' : 'letters'} aria-label={children + '.'}>
      {Array.from(children + '.', (letter, index) => (
        <span aria-hidden="true" key={index} style={{ '--step': index / children.length }}>
          {letter === ' ' ? '\u00a0' : letter}
        </span>
      ))}
    </Tag>
  )
}
