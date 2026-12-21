import React, { useRef } from 'react'
import { ArrowUpRight, BookOpen, X } from 'lucide-react'
import { FaGithub } from 'react-icons/fa'

function trackPointer(event) {
  if (event.pointerType !== 'mouse') return
  // Measure the stationary preview area, not the rotating devices.
  const preview = event.currentTarget
  const rect = preview.getBoundingClientRect()
  const normalize = (v) => Math.max(-1, Math.min(1, v * 2 - 1))
  const x = normalize((event.clientX - rect.left) / rect.width)
  const y = normalize((event.clientY - rect.top) / rect.height)
  preview.style.setProperty('--pointer-x', x.toFixed(3))
  preview.style.setProperty('--pointer-y', y.toFixed(3))
  preview.dataset.tracking = 'true'
}

function resetPointer(event) {
  delete event.currentTarget.dataset.tracking
}

function ProjectLinks({ item }) {
  return (
    <div className="projectLinks">
      <a href={item.demo} target="_blank" rel="noopener noreferrer">
        Live demo <ArrowUpRight size={18} />
      </a>
      <a className="repoLink" href={item.repo} target="_blank" rel="noopener noreferrer">
        <FaGithub /> GitHub
      </a>
    </div>
  )
}

export default function ProjectCard({ item, index }) {
  const dialog = useRef()
  const src = (phone) => '/projects/' + item.id + (phone ? '-phone' : '-preview') + '.jpg'
  return (
    <article data-project={item.id} style={{ '--index': index }}>
      <div className="projectPanel">
        <div className="caption">
          <small>
            0{index + 1} <span /> {item.type}
          </small>
          <h3>{item.name}</h3>
          <p>{item.summary}</p>
          <div className="tags">
            {item.stack.map((tag) => (
              <span key={tag}>{tag}</span>
            ))}
          </div>
          <ProjectLinks item={item} />
          <button
            className="card"
            aria-label={item.name + ' case study'}
            onClick={() => dialog.current.showModal()}
          >
            <BookOpen size={17} /> View case study
          </button>
        </div>
        <div
          className="showroom"
          onPointerMove={trackPointer}
          onPointerLeave={resetPointer}
          onPointerCancel={resetPointer}
        >
          <div className="devicePair">
            <span className="desktopFrame">
              <span className="chrome" aria-hidden="true">
                <span />
              </span>
              <img
                src={src(false)}
                alt=""
                width="1366"
                height="840"
              />
            </span>
            <span className="phoneFrame">
              <img
                src={src(true)}
                alt=""
                width="390"
                height="844"
              />
            </span>
          </div>
        </div>
      </div>
      <dialog
        ref={dialog}
        aria-label={item.name}
        onClick={(e) => {
          if (e.target === dialog.currentTarget) dialog.current.close()
        }}
      >
        <div>
          <button className="close" aria-label="Close" onClick={() => dialog.current.close()}>
            <X />
          </button>
          <small>{item.type}</small>
          <h2>{item.name}</h2>
          <strong>The challenge</strong>
          <p>{item.problem}</p>
          <strong>What I built</strong>
          <p>{item.solution}</p>
          {item.stack.join('  /  ')}
          <ProjectLinks item={item} />
        </div>
      </dialog>
    </article>
  )
}
