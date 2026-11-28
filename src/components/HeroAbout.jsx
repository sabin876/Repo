import { useRef, useState } from 'react'
import {
  motion,
  useScroll,
  useTransform,
  useMotionValue,
  useSpring,
  AnimatePresence,
} from 'framer-motion'
import { ArrowDown, ArrowUpRight, Play, X, Sparkles, MapPin } from 'lucide-react'
import { SITE_CONFIG } from '../data/siteConfig'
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

  // Scroll-linked subtle parallax on background video
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  })
  const bgScale = useTransform(scrollYProgress, [0, 1], [1, 1.12])
  const bgOpacity = useTransform(scrollYProgress, [0, 1], [0.58, 0.18])

  // Pointer-reactive subtle 3D tilt on portrait card
  const mouseX = useMotionValue(0)
  const mouseY = useMotionValue(0)
  const rotateX = useSpring(useTransform(mouseY, [-0.5, 0.5], [6, -6]), {
    stiffness: 180,
    damping: 22,
  })
  const rotateY = useSpring(useTransform(mouseX, [-0.5, 0.5], [-6, 6]), {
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

  return (
    <section
      id="home"
      ref={sectionRef}
      className="relative min-h-screen flex flex-col justify-between pt-28 sm:pt-32 pb-0 overflow-hidden bg-[#0A0A0A]"
    >
      {/* Background Video & Ambient Lighting */}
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

      {/* Deep Obsidian Cinematic Gradients + Subtle Ambient Glow */}
      <div
        className="absolute inset-0 z-0 bg-gradient-to-b from-[#0A0A0A]/85 via-[#0A0A0A]/70 to-[#0A0A0A]"
        aria-hidden="true"
      />
      <div
        className="absolute inset-0 z-0 bg-gradient-to-r from-[#0A0A0A]/95 via-[#0A0A0A]/65 to-[#0A0A0A]/80"
        aria-hidden="true"
      />
      <motion.div
        animate={{ opacity: [0.16, 0.28, 0.16], scale: [1, 1.08, 1] }}
        transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute top-1/4 right-[10%] w-[420px] h-[420px] rounded-full bg-[#D4AF77]/15 blur-[130px] pointer-events-none z-0"
        aria-hidden="true"
      />

      {/* Main Split Hero + About Me Content */}
      <div
        id="about"
        className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8 w-full my-auto py-8 sm:py-12 scroll-mt-24"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center">
          {/* Left Column: About Me Introduction + Headline + Stats */}
          <div className="lg:col-span-7 order-2 lg:order-1">
            {/* Eyebrow Badge */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1, ease: luxuryEase }}
              className="inline-flex items-center gap-3 rounded-full border border-[#D4AF77]/30 bg-[#141414]/80 backdrop-blur-md px-4 py-1.5 mb-6"
            >
              <span className="h-2 w-2 rounded-full bg-[#D4AF77] animate-pulse" />
              <span className="text-[11px] font-medium uppercase tracking-[0.26em] text-[#E5D3B3]">
                {brand.name} {brand.subtitle} &bull; About Me
              </span>
            </motion.div>

            {/* Name & Display Headline */}
            <div className="overflow-hidden">
              <motion.h1
                initial={{ opacity: 0, y: 36 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.85, delay: 0.2, ease: luxuryEase }}
                className="font-serif text-4xl sm:text-5xl md:text-6xl lg:text-[4.25rem] font-medium tracking-tight text-white leading-[1.07]"
              >
                I&apos;m <span className="text-[#E5D3B3]">{brand.ownerName}</span>.
                <br />
                <span className="italic font-normal text-white/90">
                  {hero.headingLine1} {hero.headingLine2}
                </span>
              </motion.h1>
            </div>

            {/* Animated Gold Accent Rule */}
            <motion.div
              initial={{ scaleX: 0, originX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 0.9, delay: 0.38, ease: luxuryEase }}
              className="mt-6 h-px w-32 bg-gradient-to-r from-[#D4AF77] to-transparent"
            />

            {/* About Narrative */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 0.42, ease: luxuryEase }}
              className="mt-6 space-y-4 max-w-2xl"
            >
              <p className="font-serif text-lg sm:text-xl text-[#E5D3B3]/95 leading-relaxed">
                &ldquo;{about.lead}&rdquo;
              </p>
              {about.paragraphs.map((text, idx) => (
                <p
                  key={idx}
                  className="text-sm sm:text-base text-[#B5B5B5] font-light leading-relaxed"
                >
                  {text}
                </p>
              ))}
            </motion.div>

            {/* Action Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.55, ease: luxuryEase }}
              className="mt-8 flex flex-wrap items-center gap-3.5"
            >
              <button
                type="button"
                onClick={() => scrollTo('projects')}
                className="group inline-flex items-center gap-3 rounded-full bg-[#D4AF77] px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.18em] text-[#0A0A0A] transition-all duration-300 hover:bg-[#E5D3B3] hover:shadow-[0_0_28px_rgba(212,175,119,0.28)]"
              >
                <span>{hero.primaryCta}</span>
                <ArrowDown className="w-4 h-4 transition-transform duration-300 group-hover:translate-y-0.5" />
              </button>

              {hero.backgroundVideo && !bgVideoFailed && (
                <button
                  type="button"
                  onClick={() => setReelOpen(true)}
                  className="group inline-flex items-center gap-2.5 rounded-full border border-[#D4AF77]/45 bg-[#D4AF77]/10 backdrop-blur-md px-6 py-3.5 text-xs font-medium uppercase tracking-[0.16em] text-[#E5D3B3] transition-all duration-300 hover:bg-[#D4AF77] hover:text-[#0A0A0A]"
                >
                  <Play className="w-3.5 h-3.5 fill-current" />
                  <span>Watch Intro Reel</span>
                </button>
              )}

              <button
                type="button"
                onClick={() => scrollTo('contact')}
                className="group inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/[0.03] px-6 py-3.5 text-xs font-medium uppercase tracking-[0.16em] text-white transition-all duration-300 hover:border-[#D4AF77] hover:text-[#E5D3B3]"
              >
                <span>{hero.secondaryCta}</span>
                <ArrowUpRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </button>
            </motion.div>

            {/* Editable Stats Strip */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 0.68, ease: luxuryEase }}
              className="mt-10 pt-7 border-t border-white/[0.08] grid grid-cols-3 gap-4 sm:gap-8 max-w-lg"
            >
              {about.stats.map((stat) => (
                <div key={stat.id} className="group">
                  <div className="font-serif text-2xl sm:text-4xl text-white group-hover:text-[#D4AF77] transition-colors">
                    {stat.value}
                  </div>
                  <div className="mt-1 text-[10px] sm:text-xs uppercase tracking-[0.16em] text-[#8E8E8E]">
                    {stat.label}
                  </div>
                </div>
              ))}
            </motion.div>
          </div>

          {/* Right Column: Interactive 3D Viewfinder Portrait Showcase */}
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 24 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.25, ease: luxuryEase }}
            className="lg:col-span-5 order-1 lg:order-2 flex justify-center lg:justify-end"
          >
            <div
              style={{ perspective: 1000 }}
              className="relative w-full max-w-[380px] sm:max-w-[420px]"
            >
              <motion.div
                onMouseMove={handlePointerMove}
                onMouseLeave={handlePointerLeave}
                style={{ rotateX, rotateY }}
                className="group relative rounded-sm border border-white/15 bg-[#111111]/90 p-3 sm:p-4 shadow-[0_25px_70px_rgba(0,0,0,0.75)]"
              >
                {/* Animated Viewfinder Corner Brackets */}
                <span className="absolute -top-2 -left-2 w-6 h-6 border-t-2 border-l-2 border-[#D4AF77] transition-all duration-300 group-hover:-top-3 group-hover:-left-3" />
                <span className="absolute -top-2 -right-2 w-6 h-6 border-t-2 border-r-2 border-[#D4AF77] transition-all duration-300 group-hover:-top-3 group-hover:-right-3" />
                <span className="absolute -bottom-2 -left-2 w-6 h-6 border-b-2 border-l-2 border-[#D4AF77] transition-all duration-300 group-hover:-bottom-3 group-hover:-left-3" />
                <span className="absolute -bottom-2 -right-2 w-6 h-6 border-b-2 border-r-2 border-[#D4AF77] transition-all duration-300 group-hover:-bottom-3 group-hover:-right-3" />

                {/* Portrait Image */}
                <div className="relative aspect-[4/5] w-full overflow-hidden rounded-sm bg-[#161616]">
                  <img
                    src={encodeURI(about.portraitImage)}
                    alt={about.portraitAlt}
                    className="w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-[1.03]"
                  />
                  <div
                    className="absolute inset-0 bg-gradient-to-t from-[#0A0A0A]/80 via-transparent to-transparent"
                    aria-hidden="true"
                  />

                  {/* Top Studio Seal */}
                  <div className="absolute top-3 left-3 right-3 flex items-center justify-between">
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-black/65 backdrop-blur-md border border-white/15 px-3 py-1 text-[10px] uppercase tracking-[0.18em] text-[#E5D3B3]">
                      <Sparkles className="w-3 h-3 text-[#D4AF77]" />
                      Director
                    </span>
                    <img
                      src={encodeURI(brand.logoImage)}
                      alt={brand.name}
                      className="h-8 w-8 rounded-full border border-[#D4AF77]/50 object-cover bg-black"
                    />
                  </div>

                  {/* Bottom Identity Overlay */}
                  <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between">
                    <div>
                      <span className="block font-serif text-xl text-white">
                        {brand.ownerName}
                      </span>
                      <span className="inline-flex items-center gap-1 text-[11px] text-[#D4AF77] tracking-wider mt-0.5">
                        <MapPin className="w-3 h-3" />
                        {brand.location}
                      </span>
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Bottom Infinite Kinetic Marquee Strip */}
      <div className="relative z-10 border-y border-white/[0.07] bg-[#0D0D0D]/80 backdrop-blur-md py-3.5 overflow-hidden">
        <motion.div
          animate={{ x: ['0%', '-50%'] }}
          transition={{ duration: 28, repeat: Infinity, ease: 'linear' }}
          className="flex w-max items-center gap-8 whitespace-nowrap"
        >
          {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((item, index) => (
            <span
              key={index}
              className="inline-flex items-center gap-8 text-[11px] uppercase tracking-[0.28em] text-[#A3A3A3]"
            >
              <span>{item}</span>
              <span className="text-[#D4AF77] text-[10px]" aria-hidden="true">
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
