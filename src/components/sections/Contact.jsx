import React from 'react'
import { Mail } from 'lucide-react'
import { FaGithub, FaLinkedin } from 'react-icons/fa'
import { profile } from '../../data/content'
const mail = 'mailto:' + profile.email

function Socials() {
  return (
    <footer>
      <a href={mail} aria-label="Email" title="Email">
        <Mail />
      </a>
      <a target="_blank" rel="noopener noreferrer" href={profile.github} aria-label="GitHub">
        <FaGithub />
      </a>
      <a target="_blank" rel="noopener noreferrer" href={profile.linkedin} aria-label="LinkedIn">
        <FaLinkedin />
      </a>
    </footer>
  )
}

function ContactPanel() {
  return (
    <div className="contactPanel">
      <div>
        <h2>
          Let’s talk<em>.</em>
        </h2>
        <p>Have an idea in mind? Let's bring it to life.</p>
      </div>
      <div className="inquiries">
        <a className="btn" href={mail + '?subject=Project%20inquiry'}>
          Discuss a project <Mail />
        </a>
      </div>
    </div>
  )
}

export default function Contact() {
  return (
    <section id="Contact">
      <ContactPanel />
      <Socials />
    </section>
  )
}
