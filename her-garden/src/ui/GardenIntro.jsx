import { useLayoutEffect, useRef } from 'react'
import gsap from 'gsap'
import atlas from '../garden-atlas.json'
import './garden-intro.css'

function GardenStem({ name, side }) {
  const { x, y, w, h } = atlas.sprites.find(sprite => sprite.name === name)
  return (
    <div className={`intro-stem intro-stem--${side}`} style={{
      aspectRatio: `${w} / ${h}`,
      backgroundSize: `${100 * atlas.width / w}% ${100 * atlas.height / h}%`,
      backgroundPosition: `${100 * x / (atlas.width - w)}% ${100 * y / (atlas.height - h)}%`,
    }} />
  )
}

export default function GardenIntro({ ready, onReveal, onFinish }) {
  const panel = useRef(null)

  useLayoutEffect(() => {
    const motion = gsap.matchMedia()
    motion.add({ reduced: '(prefers-reduced-motion: reduce)', full: '(prefers-reduced-motion: no-preference)' }, ({ conditions }) => {
      const reveal = gsap.timeline({ onComplete: onReveal })
      if (conditions.reduced) {
        reveal.to({}, { duration: 0.85 })
        return
      }
      reveal.from('.intro-stem', { opacity: 0, y: 16, duration: 1.1, stagger: 0.09 }, 0)
        .from('.intro-word', { yPercent: 110, rotate: 4, duration: 0.85, stagger: 0.13, ease: 'power3.out' }, 0.12)
        .from('.intro-underline', { scaleX: 0, duration: 0.65, ease: 'sine.inOut' }, 0.9)
        .to({}, { duration: 0.35 })
    }, panel)
    return () => motion.revert()
  }, [onReveal])

  useLayoutEffect(() => {
    if (!ready) return
    const fade = gsap.to(panel.current, {
      opacity: 0,
      duration: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 0.15 : 0.85,
      ease: 'sine.inOut',
      onComplete: onFinish,
    })
    return () => fade.kill()
  }, [ready, onFinish])

  return (
    <div className="garden-intro" ref={panel} role="status" aria-label="This is for you. Loading the garden.">
      <div aria-hidden="true" className="intro-flowers">
        <GardenStem name="poppy_peach" side="left" />
        <GardenStem name="bud_cosmos" side="right" />
      </div>
      <h1 className="intro-title" aria-hidden="true">
        <span className="intro-line"><span className="intro-word">This</span>{' '}<span className="intro-word">is</span></span>{' '}
        <span className="intro-line"><span className="intro-word">for</span>{' '}<em className="intro-word">you<i className="intro-underline" /></em></span>
      </h1>
    </div>
  )
}
