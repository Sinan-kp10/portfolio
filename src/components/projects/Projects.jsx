import React from 'react'
import { projects } from '../../data/content'
import ProjectCard from './ProjectCard'
import { Heading } from '../ui/Heading'
export default function Projects() {
  return (
    <section id="Projects">
      <Heading>Selected projects</Heading>
      <div className="deck">
        {projects.map((item, index) => (
          <ProjectCard key={item.id} {...{ item, index }} />
        ))}
      </div>
    </section>
  )
}
