import React, { useLayoutEffect, useRef } from 'react'
import Navigation from '../components/layout/Navigation'
import OpeningSequence from '../components/ui/OpeningSequence'
import TargetCursor from '../components/ui/TargetCursor'
import Ribbon from '../components/ui/Ribbon'
import Hero from '../components/sections/Hero'
import About from '../components/sections/About'
import Projects from '../components/projects/Projects'
import Skills from '../components/skills/Skills'
import Contact from '../components/sections/Contact'
import usePortfolioScroll from '../hooks/usePortfolioScroll'

export default function PortfolioPage() {
  const ribbonPath = useRef(null)
  const active = usePortfolioScroll(ribbonPath)
  useLayoutEffect(() => {
    if (location.hash && performance.getEntriesByType('navigation')[0]?.type === 'navigate') {
      document.getElementById(location.hash.slice(1))?.scrollIntoView({ behavior: 'instant' })
    }
  }, [])
  return (
    <>
      <OpeningSequence />
      <TargetCursor
        spinDuration={2}
        hideDefaultCursor
        parallaxOn
        targetSelector="a, button"
        blendMode="normal"
        cursorColor="var(--accent)"
      />
      <Navigation active={active} />
      <main className="wrap">
        <Hero />
        <Ribbon pathRef={ribbonPath} />
        <About />
        <Projects />
        <Skills />
        <Contact />
      </main>
    </>
  )
}
