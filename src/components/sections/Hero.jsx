import React from 'react'
import { ArrowDown, ArrowUpRight } from 'lucide-react'
import { profile } from '../../data/content'
import { Heading } from '../ui/Heading'
export default function Hero() {
  return (
    <section id="Home">
      <div className="intro">
        <Heading hero>{`Hi, I’m ${profile.name}`}</Heading>
        <div className="role">
          {profile.role.split(' ').map((word, index) => (
            <React.Fragment key={index}>
              {index > 0 && ' '}
              <span style={{ '--word': index }}>{word}</span>
            </React.Fragment>
          ))}
          <svg aria-hidden="true" viewBox="0 0 180 14" preserveAspectRatio="none">
            <path d="M2 11 Q84 -2 178 7" strokeWidth="5" strokeLinecap="round" fill="none" />
          </svg>
        </div>
        <p>{profile.intro}</p>
        <div className="actions">
          <a className="btn" href="#Projects">
            View projects <ArrowDown />
          </a>
          <a className="btn outline" href="#Contact">
            Contact me <ArrowUpRight />
          </a>
        </div>
      </div>
      <div className="hero">
        <img src="/hero.png" alt="Illustration of a developer in a hoodie coding over coffee" />
      </div>
    </section>
  )
}
