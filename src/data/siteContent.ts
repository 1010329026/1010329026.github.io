export interface Project {
  id: string
  label: string
  title: string
  description: string
  tags: string[]
}

export const projects: Project[] = [
  {
    id: 'alpha',
    label: '[PROJECT_ALPHA]',
    title: 'Supermarket Manager Agent',
    description:
      'Autonomous orchestration of store operations using multi-agent frameworks for real-time inventory and logistics.',
    tags: ['AI AGENT', 'LOGISTICS'],
  },
  {
    id: 'beta',
    label: '[PROJECT_BETA]',
    title: 'Store Digital Operation APP',
    description:
      'Comprehensive mobile interface for real-time data visualization and decision support in retail environments.',
    tags: ['UI/UX', '0-1'],
  },
  {
    id: 'gamma',
    label: '[PROJECT_GAMMA]',
    title: 'Data Inventory Skill',
    description:
      'Semantic retrieval engine enabling conversational queries against complex relational supply chain databases.',
    tags: ['RAG', 'LLM'],
  },
]

export const skills = [
  { name: 'AI Agent Design', value: 95 },
  { name: 'RAG Architecture', value: 90 },
  { name: '0->1 Launch', value: 80 },
]

export const coreProjects = [
  'Supermarket Manager Agent',
  'Store Digital Operation Management APP',
  'Data Inventory Skill',
  'Activity Review Skill',
  'Intelligent Scheduling Skill',
]

export const navItems = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About Me' },
  { id: 'portfolio', label: 'Portfolio' },
  { id: 'methodology', label: 'Methodology' },
  { id: 'contact', label: 'Contact Me' },
]

export const contactMethods = [
  { label: 'WeChat', value: 'QR_Terminal_01' },
  { label: 'GitHub', value: '@qr_pm' },
  { label: 'Google Email', value: 'qr.ai.pm@gmail.com' },
]

export const methodologySteps = [
  {
    icon: 'search',
    title: 'Discover',
    description:
      'Problem space mapping, stakeholder interviews, and deep-dive technical feasibility audits for AI implementation.',
  },
  {
    icon: 'precision_manufacturing',
    title: 'Define',
    description:
      'Agent workflow architecture, vector strategy definition, and MVP scoping for 0->1 product deployments.',
  },
  {
    icon: 'rocket_launch',
    title: 'Deliver',
    description:
      'Iterative implementation, prompt engineering optimization, and feedback-loop integration for production agents.',
  },
]
