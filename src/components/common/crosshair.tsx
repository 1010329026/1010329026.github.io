import React, { useEffect, useRef, RefObject } from 'react'
import { gsap } from 'gsap'

const lerp = (a: number, b: number, n: number): number => (1 - n) * a + n * b

const getMousePos = (
  e: Event,
  container?: HTMLElement | null,
): { x: number; y: number } => {
  const mouseEvent = e as MouseEvent
  if (container) {
    const bounds = container.getBoundingClientRect()
    return {
      x: mouseEvent.clientX - bounds.left,
      y: mouseEvent.clientY - bounds.top,
    }
  }
  return { x: mouseEvent.clientX, y: mouseEvent.clientY }
}

interface CrosshairProps {
  color?: string
  containerRef?: RefObject<HTMLElement> | null
}

const Crosshair: React.FC<CrosshairProps> = ({
  color = 'white',
  containerRef = null,
}) => {
  const lineHorizontalRef = useRef<HTMLDivElement>(null)
  const lineVerticalRef = useRef<HTMLDivElement>(null)
  const filterXRef = useRef<SVGFETurbulenceElement>(null)
  const filterYRef = useRef<SVGFETurbulenceElement>(null)

  useEffect(() => {
    let mouse = { x: 0, y: 0 }
    let rafId = 0
    let isActive = true

    const handleMouseMove = (ev: Event) => {
      const mouseEvent = ev as MouseEvent
      mouse = getMousePos(mouseEvent, containerRef?.current ?? null)

      if (containerRef?.current) {
        const bounds = containerRef.current.getBoundingClientRect()
        const isInside =
          mouseEvent.clientX >= bounds.left &&
          mouseEvent.clientX <= bounds.right &&
          mouseEvent.clientY >= bounds.top &&
          mouseEvent.clientY <= bounds.bottom

        gsap.to(
          [lineHorizontalRef.current, lineVerticalRef.current].filter(Boolean),
          { opacity: isInside ? 1 : 0, duration: 0.2 },
        )
      }
    }

    const target: HTMLElement | Window = containerRef?.current || window
    target.addEventListener('mousemove', handleMouseMove)

    const renderedStyles: {
      [key: string]: { previous: number; current: number; amt: number }
    } = {
      tx: { previous: 0, current: 0, amt: 0.15 },
      ty: { previous: 0, current: 0, amt: 0.15 },
    }

    gsap.set(
      [lineHorizontalRef.current, lineVerticalRef.current].filter(Boolean),
      { opacity: 0 },
    )

    const render = () => {
      if (!isActive) return

      renderedStyles.tx.current = mouse.x
      renderedStyles.ty.current = mouse.y

      for (const key in renderedStyles) {
        const style = renderedStyles[key]
        style.previous = lerp(style.previous, style.current, style.amt)
      }

      if (lineHorizontalRef.current && lineVerticalRef.current) {
        gsap.set(lineVerticalRef.current, { x: renderedStyles.tx.previous })
        gsap.set(lineHorizontalRef.current, { y: renderedStyles.ty.previous })
      }

      rafId = requestAnimationFrame(render)
    }

    const onMouseMove = (_ev: Event) => {
      renderedStyles.tx.previous = renderedStyles.tx.current = mouse.x
      renderedStyles.ty.previous = renderedStyles.ty.current = mouse.y

      gsap.to(
        [lineHorizontalRef.current, lineVerticalRef.current].filter(Boolean),
        {
          duration: 0.9,
          ease: 'Power3.easeOut',
          opacity: 1,
        },
      )

      cancelAnimationFrame(rafId)
      rafId = requestAnimationFrame(render)

      target.removeEventListener('mousemove', onMouseMove)
    }

    target.addEventListener('mousemove', onMouseMove)

    const primitiveValues = { turbulence: 0 }

    const tl = gsap
      .timeline({
        paused: true,
        onStart: () => {
          if (lineHorizontalRef.current) {
            lineHorizontalRef.current.style.filter = 'url(#filter-noise-x)'
          }
          if (lineVerticalRef.current) {
            lineVerticalRef.current.style.filter = 'url(#filter-noise-y)'
          }
        },
        onUpdate: () => {
          if (filterXRef.current && filterYRef.current) {
            filterXRef.current.setAttribute(
              'baseFrequency',
              primitiveValues.turbulence.toString(),
            )
            filterYRef.current.setAttribute(
              'baseFrequency',
              primitiveValues.turbulence.toString(),
            )
          }
        },
        onComplete: () => {
          if (lineHorizontalRef.current && lineVerticalRef.current) {
            lineHorizontalRef.current.style.filter = 'none'
            lineVerticalRef.current.style.filter = 'none'
          }
        },
      })
      .to(primitiveValues, {
        duration: 0.5,
        ease: 'power1',
        startAt: { turbulence: 1 },
        turbulence: 0,
      })

    const enter = () => tl.restart()
    const leave = () => {
      tl.pause(0)
      if (lineHorizontalRef.current && lineVerticalRef.current) {
        lineHorizontalRef.current.style.filter = 'none'
        lineVerticalRef.current.style.filter = 'none'
      }
    }

    const interactiveElements: NodeListOf<HTMLElement> = containerRef?.current
      ? containerRef.current.querySelectorAll('a, button')
      : document.querySelectorAll('a, button')

    interactiveElements.forEach((element) => {
      element.addEventListener('mouseenter', enter)
      element.addEventListener('mouseleave', leave)
    })

    return () => {
      isActive = false
      cancelAnimationFrame(rafId)
      target.removeEventListener('mousemove', handleMouseMove)
      target.removeEventListener('mousemove', onMouseMove)
      interactiveElements.forEach((element) => {
        element.removeEventListener('mouseenter', enter)
        element.removeEventListener('mouseleave', leave)
      })
      tl.kill()
    }
  }, [containerRef])

  return (
    <div
      className="cursor"
      style={{
        position: containerRef ? 'absolute' : 'fixed',
        top: 0,
        left: 0,
        width: '100%',
        height: '100%',
        pointerEvents: 'none',
        zIndex: 10000,
      }}
    >
      <svg
        style={{
          position: 'absolute',
          left: 0,
          top: 0,
          width: '100%',
          height: '100%',
        }}
      >
        <defs>
          <filter id="filter-noise-x">
            <feTurbulence
              type="fractalNoise"
              baseFrequency="0.000001"
              numOctaves="1"
              ref={filterXRef}
            />
            <feDisplacementMap in="SourceGraphic" scale="40" />
          </filter>
          <filter id="filter-noise-y">
            <feTurbulence
              type="fractalNoise"
              baseFrequency="0.000001"
              numOctaves="1"
              ref={filterYRef}
            />
            <feDisplacementMap in="SourceGraphic" scale="40" />
          </filter>
        </defs>
      </svg>
      <div
        ref={lineHorizontalRef}
        style={{
          position: 'absolute',
          width: '100%',
          height: '1px',
          background: color,
          pointerEvents: 'none',
          transform: 'translateY(50%)',
          opacity: 0,
          boxShadow: `0 0 6px ${color}`,
        }}
      />
      <div
        ref={lineVerticalRef}
        style={{
          position: 'absolute',
          height: '100%',
          width: '1px',
          background: color,
          pointerEvents: 'none',
          transform: 'translateX(50%)',
          opacity: 0,
          boxShadow: `0 0 6px ${color}`,
        }}
      />
    </div>
  )
}

export default Crosshair
