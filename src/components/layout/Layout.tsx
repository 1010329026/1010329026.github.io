import { ReactNode, useRef } from 'react'
import Crosshair from '@/components/common/crosshair'
import SplashCursor from '@/components/common/SplashCursor'
import Header from './Header'
import Footer from './Footer'

interface LayoutProps {
  children: ReactNode
}

function Layout({ children }: LayoutProps) {
  const containerRef = useRef<HTMLDivElement>(null)

  return (
    <div
      ref={containerRef}
      className="relative bg-background font-body-md text-on-surface selection:bg-primary-container selection:text-on-primary-container overflow-x-hidden min-h-screen"
    >
      <Crosshair containerRef={containerRef} color="#60ff99" />
      <SplashCursor
        DENSITY_DISSIPATION={3.5}
        VELOCITY_DISSIPATION={2}
        PRESSURE={0.1}
        CURL={3}
        SPLAT_RADIUS={0.2}
        SPLAT_FORCE={6000}
        COLOR_UPDATE_SPEED={10}
        SHADING
        RAINBOW_MODE={false}
        COLOR="#A855F7"
      />
      <div className="scanline-overlay" />
      <div className="scanline-moving" />
      <div className="fixed inset-0 grid-bg opacity-20 pointer-events-none" />
      <Header />
      <main className="relative z-10">{children}</main>
      <Footer />
    </div>
  )
}

export default Layout
