import { useState } from 'react'
import { navItems } from '@/data/siteContent'
import { scrollToSection, useActiveSection } from '@/hooks/useActiveSection'
import MaterialIcon from '@/components/common/MaterialIcon'

function Header() {
  const activeSection = useActiveSection()
  const [mobileOpen, setMobileOpen] = useState(false)

  const handleNavClick = (id: string) => {
    scrollToSection(id)
    setMobileOpen(false)
  }

  return (
    <header className="fixed top-0 w-full z-50 bg-background/80 backdrop-blur-md border-b border-outline-variant shadow-[0_0_15px_rgba(0,228,121,0.2)]">
      <div className="flex justify-between items-center px-lg py-sm max-w-container-max mx-auto">
        <button
          type="button"
          onClick={() => handleNavClick('home')}
          className="font-display-lg text-display-lg text-primary-fixed logo-pulse"
          aria-label="Go to home"
        >
          Q
        </button>

        <nav className="hidden md:flex gap-md">
          {navItems.map((item) => {
            const isActive = activeSection === item.id
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNavClick(item.id)}
                className={
                  isActive
                    ? 'text-primary-fixed font-bold border-b-2 border-primary-fixed pb-1 font-label-caps text-label-caps hover:drop-shadow-[0_0_8px_rgba(96,255,153,0.6)] transition-all'
                    : 'text-on-surface-variant font-medium font-label-caps text-label-caps hover:text-primary-fixed hover:drop-shadow-[0_0_8px_rgba(96,255,153,0.6)] transition-all'
                }
              >
                {item.label}
              </button>
            )
          })}
        </nav>

        <button
          type="button"
          className="md:hidden text-primary-fixed"
          onClick={() => setMobileOpen((open) => !open)}
          aria-label="Toggle menu"
        >
          <MaterialIcon name={mobileOpen ? 'close' : 'menu'} />
        </button>
      </div>

      {mobileOpen && (
        <nav className="md:hidden border-t border-outline-variant bg-background/95 px-lg py-md flex flex-col gap-sm">
          {navItems.map((item) => {
            const isActive = activeSection === item.id
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNavClick(item.id)}
                className={
                  isActive
                    ? 'text-left text-primary-fixed font-bold font-label-caps text-label-caps'
                    : 'text-left text-on-surface-variant font-medium font-label-caps text-label-caps hover:text-primary-fixed transition-all'
                }
              >
                {item.label}
              </button>
            )
          })}
        </nav>
      )}
    </header>
  )
}

export default Header
