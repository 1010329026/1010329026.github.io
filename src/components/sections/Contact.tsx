import RevealOnScroll from '@/components/common/RevealOnScroll'
import Shuffle from '@/components/common/shuffle'
import { defaultShuffleProps } from '@/constants/shuffleProps'
import { contactMethods } from '@/data/siteContent'

function Contact() {
  return (
    <section className="py-xl px-md" id="contact">
      <div className="max-w-container-max mx-auto">
        <RevealOnScroll className="flex items-center gap-md mb-xl">
          <span className="font-code-snippet text-primary-fixed/50">
            SECTION_04
          </span>
          <div className="h-px flex-grow bg-primary-fixed/30" />
          <Shuffle
            {...defaultShuffleProps}
            tag="h2"
            text="Contact Me"
            textAlign="right"
            className="font-headline-md text-headline-md text-primary-fixed"
          />
        </RevealOnScroll>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-xl items-center">
          <RevealOnScroll className="relative flex justify-center">
            <div className="w-64 h-64 border-4 border-primary-fixed flex items-center justify-center chamfer logo-pulse">
              <span className="font-display-lg text-[120px] text-primary-fixed">
                Q
              </span>
            </div>
          </RevealOnScroll>

          <RevealOnScroll className="space-y-lg" delay={200}>
            <div className="space-y-md">
              {contactMethods.map((method) => (
                <div key={method.label} className="group">
                  <label className="font-label-caps text-label-caps text-primary-fixed mb-xs block">
                    {method.label}
                  </label>
                  <div className="flex items-center gap-md p-md bg-surface-container-low border-b border-primary-fixed/30 group-hover:border-primary-fixed transition-all cursor-pointer">
                    <span className="text-primary-fixed opacity-50">&gt;</span>
                    <span className="font-code-snippet text-body-lg">
                      {method.value}
                    </span>
                  </div>
                </div>
              ))}
            </div>
            <p className="font-code-snippet text-xs text-on-surface-variant">
              ESTABLISHING CONNECTION... ENCRYPTED CHANNEL SECURED.
            </p>
          </RevealOnScroll>
        </div>
      </div>
    </section>
  )
}

export default Contact
