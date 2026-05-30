import RevealOnScroll from '@/components/common/RevealOnScroll'
import MaterialIcon from '@/components/common/MaterialIcon'
import Shuffle from '@/components/common/shuffle'
import { defaultShuffleProps } from '@/constants/shuffleProps'
import { projects } from '@/data/siteContent'

function Portfolio() {
  return (
    <section className="py-xl px-md" id="portfolio">
      <div className="max-w-container-max mx-auto">
        <RevealOnScroll className="flex items-center gap-md mb-xl">
          <span className="font-code-snippet text-primary-fixed/50">
            SECTION_02
          </span>
          <div className="h-px flex-grow bg-primary-fixed/30" />
          <Shuffle
            {...defaultShuffleProps}
            tag="h2"
            text="Portfolio"
            textAlign="right"
            className="font-headline-md text-headline-md text-primary-fixed"
          />
        </RevealOnScroll>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-md">
          {projects.map((project, index) => (
            <RevealOnScroll
              key={project.id}
              className="chamfer bg-surface-container-high border border-outline-variant p-md flex flex-col justify-between hover-glow hover:border-primary-fixed transition-all group"
              delay={index * 100}
            >
              <div>
                <div className="text-[10px] font-label-caps text-primary-fixed/50 mb-xs">
                  {project.label}
                </div>
                <h3 className="font-headline-md text-headline-md text-on-surface group-hover:text-primary-fixed transition-colors">
                  {project.title}
                </h3>
                <p className="text-sm text-on-surface-variant mt-sm">
                  {project.description}
                </p>
                <div className="flex flex-wrap gap-xs mt-md">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="bg-primary-fixed/10 text-primary-fixed text-[10px] font-label-caps px-xs py-1 border border-primary-fixed/30 chamfer"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
              <button
                type="button"
                className="mt-lg flex items-center gap-xs font-label-caps text-xs text-primary-fixed hover:gap-md transition-all text-left"
              >
                View Details{' '}
                <MaterialIcon name="arrow_forward" className="text-sm" />
              </button>
            </RevealOnScroll>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Portfolio
