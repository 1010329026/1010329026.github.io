import RevealOnScroll from '@/components/common/RevealOnScroll'
import MaterialIcon from '@/components/common/MaterialIcon'
import Shuffle from '@/components/common/shuffle'
import { defaultShuffleProps } from '@/constants/shuffleProps'
import { methodologySteps } from '@/data/siteContent'

function Methodology() {
  return (
    <section
      className="py-xl px-md bg-surface-container-lowest/50"
      id="methodology"
    >
      <div className="max-w-container-max mx-auto">
        <RevealOnScroll className="flex items-center gap-md mb-xl">
          <Shuffle
            {...defaultShuffleProps}
            tag="h2"
            text="Methodology"
            textAlign="left"
            className="font-headline-md text-headline-md text-primary-fixed"
          />
          <div className="h-px flex-grow bg-primary-fixed/30" />
          <span className="font-code-snippet text-primary-fixed/50">
            SECTION_03
          </span>
        </RevealOnScroll>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-md">
          {methodologySteps.map((step, index) => (
            <RevealOnScroll
              key={step.title}
              className="chamfer bg-surface-container border border-outline-variant p-lg text-center space-y-md hover-glow hover:bg-surface-container-high transition-all"
              delay={index * 100}
            >
              <div className="w-16 h-16 mx-auto flex items-center justify-center border-2 border-primary-fixed chamfer shadow-[0_0_15px_rgba(96,255,153,0.2)]">
                <MaterialIcon
                  name={step.icon}
                  className="text-primary-fixed text-3xl"
                />
              </div>
              <h3 className="font-headline-md text-headline-md text-primary-fixed">
                {step.title}
              </h3>
              <p className="text-on-surface-variant font-body-md">
                {step.description}
              </p>
            </RevealOnScroll>
          ))}
        </div>

        <RevealOnScroll className="mt-xl p-md chamfer bg-surface-container-low border border-primary-fixed/30">
          <div className="font-code-snippet text-primary-fixed animate-pulse">
            &gt; workflow: discover -&gt; define -&gt; deliver -&gt; measure
          </div>
        </RevealOnScroll>
      </div>
    </section>
  )
}

export default Methodology
