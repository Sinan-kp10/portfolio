import React, { lazy, Suspense, useEffect, useRef, useState } from 'react'
import {
  PanelsTopLeft,
  Server,
  Database,
  BrainCircuit,
  GitBranch,
  Wrench,
  ArrowUpRight,
  X,
} from 'lucide-react'
import { Heading } from '../ui/Heading'
import { skills } from '../../data/content'
import './skills.css'

const FallingSkills = lazy(() => import('./FallingSkills'))
const placeholder = <div className="skillBox" aria-hidden="true" />

const icons = {
  Frontend: PanelsTopLeft,
  Backend: Server,
  Databases: Database,
  'AI integration': BrainCircuit,
  'Cloud & DevOps': GitBranch,
  Tools: Wrench,
}

export default function Skills() {
  const [active, setActive] = useState(null)
  const column = useRef(null)
  const [nearby, setNearby] = useState(false)
  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return
      setNearby(true)
      observer.disconnect()
    }, { rootMargin: '900px 0px' })
    observer.observe(column.current)
    return () => observer.disconnect()
  }, [])

  function select(name) {
    setActive(active === name ? null : name)
    const box = column.current.querySelector('.skillBox')
    if (box.getBoundingClientRect().top < 80) box.scrollIntoView({ block: 'center' })
  }
  return (
    <section id="Skills">
      <div className="skillColumn" ref={column}>
        <div className="skillIntro">
          <Heading>Skills</Heading>
          <Suspense fallback={placeholder}>
            {nearby ? <FallingSkills active={active} /> : placeholder}
          </Suspense>
        </div>
      </div>
      <div>
        {Object.entries(skills).map(([name, list]) => {
          const Icon = icons[name]
          const selected = active === name
          return (
            <div key={name} className="discipline">
              <h3>
                <button aria-pressed={selected} onClick={() => select(name)}>
                  <Icon />
                  {name}
                  {selected ? <X /> : <ArrowUpRight />}
                </button>
              </h3>
              <ul>
                {list.map((skill) => (
                  <li key={skill}>{skill}</li>
                ))}
              </ul>
            </div>
          )
        })}
      </div>
    </section>
  )
}
