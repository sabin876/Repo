import { useRef, useState } from 'react'
import {
  motion,
  useScroll,
  useTransform,
  useMotionValue,
  useSpring,
  AnimatePresence,
} from 'framer-motion'
import { ArrowDown, ArrowUpRight, Play, X, MapPin } from 'lucide-react'
import { SITE_CONFIG } from '../data/siteConfig'
import { PROJECTS } from '../data/portfolioData'
import { luxuryEase } from './ui/MotionPrimitives'

const MARQUEE_ITEMS = [
  'Commercial Films',
  'Wedding & Bridal Stories',
  'Editorial Portraits',
  'Brand Identity',
  'Visual Direction',
  'Motion Reels',
]

export function HeroAbout() {
  const { hero, brand, about } = SITE_CONFIG
  const sectionRef = useRef(null)
  const [reelOpen, setReelOpen] = useState(false)
  const [bgVideoFailed, setBgVideoFailed] = useState(false)

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  })
  const bgScale = useTransform(scrollYProgress, [0, 1], [1, 1.08])
  const bgOpacity = useTransform(scrollYProgress, [0, 1], [0.5, 0.16])

  const mouseX = useMotionValue(0)
  const mouseY = useMotionValue(0)
  const rotateX = useSpring(useTransform(mouseY, [-0.5, 0.5], [5, -5]), {
    stiffness: 180,
    damping: 22,
  })
  const rotateY = useSpring(useTransform(mouseX, [-0.5, 0.5], [-5, 5]), {
    stiffness: 180,
    damping: 22,
  })

  const handlePointerMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect()
    const x = (e.clientX - rect.left) / rect.width - 0.5
    const y = (e.clientY - rect.top) / rect.height - 0.5
    mouseX.set(x)
    mouseY.set(y)
  }

  const handlePointerLeave = () => {
    mouseX.set(0)
    mouseY.set(0)
  }

  const scrollTo = (id) => {
    const el = document.getElementById(id)
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  const videoCount = PROJECTS.filter((p) => p.hasVideo).length
  const photoCount = PROJECTS.filter((p) => !p.hasVideo).length

  return (
    <section
      id="home"
      ref={sectionRef}
      className="relative flex flex-col justify-between pt-22 sm:pt-28 pb-0 overflow-hidden bg-[#0A0A0A]"
    >
      {/* Background Video & Fallback Image */}
      <motion.div
        style={{ scale: bgScale, opacity: bgOpacity }}
        className="absolute inset-0 z-0 overflow-hidden pointer-events-none"
      >
        {hero.backgroundVideo && !bgVideoFailed ? (
          <video
            src={encodeURI(hero.backgroundVideo)}
            autoPlay
            muted
            loop
            playsInline
            poster={encodeURI(hero.backgroundImage)}
            onError={() => setBgVideoFailed(true)}
            className="w-full h-full object-cover"
          />
        ) : (
          <img
            src={encodeURI(hero.backgroundImage)}
            alt={`${brand.name} Studio Backdrop`}
            className="w-full h-full object-cover"
          />
        )}
      </motion.div>

      <div
        className="absolute inset-0 z-0 bg-gradient-to-b from-[#0A0A0A]/85 via-[#0A0A0A]/75 to-[#0A0A0A]"
        aria-hidden="true"
      />
      <div
        className="absolute inset-0 z-0 bg-gradient-to-r from-[#0A0A0A]/95 via-[#0A0A0A]/65 to-[#0A0A0A]/80"
        aria-hidden="true"
      />

      {/* Mobile-First Split Hero + About */}
      <div
        id="about"
        className="relative z-10 max-w-7xl mx-auto px-4 sm:px-8 w-full py-6 sm:py-12 scroll-mt-24"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* Intro Content — FIRST on Mobile so headline & Projects CTA sit above the fold */}
          <div className="lg:col-span-7">
            {/* Compact Mobile Identity Header + Desktop Pill */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.05, ease: luxuryEase }}
              className="flex items-center gap-3.5 mb-5"
            >
              <img
                src={encodeURI(about.portraitImage)}
                alt={about.portraitAlt}
                className="lg:hidden h-14 w-14 rounded-full object-cover object-top border-2 border-[#D4AF77]/60 shrink-0"
              />
              <div>
                <div className="inline-flex items-center gap-2 rounded-full border border-[#D4AF77]/30 bg-[#141414]/85 px-3 py-1">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#D4AF77] animate-pulse" />
                  <span className="text-[10px] sm:text-[11px] font-medium uppercase tracking-[0.22em] text-[#E5D3B3]">
                    {brand.name} {brand.subtitle}
                  </span>
                </div>
                <span className="lg:hidden mt-1 flex items-center gap-1 text-[11px] text-[#9E9E9E]">
                  <MapPin className="w-3 h-3 text-[#D4AF77]" />
                  {brand.location}
                </span>
              </div>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 22 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 0.14, ease: luxuryEase }}
              className="font-serif text-3xl sm:text-5xl md:text-6xl font-medium tracking-tight text-white leading-[1.09]"
            >
              I&apos;m <span className="text-[#E5D3B3]">{brand.ownerName}</span>.
              <br />
              <span className="italic font-normal text-white/90">
                {hero.headingLine1} {hero.headingLine2}
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.28, ease: luxuryEase }}
              className="mt-4 max-w-xl text-sm sm:text-base text-[#B5B5B5] font-light leading-relaxed"
            >
              {about.paragraphs[0]}
            </motion.p>

            {/* Touch-Friendly Mobile CTA Row */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4, ease: luxuryEase }}
              className="mt-6 flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3"
            >
              <button
                type="button"
                onClick={() => scrollTo('projects')}
                className="group inline-flex items-center justify-center gap-2.5 rounded-full bg-[#D4AF77] px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.18em] text-[#0A0A0A] transition-all duration-300 hover:bg-[#E5D3B3]"
              >
                <span>View Projects ({PROJECTS.length})</span>
                <ArrowDown className="w-4 h-4 transition-transform duration-300 group-hover:translate-y-0.5" />
              </button>

              <div className="flex items-center gap-3">
                {hero.backgroundVideo && !bgVideoFailed && (
                  <button
                    type="button"
                    onClick={() => setReelOpen(true)}
                    className="flex-1 sm:flex-initial inline-flex items-center justify-center gap-2 rounded-full border border-[#D4AF77]/45 bg-[#D4AF77]/10 px-5 py-3 text-xs font-medium uppercase tracking-[0.15em] text-[#E5D3B3] hover:bg-[#D4AF77] hover:text-[#0A0A0A] transition-colors"
                  >
                    <Play className="w-3.5 h-3.5 fill-current" />
                    <span>Showreel</span>
                  </button>
                )}

                <button
                  type="button"
                  onClick={() => scrollTo('contact')}
                  className="flex-1 sm:flex-initial inline-flex items-center justify-center gap-2 rounded-full border border-white/20 bg-white/[0.03] px-5 py-3 text-xs font-medium uppercase tracking-[0.15em] text-white hover:border-[#D4AF77] hover:text-[#E5D3B3] transition-colors"
                >
                  <span>{hero.secondaryCta}</span>
                  <ArrowUpRight className="w-4 h-4" />
                </button>
              </div>
            </motion.div>

            {/* Clean Project Archive Counters */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.5, ease: luxuryEase }}
              className="mt-7 pt-5 border-t border-white/[0.08] grid grid-cols-3 gap-4 max-w-md"
            >
              <div>
                <div className="font-serif text-xl sm:text-3xl text-white">
                  {PROJECTS.length}
                </div>
                <div className="mt-0.5 text-[10px] sm:text-xs uppercase tracking-[0.14em] text-[#8E8E8E]">
                  Projects
                </div>
              </div>
              <div>
                <div className="font-serif text-xl sm:text-3xl text-white">
                  {videoCount}
                </div>
                <div className="mt-0.5 text-[10px] sm:text-xs uppercase tracking-[0.14em] text-[#8E8E8E]">
                  Video Films
                </div>
              </div>
              <div>
                <div className="font-serif text-xl sm:text-3xl text-white">
                  {photoCount}
                </div>
                <div className="mt-0.5 text-[10px] sm:text-xs uppercase tracking-[0.14em] text-[#8E8E8E]">
                  Photo &amp; Brand
                </div>
              </div>
            </motion.div>
          </div>

          {/* Desktop 3D Viewfinder Portrait (clean circular avatar already shown on mobile above) */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 18 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.18, ease: luxuryEase }}
            className="hidden lg:flex lg:col-span-5 justify-end"
          >
            <div style={{ perspective: 1000 }} className="relative w-full max-w-[350px]">
              <motion.div
                onMouseMove={handlePointerMove}
                onMouseLeave={handlePointerLeave}
                style={{ rotateX, rotateY }}
                className="group relative rounded-sm border border-white/15 bg-[#111111]/90 p-3 shadow-[0_25px_70px_rgba(0,0,0,0.75)]"
              >
                <span className="absolute -top-2 -left-2 w-5 h-5 border-t-2 border-l-2 border-[#D4AF77] transition-all duration-300 group-hover:-top-3 group-hover:-left-3" />
                <span className="absolute -top-2 -right-2 w-5 h-5 border-t-2 border-r-2 border-[#D4AF77] transition-all duration-300 group-hover:-top-3 group-hover:-right-3" />
                <span className="absolute -bottom-2 -left-2 w-5 h-5 border-b-2 border-l-2 border-[#D4AF77] transition-all duration-300 group-hover:-bottom-3 group-hover:-left-3" />
                <span className="absolute -bottom-2 -right-2 w-5 h-5 border-b-2 border-r-2 border-[#D4AF77] transition-all duration-300 group-hover:-bottom-3 group-hover:-right-3" />

                <div className="relative aspect-[4/5] w-full overflow-hidden rounded-sm bg-[#161616]">
                  <img
                    src={encodeURI(about.portraitImage)}
                    alt={about.portraitAlt}
                    className="w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-[1.03]"
                  />
                  <div
                    className="absolute inset-0 bg-gradient-to-t from-[#0A0A0A]/85 via-transparent to-transparent"
                    aria-hidden="true"
                  />

                  <div className="absolute top-3 right-3">
                    <img
                      src={encodeURI(brand.logoImage)}
                      alt={brand.name}
                      className="h-8 w-8 rounded-full border border-[#D4AF77]/50 object-cover bg-black"
                    />
                  </div>

                  <div className="absolute bottom-4 left-4 right-4">
                    <span className="block font-serif text-xl text-white">
                      {brand.ownerName}
                    </span>
                    <span className="inline-flex items-center gap-1 text-[11px] text-[#D4AF77] tracking-wider mt-0.5">
                      <MapPin className="w-3 h-3" />
                      {brand.location}
                    </span>
                  </div>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Bottom Infinite Kinetic Marquee */}
      <div className="relative z-10 border-y border-white/[0.07] bg-[#0D0D0D]/85 backdrop-blur-md py-2.5 overflow-hidden">
        <motion.div
          animate={{ x: ['0%', '-50%'] }}
          transition={{ duration: 28, repeat: Infinity, ease: 'linear' }}
          className="flex w-max items-center gap-8 whitespace-nowrap"
        >
          {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((item, index) => (
            <span
              key={index}
              className="inline-flex items-center gap-8 text-[10px] sm:text-[11px] uppercase tracking-[0.26em] text-[#A3A3A3]"
            >
              <span>{item}</span>
              <span className="text-[#D4AF77] text-[9px]" aria-hidden="true">
                &#9670;
              </span>
            </span>
          ))}
        </motion.div>
      </div>

      {/* Fullscreen Intro Reel Modal */}
      <AnimatePresence>
        {reelOpen && hero.backgroundVideo && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setReelOpen(false)}
            className="fixed inset-0 z-50 bg-black/95 backdrop-blur-xl flex items-center justify-center p-4 sm:p-8"
            role="dialog"
            aria-modal="true"
            aria-label="AVSR Studio Intro Reel"
          >
            <button
              type="button"
              onClick={() => setReelOpen(false)}
              className="fixed top-5 right-5 z-50 flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-[#141414] text-white hover:border-[#D4AF77] hover:text-[#D4AF77] transition-colors"
              aria-label="Close intro reel"
            >
              <X className="w-5 h-5" />
            </button>
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              onClick={(e) => e.stopPropagation()}
              className="max-w-5xl w-full aspect-video rounded-sm overflow-hidden border border-white/15 bg-black shadow-2xl"
            >
              <video
                src={encodeURI(hero.backgroundVideo)}
                controls
                autoPlay
                playsInline
                className="w-full h-full object-contain"
              />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}
