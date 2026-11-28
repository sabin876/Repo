import { useState, useEffect } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X, ArrowUpRight } from 'lucide-react'
import { SITE_CONFIG } from '../data/siteConfig'

export function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [activeSection, setActiveSection] = useState('home')
  const location = useLocation()
  const navigate = useNavigate()

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 36)

      if (location.pathname !== '/') return
      const sections = SITE_CONFIG.navLinks.map((l) => l.target)
      const scrollPos = window.scrollY + 140
      for (let i = sections.length - 1; i >= 0; i--) {
        const el = document.getElementById(sections[i])
        if (el && el.offsetTop <= scrollPos) {
          setActiveSection(sections[i])
          break
        }
      }
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [location.pathname])

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [mobileOpen])

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setMobileOpen(false)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [])

  const handleNavClick = (target) => {
    setMobileOpen(false)
    if (location.pathname !== '/') {
      navigate('/', { state: { scrollTo: target } })
      return
    }
    const element = document.getElementById(target)
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' })
    } else if (target === 'home') {
      window.scrollTo({ top: 0, behavior: 'smooth' })
    }
  }

  return (
    <>
      <header
        className={`fixed top-0 inset-x-0 z-50 transition-all duration-500 ${
          scrolled
            ? 'bg-[#0A0A0A]/88 backdrop-blur-xl border-b border-white/[0.07] py-3.5'
            : 'bg-gradient-to-b from-[#0A0A0A]/85 via-[#0A0A0A]/40 to-transparent py-5'
        }`}
      >
        <div className="max-w-7xl mx-auto px-5 sm:px-8 flex items-center justify-between gap-6">
          {/* Brand Logo */}
          <button
            type="button"
            onClick={() => handleNavClick('home')}
            className="group flex items-center gap-3 text-left focus-visible:outline-none"
            aria-label={`${SITE_CONFIG.brand.name} Home`}
          >
            <img
              src={encodeURI(SITE_CONFIG.brand.logoImage)}
              alt={`${SITE_CONFIG.brand.name} Logo`}
              className="h-10 w-10 rounded-full object-cover border border-[#D4AF77]/45 bg-black transition-transform duration-500 group-hover:scale-105"
            />
            <span className="flex flex-col leading-none">
              <span className="font-serif text-lg sm:text-xl tracking-[0.18em] text-white font-medium">
                {SITE_CONFIG.brand.name}
              </span>
              <span className="text-[9px] tracking-[0.3em] uppercase text-[#D4AF77]/90 mt-1">
                {SITE_CONFIG.brand.subtitle}
              </span>
            </span>
          </button>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-8" aria-label="Main navigation">
            {SITE_CONFIG.navLinks.map((link) => {
              const isActive = location.pathname === '/' && activeSection === link.target
              return (
                <button
                  key={link.target}
                  type="button"
                  onClick={() => handleNavClick(link.target)}
                  className={`relative text-[13px] tracking-[0.14em] uppercase transition-colors duration-300 py-1 ${
                    isActive ? 'text-[#E5D3B3]' : 'text-[#B3B3B3] hover:text-white'
                  }`}
                >
                  {link.label}
                  {isActive && (
                    <motion.span
                      layoutId="nav-active-dot"
                      className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full bg-[#D4AF77]"
                    />
                  )}
                </button>
              )
            })}
          </nav>

          {/* Desktop CTA + Mobile Toggle */}
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => handleNavClick('contact')}
              className="hidden sm:inline-flex items-center gap-2 rounded-full border border-[#D4AF77]/50 bg-[#D4AF77]/10 px-5 py-2.5 text-xs font-medium uppercase tracking-[0.16em] text-[#E5D3B3] transition-all duration-300 hover:bg-[#D4AF77] hover:text-[#0A0A0A] hover:border-[#D4AF77]"
            >
              <span>Let&apos;s Work Together</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-full border border-white/15 bg-[#121212]/80 text-white hover:border-[#D4AF77]/60 transition-colors"
              aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={mobileOpen}
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.28 }}
            className="fixed inset-0 z-40 lg:hidden bg-[#0A0A0A]/98 backdrop-blur-2xl flex flex-col justify-between px-6 pt-28 pb-10"
          >
            <nav className="flex flex-col gap-5" aria-label="Mobile navigation">
              {SITE_CONFIG.navLinks.map((link, idx) => (
                <motion.button
                  key={link.target}
                  type="button"
                  initial={{ opacity: 0, x: -18 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: idx * 0.05, duration: 0.35 }}
                  onClick={() => handleNavClick(link.target)}
                  className="flex items-baseline justify-between border-b border-white/[0.06] pb-3 text-left group"
                >
                  <span className="font-serif text-3xl text-white group-hover:text-[#D4AF77] transition-colors">
                    {link.label}
                  </span>
                  <span className="text-xs tracking-[0.2em] text-[#737373]">
                    0{idx + 1}
                  </span>
                </motion.button>
              ))}
            </nav>

            <div className="space-y-4">
              <button
                type="button"
                onClick={() => handleNavClick('contact')}
                className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-[#D4AF77] px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.18em] text-[#0A0A0A] hover:bg-[#E5D3B3] transition-colors"
              >
                <span>Let&apos;s Work Together</span>
                <ArrowUpRight className="w-4 h-4" />
              </button>
              <p className="text-center text-xs text-[#737373] tracking-wider">
                {SITE_CONFIG.contact.email}
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
