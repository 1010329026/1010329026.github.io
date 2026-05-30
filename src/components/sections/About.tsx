import RevealOnScroll from '@/components/common/RevealOnScroll'
import MaterialIcon from '@/components/common/MaterialIcon'
import Shuffle from '@/components/common/shuffle'
import { defaultShuffleProps } from '@/constants/shuffleProps'
import { coreProjects, skills } from '@/data/siteContent'

function About() {
  return (
    <section
      className="py-xl px-md bg-surface-container-lowest/50"
      id="about"
    >
      <div className="max-w-container-max mx-auto">
        <RevealOnScroll className="flex items-center gap-md mb-xl">
          <Shuffle
            {...defaultShuffleProps}
            tag="h2"
            text="About Me"
            textAlign="left"
            className="font-headline-md text-headline-md text-primary-fixed"
          />
          <div className="h-px flex-grow bg-primary-fixed/30" />
          <span className="font-code-snippet text-primary-fixed/50">
            SECTION_01
          </span>
        </RevealOnScroll>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-lg">
          <RevealOnScroll
            className="chamfer bg-surface-container border border-outline-variant p-lg shadow-[0_10px_30px_rgba(0,0,0,0.5)]"
            delay={100}
          >
            <div className="flex items-center gap-xs mb-md">
              <MaterialIcon name="terminal" className="text-primary-fixed text-sm" />
              <span className="font-label-caps text-label-caps text-on-surface-variant">
                terminal.exe
              </span>
            </div>
            <p className="font-body-lg text-on-surface leading-relaxed">
              I am a specialized AI Product Manager dedicated to bridging the
              gap between cutting-edge LLM capabilities and practical business
              intelligence. With a focus on autonomous agents and RAG
              (Retrieval-Augmented Generation), I architect systems that
              don&apos;t just process data—they act on it. My methodology
              combines rigorous 0-1 product development with deep technical
              understanding of agentic workflows and semantic retrieval.
            </p>
          </RevealOnScroll>

          <div className="space-y-lg">
            <RevealOnScroll className="space-y-md" delay={200}>
              <h3 className="font-label-caps text-label-caps text-primary-fixed">
                Capabilities
              </h3>
              <div className="space-y-sm">
                {skills.map((skill) => (
                  <div key={skill.name}>
                    <div className="flex justify-between text-xs font-code-snippet mb-1">
                      <span>{skill.name}</span>
                      <span className="text-primary-fixed">{skill.value}%</span>
                    </div>
                    <div className="w-full h-2 bg-surface-container-high chamfer overflow-hidden">
                      <div
                        className="h-full bg-primary-fixed shadow-[0_0_10px_#60ff99]"
                        style={{ width: `${skill.value}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </RevealOnScroll>

            <RevealOnScroll className="space-y-md" delay={300}>
              <h3 className="font-label-caps text-label-caps text-primary-fixed">
                Core Skills &amp; Projects
              </h3>
              <ul className="font-code-snippet text-on-surface-variant space-y-xs">
                {coreProjects.map((project, index) => (
                  <li key={project} className="flex items-center gap-md">
                    <span className="text-primary-fixed">
                      0x0{index + 1}
                    </span>
                    {project}
                  </li>
                ))}
              </ul>
            </RevealOnScroll>
          </div>
        </div>
      </div>
    </section>
  )
}

export default About
