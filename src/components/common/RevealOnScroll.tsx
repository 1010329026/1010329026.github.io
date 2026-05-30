import { ReactNode, useEffect, useRef } from 'react'

interface RevealOnScrollProps {
  children: ReactNode
  className?: string
  delay?: number
  onVisible?: () => void
}

function RevealOnScroll({
  children,
  className = '',
  delay,
  onVisible,
}: RevealOnScrollProps) {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const element = ref.current
    if (!element) return

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('active')
            onVisible?.()
          }
        })
      },
      {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px',
      },
    )

    observer.observe(element)
    return () => observer.disconnect()
  }, [onVisible])

  return (
    <div
      ref={ref}
      className={`reveal-on-scroll ${className}`}
      style={delay ? { transitionDelay: `${delay}ms` } : undefined}
    >
      {children}
    </div>
  )
}

export default RevealOnScroll
