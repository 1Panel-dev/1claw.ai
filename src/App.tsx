import Navigation from './components/Navigation'
import Hero from './components/Hero'
import WhatIs from './components/WhatIs'
import WhyNeed from './components/WhyNeed'
import PanelIntegration from './components/PanelIntegration'
import UseCases from './components/UseCases'
import Features from './components/Features'
import QuickStart from './components/QuickStart'
import OpenSource from './components/OpenSource'
import Footer from './components/Footer'

function App() {
  return (
    <div className="min-h-screen bg-white">
      <Navigation />
      <Hero />
      <WhatIs />
      <WhyNeed />
      <PanelIntegration />
      <UseCases />
      <Features />
      <QuickStart />
      <OpenSource />
      <Footer />
    </div>
  )
}

export default App
