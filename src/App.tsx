import Layout from '@/components/layout/Layout'
import Hero from '@/components/sections/Hero'
import About from '@/components/sections/About'
import Portfolio from '@/components/sections/Portfolio'
import Methodology from '@/components/sections/Methodology'
import Contact from '@/components/sections/Contact'

function App() {
  return (
    <Layout>
      <Hero />
      <About />
      <Portfolio />
      <Methodology />
      <Contact />
    </Layout>
  )
}

export default App
