import { useLocation, useNavigate } from 'react-router-dom'
import { ArrowUp, Instagram, Youtube, Facebook, Music2 } from 'lucide-react'
import { SITE_CONFIG } from '../data/siteConfig'

const SOCIAL_ICON_MAP = {
  Instagram: Instagram,
  YouTube: Youtube,
  Facebook: Facebook,
  TikTok: Music2,
}

export function Footer() {
  const { brand, navLinks, contact } = SITE_CONFIG
  const location = useLocation()
  const navigate = useNavigate()

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const handleLink = (target) => {
    if (location.pathname !== '/') {
      navigate('/', { state: { scrollTo: target } })
      return
    }
    const el = document.getElementById(target)
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  return (
    <footer className="bg-[#070707] border-t border-white/[0.07] py-12">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 flex flex-col gap-8">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 pb-8 border-b border-white/[0.06]">
          {/* Brand */}
          <div className="flex items-center gap-3">
            <img
              src={encodeURI(brand.logoImage)}
              alt={`${brand.name} Logo`}
              className="h-10 w-10 rounded-full object-cover border border-[#D4AF77]/45 bg-black"
            />
            <div>
              <span className="block font-serif text-lg tracking-[0.18em] text-white">
                {brand.name}
              </span>
              <span className="block text-[9px] uppercase tracking-[0.28em] text-[#D4AF77]">
                {brand.subtitle}
              </span>
            </div>
          </div>

          {/* Simple Navigation */}
          <nav className="flex flex-wrap items-center gap-6" aria-label="Footer navigation">
            {navLinks.map((link) => (
              <button
                key={link.target}
                type="button"
                onClick={() => handleLink(link.target)}
                className="text-xs uppercase tracking-[0.18em] text-[#9E9E9E] hover:text-white transition-colors"
              >
                {link.label}
              </button>
            ))}
          </nav>

          {/* Socials */}
          <div className="flex items-center gap-2.5">
            {contact.socials.map((social) => {
              const Icon = SOCIAL_ICON_MAP[social.name] || Instagram
              return (
                <a
                  key={social.name}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.name}
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-[#121212] text-[#A3A3A3] hover:border-[#D4AF77] hover:text-[#D4AF77] transition-colors"
                >
                  <Icon className="w-4 h-4" />
                </a>
              )
            })}
          </div>
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#737373]">
          <p>
            &copy; {brand.copyrightYear} {brand.ownerName} &bull; {brand.name} {brand.subtitle}. All rights reserved.
          </p>

          <button
            type="button"
            onClick={scrollToTop}
            className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-[#121212] px-4 py-2 text-[11px] uppercase tracking-[0.18em] text-[#C7C7C7] hover:border-[#D4AF77] hover:text-[#D4AF77] transition-colors"
            aria-label="Back to top"
          >
            <span>Back to Top</span>
            <ArrowUp className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </footer>
  )
}
