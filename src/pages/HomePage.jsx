import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import { HeroAbout } from '../components/HeroAbout'
import { ProjectsShowcase } from '../components/ProjectsShowcase'
import { ContactSection } from '../components/ContactSection'
import { SITE_CONFIG } from '../data/siteConfig'

export function HomePage() {
  const location = useLocation()

  useEffect(() => {
    document.title = `${SITE_CONFIG.brand.ownerName} | ${SITE_CONFIG.brand.name} ${SITE_CONFIG.brand.subtitle}`
  }, [])

  useEffect(() => {
    const target = location.state?.scrollTo
    if (target) {
      const timer = setTimeout(() => {
        const el = document.getElementById(target)
        if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' })
      }, 120)
      return () => clearTimeout(timer)
    }
  }, [location.state])

  return (
    <main>
      <HeroAbout />
      <ProjectsShowcase />
      <ContactSection />
    </main>
  )
}
