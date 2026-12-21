import React from 'react'
import { profile } from '../../data/content'
import { Heading } from '../ui/Heading'
import VariableProximity from '../ui/VariableProximity'

export default function About() {
  return (
    <section id="About">
      <Heading>About me</Heading>
      <div className="bio">
        {profile.about.map((text) => (
          <VariableProximity key={text} text={text} />
        ))}
      </div>
    </section>
  )
}
