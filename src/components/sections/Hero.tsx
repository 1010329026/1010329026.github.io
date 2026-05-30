import { useState } from 'react'
import RevealOnScroll from '@/components/common/RevealOnScroll'
import Shuffle from '@/components/common/shuffle'
import { defaultShuffleProps } from '@/constants/shuffleProps'
import { scrollToSection } from '@/hooks/useActiveSection'
import { useTypewriter } from '@/hooks/useTypewriter'

function Hero() {
  const [typewriterStarted, setTypewriterStarted] = useState(false)
  const typewriterText = useTypewriter({
    text: '> Focusing on AI Agents, RAG, business process intelligence, and 0->1 product launches',
    speed: 40,
    start: typewriterStarted,
  })

  return (
    <section
      className="min-h-screen flex items-center justify-center pt-xl px-md"
      id="home"
    >
      <RevealOnScroll
        className="max-w-container-max w-full grid grid-cols-1 lg:grid-cols-2 gap-xl items-center"
        onVisible={() => setTypewriterStarted(true)}
      >
        <div className="space-y-md">
          <div className="inline-block px-sm py-xs bg-primary-fixed/10 border border-primary-fixed text-primary-fixed font-label-caps text-label-caps chamfer mb-sm">
            [SYSTEM_READY_STABLE]
          </div>
          <Shuffle
            {...defaultShuffleProps}
            tag="h1"
            text="Hi, I'm QR, an AI Product Manager."
            textAlign="left"
            className="font-display-lg text-display-lg-mobile md:text-display-lg text-primary-fixed leading-tight"
          />
          <p className="font-code-snippet text-body-lg text-on-surface-variant border-l-4 border-primary-fixed pl-md max-w-lg min-h-[4.8rem]">
            {typewriterText}
            <span className="cursor-blink inline-block w-[2px] h-6 bg-primary-fixed ml-1 align-middle">
              |
            </span>
          </p>
          <div className="pt-md">
            <button
              type="button"
              onClick={() => scrollToSection('contact')}
              className="bg-primary-container text-on-primary-container font-label-caps text-label-caps px-lg py-md chamfer-btn hover-glow shadow-[0_0_10px_rgba(0,255,136,0.2)] transition-all active:scale-95"
            >
              CONTACT ME
            </button>
          </div>
        </div>

        <RevealOnScroll
          className="relative hidden lg:block"
          delay={200}
        >
          <div className="chamfer bg-surface-container-low border border-outline-variant p-md relative overflow-hidden backdrop-blur-sm hud-border-pulse">
            <div className="absolute top-0 right-0 p-xs font-label-caps text-[10px] text-primary-fixed/50">
              HUD_V2.0.4
            </div>
            <div className="space-y-sm font-code-snippet text-primary-fixed/80">
              <div className="flex items-center gap-sm">
                <span className="text-primary-fixed opacity-50">&gt;</span>
                <span>
                  status: <span className="text-primary-fixed">online</span>
                </span>
              </div>
              <div className="flex items-center gap-sm">
                <span className="text-primary-fixed opacity-50">&gt;</span>
                <span>
                  role:{' '}
                  <span className="text-primary-fixed">product_manager</span>
                </span>
              </div>
              <div className="flex items-center gap-sm">
                <span className="text-primary-fixed opacity-50">&gt;</span>
                <span>
                  stack:{' '}
                  <span className="text-primary-fixed">agents | rag | 0-1</span>
                </span>
              </div>
              <div className="mt-md pt-md border-t border-outline-variant/30 text-on-surface-variant text-xs">
                0x01: ARCHITECTURE_VALIDATION
                <br />
                0x02: AGENT_LOGIC_FLOW
                <br />
                0x03: SEMANTIC_SEARCH_OPT
              </div>
              <div className="mt-md h-32 w-full bg-primary-fixed/5 relative chamfer">
                <div className="absolute inset-x-0 top-1/2 h-px bg-primary-fixed/20" />
                <div className="absolute inset-y-0 left-1/2 w-px bg-primary-fixed/20" />
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-24 h-24 border border-primary-fixed/40 rounded-full animate-pulse" />
                </div>
              </div>
            </div>
          </div>
          <div className="absolute -top-4 -left-4 w-8 h-8 border-t-2 border-l-2 border-primary-fixed" />
          <div className="absolute -bottom-4 -right-4 w-8 h-8 border-b-2 border-r-2 border-primary-fixed" />
        </RevealOnScroll>
      </RevealOnScroll>
    </section>
  )
}

export default Hero
