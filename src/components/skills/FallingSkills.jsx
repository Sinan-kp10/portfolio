import React, { useEffect, useRef } from 'react'
import Matter from 'matter-js'
import { skills } from '../../data/content'
import { FaAws } from 'react-icons/fa'
import { Database, Workflow, Network, BookOpenText, PlugZap, CodeXml, Boxes } from 'lucide-react'
import {
  SiStrapi,
  SiGooglecloud,
  SiRedis,
  SiReact,
  SiJavascript,
  SiTypescript,
  SiHtml5,
  SiCss,
  SiTailwindcss,
  SiBootstrap,
  SiNodedotjs,
  SiExpress,
  SiGraphql,
  SiPrisma,
  SiMongodb,
  SiPostgresql,
  SiDocker,
  SiVercel,
  SiGit,
  SiFigma,
  SiPostman,
  SiLangchain,
  SiLanggraph,
} from 'react-icons/si'

const { Engine, Composite, Bodies, Body, Constraint } = Matter
const designs = {
  Strapi: [SiStrapi, 'white', '#4359bc'],
  'Google Cloud': [SiGooglecloud, '#4285f4', 'white'],
  Redis: [SiRedis, 'white', '#c4392c'],
  React: [SiReact, '#61dafb'],
  JavaScript: [SiJavascript, '#212121', '#f5df47'],
  TypeScript: [SiTypescript, 'white', '#2379c7'],
  HTML: [SiHtml5, 'white', '#e44c22'],
  CSS: [SiCss, 'white', '#147cbb'],
  'Tailwind CSS': [SiTailwindcss, '#31c8d4'],
  Bootstrap: [SiBootstrap, 'white', '#7619e8'],
  'Node.js': [SiNodedotjs, '#79c75c'],
  Express: [SiExpress, 'white'],
  'REST APIs': [Network, '#ffc878'],
  GraphQL: [SiGraphql, '#ff55bc'],
  Prisma: [SiPrisma, 'white', '#2d3748'],
  Microservices: [Boxes, '#e6c78b'],
  SQL: [Database, '#f5d28f'],
  PostgreSQL: [SiPostgresql, 'white', '#35698e'],
  MongoDB: [SiMongodb, '#17ba63', '#063c2d'],
  RAG: [BookOpenText, '#a6ddff'],
  LangChain: [SiLangchain, '#9be3b4'],
  LangGraph: [SiLanggraph, '#fafafa', '#17655c'],
  'Tool calling': [PlugZap, '#ffab69'],
  'CI/CD': [Workflow, '#9dcaff'],
  Docker: [SiDocker, 'white', '#117bc7'],
  AWS: [FaAws, '#ffb348'],
  Vercel: [SiVercel, 'white', '#090909'],
  Git: [SiGit, 'white', '#ed422c'],
  Figma: [SiFigma, '#ff9481'],
  Postman: [SiPostman, 'white', '#ff6c37'],
}
const names = Object.values(skills).flat()
export default function FallingSkills({ active }) {
  const box = useRef()
  const arrange = useRef(null)
  useEffect(() => {
    const area = box.current
    const tiles = [...area.querySelectorAll('.skillBlock')]
    const reduced = matchMedia('(prefers-reduced-motion: reduce)')
    let engine, bodies, origins, drag, frame, size, activeId, velocity, last, previous, started
    let group = null
    function unpin(body, i) {
      tiles[i]
        .getAnimations()
        .filter((a) => a.id === 'arrange')
        .forEach((a) => a.cancel())
      body.pinned = false
      body.collisionFilter.mask = 0xffffffff
      Body.setStatic(body, false)
      Matter.Sleeping.set(body, false)
    }
    function layout() {
      const list = skills[group] || []
      bodies.forEach((body, i) => {
        const slot = list.indexOf(names[i])
        if (body.pinned) unpin(body, i)
        if (slot < 0 || drag?.bodyB === body) return
        const { width, x, y } = origins[i]
        const columns = Math.min(4, list.length)
        const row = Math.floor(slot / columns)
        const count = Math.min(columns, list.length - row * columns)
        const target = {
          x: size.w / 2 + ((slot % columns) - (count - 1) / 2) * width * 1.36,
          y: size.h * (list.length > 4 ? 0.12 : 0.2) + row * width * 1.38,
        }
        const from = tiles[i].style.transform || 'none'
        if (!body.isStatic) Body.setStatic(body, true)
        body.pinned = true
        body.collisionFilter.mask = 0
        Body.setPosition(body, target)
        Body.setAngle(body, 0)
        const transform = 'translate(' + (target.x - x) + 'px,' + (target.y - y) + 'px)'
        tiles[i].style.transform = transform
        tiles[i].animate([{ transform: from }, { transform }], {
          id: 'arrange',
          duration: 540,
          delay: slot * 38,
          fill: 'backwards',
          easing: 'cubic-bezier(.2,.85,.25,1.08)',
        })
      })
      wake()
    }
    arrange.current = (name) => {
      group = name
      if (engine) layout()
      else if (name) start()
    }
    function clear() {
      cancelAnimationFrame(frame)
      frame = 0
      if (engine) {
        Composite.clear(engine.world, false)
        Engine.clear(engine)
      }
      engine = null
      drag = null
      delete area.dataset.phase
      tiles.forEach((tile) => {
        tile
          .getAnimations()
          .filter((a) => a.id === 'arrange')
          .forEach((a) => a.cancel())
        tile.style.removeProperty('transform')
      })
    }
    function wake() {
      if (frame || !engine) return
      previous = performance.now()
      frame = requestAnimationFrame(animate)
    }
    function animate(now) {
      bodies.forEach((body, i) => {
        if (!body.pinned && body.isStatic && now - started >= origins[i].delay) {
          Body.setStatic(body, false)
          Matter.Sleeping.set(body, false)
          Body.setVelocity(body, { x: (Math.random() - 0.5) * 3.6, y: -1 })
          Body.setAngularVelocity(body, (Math.random() - 0.5) * 0.065)
        }
      })
      const elapsed = Math.max(1, Math.min(33, now - previous))
      previous = now
      const steps = Math.max(1, Math.ceil(elapsed / 10))
      for (let i = 0; i < steps; i++) Engine.update(engine, elapsed / steps)
      bodies.forEach(({ position, angle }, i) => {
        const { x, y } = origins[i]
        tiles[i].style.transform =
          'translate(' +
          (position.x - x) +
          'px,' +
          (position.y - y) +
          'px) rotate(' +
          angle +
          'rad)'
      })
      frame =
        drag || bodies.some((b) => !b.pinned && (b.isStatic || !b.isSleeping))
          ? requestAnimationFrame(animate)
          : 0
    }
    function start(saved) {
      if (engine || reduced.matches) return
      engine = Engine.create({ enableSleeping: true })
      engine.gravity.y = 1
      const bounds = area.getBoundingClientRect()
      const { width: w, height: h } = bounds
      size = { w, h }
      const wall = (x, y, width, height) =>
        Bodies.rectangle(x, y, width, height, { isStatic: true })
      Composite.add(engine.world, [
        wall(-50, h / 2, 100, h + 200),
        wall(w + 50, h / 2, 100, h + 200),
        wall(w / 2, -50, w, 100),
        wall(w / 2, h + 50, w, 100),
      ])
      origins = tiles.map((tile, i) => {
        const r = tile.getBoundingClientRect()
        return {
          x: r.left - bounds.left + r.width / 2,
          y: r.top - bounds.top + r.height / 2,
          width: r.width,
          height: r.height,
          delay: 350 + (tiles.length - i) * 22 + Math.random() * 110,
        }
      })
      bodies = origins.map(({ x, y, width, height }, i) => {
        const body = Bodies.rectangle(x, y, width, height, {
          restitution: 0.32,
          friction: 0.55,
          chamfer: { radius: width * 0.19, quality: 2 },
        })
        if (saved) {
          Body.setAngle(body, saved[i].angle)
          const dx = (body.bounds.max.x - body.bounds.min.x) / 2
          const dy = (body.bounds.max.y - body.bounds.min.y) / 2
          Body.setPosition(body, {
            x: Math.max(dx, Math.min(w - dx, saved[i].x * w)),
            y: Math.max(dy, Math.min(h - dy, saved[i].y * h)),
          })
        } else Body.setStatic(body, true)
        return body
      })
      Composite.add(engine.world, bodies)
      area.dataset.phase = 'fall'
      started = previous = performance.now()
      frame = requestAnimationFrame(animate)
      if (group) layout()
    }
    function point(e) {
      const r = area.getBoundingClientRect()
      return { x: e.clientX - r.left, y: e.clientY - r.top }
    }
    function down(e) {
      if (e.button !== 0 || drag) return
      start()
      const i = tiles.indexOf(e.target)
      if (i < 0 || area.dataset.phase !== 'fall') return
      activeId = e.pointerId
      last = { ...point(e), time: e.timeStamp }
      velocity = { x: 0, y: 0 }
      unpin(bodies[i], i)
      wake()
      tiles[i].setPointerCapture(e.pointerId)
      tiles[i].classList.add('held')
      drag = Constraint.create({
        pointA: point(e),
        bodyB: bodies[i],
        length: 0,
        stiffness: 0.2,
        damping: 0.2,
      })
      Composite.add(engine.world, drag)
    }
    function move(e) {
      if (area.dataset.phase !== 'fall') return
      const p = point(e)
      if (drag) {
        if (e.pointerId !== activeId) return
        const dt = Math.max(8, e.timeStamp - last.time)
        const speed = (v) => Math.max(-18, Math.min(18, (v * 16.67) / dt))
        velocity = { x: speed(p.x - last.x), y: speed(p.y - last.y) }
        last = { ...p, time: e.timeStamp }
        drag.pointA = {
          x: Math.max(0, Math.min(size.w, p.x)),
          y: Math.max(0, Math.min(size.h, p.y)),
        }
        return
      }
      if (e.target.closest('.skillBlock')) return
      for (const body of bodies) {
        const dx = body.position.x - p.x,
          dy = body.position.y - p.y
        const distance = Math.hypot(dx, dy)
        if (!body.isStatic && distance < 68 && distance > 0) {
          const strength = ((1 - distance / 68) * 0.002 * body.mass) / distance
          wake()
          Body.applyForce(body, body.position, { x: dx * strength, y: dy * strength })
        }
      }
    }
    function release(e) {
      e.target.classList.remove('held')
      if (!drag || activeId !== e.pointerId) return
      Composite.remove(engine.world, drag)
      Body.setVelocity(
        drag.bodyB,
        e.type === 'pointerup' && e.timeStamp - last.time < 100 ? velocity : { x: 0, y: 0 },
      )
      drag = null
    }
    const listeners = {
      pointerdown: down,
      pointermove: move,
      pointerup: release,
      pointercancel: release,
      lostpointercapture: release,
    }
    for (const [event, fn] of Object.entries(listeners)) area.addEventListener(event, fn)
    const view = new IntersectionObserver(
      ([entry]) => {
        if (entry.intersectionRatio >= 0.55) start()
      },
      { threshold: 0.55 },
    )
    view.observe(area)
    const resize = new ResizeObserver(() => {
      if (!engine || !area.clientWidth) return
      const saved = bodies.map((b) => ({
        x: b.position.x / size.w,
        y: b.position.y / size.h,
        angle: b.angle,
      }))
      clear()
      start(saved)
    })
    resize.observe(area)
    reduced.addEventListener('change', clear)
    return () => {
      arrange.current = null
      clear()
      resize.disconnect()
      view.disconnect()
      reduced.removeEventListener('change', clear)
      for (const [event, fn] of Object.entries(listeners)) area.removeEventListener(event, fn)
    }
  }, [])

  useEffect(() => {
    arrange.current?.(active)
  }, [active])

  return (
    <div className={active ? 'skillBox focused' : 'skillBox'} ref={box} aria-hidden="true">
      <div className="skillRack">
        {names.map((name) => {
          const [Icon, color, background = '#282e39'] = designs[name] || [CodeXml, 'white']
          return (
            <span
              className={skills[active]?.includes(name) ? 'skillBlock selected' : 'skillBlock'}
              key={name}
              data-skill={name}
              style={{ color, background }}
            >
              <Icon />
            </span>
          )
        })}
      </div>
    </div>
  )
}
