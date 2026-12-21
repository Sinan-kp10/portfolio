import React, { useState, useEffect, useRef } from 'react'
import { UserRound, PanelsTopLeft, Layers, ArrowUpRight } from 'lucide-react'
import BrandMark from '../ui/BrandMark'
import { profile } from '../../data/content'
const sections = ['About', 'Projects', 'Skills']

export default function Navigation({ active }) {
  const [open, setOpen] = useState(false)
  const [hover, setHover] = useState(null)
  const toggle = useRef()
  const header = useRef()
  const position = sections.indexOf(hover ?? active)
  useEffect(() => {
    if (!open) return
    function dismiss(event) {
      if (!header.current.contains(event.target)) setOpen(false)
    }
    const desktop = matchMedia('(min-width:761px)')
    const close = () => setOpen(false)
    desktop.addEventListener('change', close)
    document.addEventListener('pointerdown', dismiss)
    document.addEventListener('focusin', dismiss)
    return () => {
      desktop.removeEventListener('change', close)
      document.removeEventListener('pointerdown', dismiss)
      document.removeEventListener('focusin', dismiss)
    }
  }, [open])
  return (
    <>
      <div className="readingProgress" />
      <header
        ref={header}
        onKeyDown={(e) => {
          if (open && e.key === 'Escape') {
            setOpen(false)
            toggle.current.focus()
          }
        }}
      >
        <div
          className="wrap bar"
          onClick={(e) => {
            if (e.target.closest('a')) {
              setOpen(false)
              setHover(null)
            }
          }}
        >
          <a className="logo" href="#Home" aria-label={profile.name + ' - Back to top'}>
            <BrandMark />
            <span>
              {profile.name.replace(/^S/i, '')}
              <em>.</em>
            </span>
          </a>
          <button
            ref={toggle}
            className="toggle"
            aria-label="Navigation"
            aria-controls="navigation"
            aria-expanded={open}
            onClick={() => setOpen(!open)}
          >
            <span />
            <span />
          </button>
          <nav
            id="navigation"
            aria-label="Main"
            className={open ? 'open' : ''}
            onMouseLeave={() => setHover(null)}
          >
            <div
              className="marker"
              style={{
                opacity: position < 0 ? 0 : 1,
                transform: 'translateX(' + Math.max(0, position) * 100 + '%)',
              }}
            />
            {sections.map((s, i) => {
              const Icon = [UserRound, PanelsTopLeft, Layers][i]
              return (
                <a
                  key={s}
                  href={'#' + s}
                  aria-current={active === s ? 'location' : undefined}
                  onMouseEnter={() => setHover(s)}
                  style={{ '--i': i }}
                >
                  <Icon size={17} />
                  {s}
                  <ArrowUpRight className="menuArrow" size={18} />
                </a>
              )
            })}
          </nav>
          <a
            className="btn talk"
            href="#Contact"
            aria-current={active === 'Contact' ? 'location' : undefined}
          >
            Let’s talk{' '}
            <span>
              <ArrowUpRight />
            </span>
          </a>
        </div>
      </header>
    </>
  )
}
