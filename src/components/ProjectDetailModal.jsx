import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import {
  X,
  MapPin,
  Calendar,
  Camera,
  Film,
  ArrowUpRight,
  Share2,
  Check,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react'
import { LazyImage } from './ui/LazyImage'

export function ProjectDetailModal({ project, onClose }) {
  const [activeImage, setActiveImage] = useState(null)
  const [activeVideoIndex, setActiveVideoIndex] = useState(0)
  const [videoError, setVideoError] = useState(false)
  const [copied, setCopied] = useState(false)

  useEffect(() => {
    if (!project) return
    document.body.style.overflow = 'hidden'
    setActiveImage(null)
    setActiveVideoIndex(0)
    setVideoError(false)
    setCopied(false)

    const gallery = project.gallery || []
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose()
      if (gallery.length > 1 && (e.key === 'ArrowRight' || e.key === 'ArrowLeft')) {
        setActiveImage((curr) => {
          const base = curr || project.coverImage || gallery[0]
          const idx = gallery.indexOf(base)
          const safeIdx = idx === -1 ? 0 : idx
          const nextIdx =
            e.key === 'ArrowRight'
              ? (safeIdx + 1) % gallery.length
              : (safeIdx - 1 + gallery.length) % gallery.length
          return gallery[nextIdx]
        })
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [project, onClose])

  if (!project) return null

  const videoList = project.videos?.length
    ? project.videos
    : project.videoUrl
    ? [{ label: project.title, src: project.videoUrl }]
    : []

  const currentVideo = videoList[activeVideoIndex] || null
  const heroImage = activeImage || project.coverImage
  const gallery = project.gallery || []
  const currentFrameIndex = heroImage ? gallery.indexOf(heroImage) : -1

  const cycleFrame = (dir) => {
    if (gallery.length <= 1) return
    const safeIdx = currentFrameIndex === -1 ? 0 : currentFrameIndex
    const nextIdx = (safeIdx + dir + gallery.length) % gallery.length
    setActiveImage(gallery[nextIdx])
  }

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="fixed inset-0 z-50 bg-[#050505]/94 backdrop-blur-xl overflow-y-auto p-2 sm:p-6"
        role="dialog"
        aria-modal="true"
        aria-label={project.title}
      >
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 24 }}
          transition={{ duration: 0.35 }}
          onClick={(e) => e.stopPropagation()}
          className="relative max-w-5xl mx-auto my-2 sm:my-6 rounded-sm border border-white/10 bg-[#111111] overflow-hidden shadow-2xl"
        >
          {/* Sticky Mobile-Friendly Modal Top Bar */}
          <div className="sticky top-0 z-20 flex items-center justify-between px-4 py-3 bg-[#111111]/95 backdrop-blur-md border-b border-white/[0.07] sm:hidden">
            <span className="text-[10px] uppercase tracking-[0.2em] text-[#D4AF77] truncate pr-3">
              {project.category} &bull; {project.year}
            </span>
            <button
              type="button"
              onClick={onClose}
              className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white/20 bg-black text-white"
              aria-label="Close project modal"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="hidden sm:flex absolute top-5 right-5 z-20 h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-black/75 text-white hover:border-[#D4AF77] hover:text-[#D4AF77] transition-colors"
            aria-label="Close project modal"
          >
            <X className="w-5 h-5" />
          </button>

          {/* Top Visual Banner with Prev/Next Gallery Controls */}
          {heroImage ? (
            <div className="relative aspect-[16/9] max-h-[520px] w-full overflow-hidden bg-black">
              <img
                key={heroImage}
                src={encodeURI(heroImage)}
                alt={project.title}
                className="w-full h-full object-contain"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#111111] via-transparent to-transparent pointer-events-none" />

              {gallery.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={() => cycleFrame(-1)}
                    className="absolute left-3 sm:left-5 top-1/2 -translate-y-1/2 z-10 flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-black/65 text-white hover:border-[#D4AF77] hover:text-[#D4AF77] transition-colors"
                    aria-label="Previous photo"
                  >
                    <ChevronLeft className="w-5 h-5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => cycleFrame(1)}
                    className="absolute right-3 sm:right-5 top-1/2 -translate-y-1/2 z-10 flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-black/65 text-white hover:border-[#D4AF77] hover:text-[#D4AF77] transition-colors"
                    aria-label="Next photo"
                  >
                    <ChevronRight className="w-5 h-5" />
                  </button>
                </>
              )}

              <div className="absolute bottom-6 left-6 right-6 sm:bottom-8 sm:left-10 sm:right-10 flex items-end justify-between gap-4">
                <div>
                  <span className="text-[11px] uppercase tracking-[0.26em] text-[#D4AF77]">
                    {project.category} &bull; {project.year}
                  </span>
                  <h2 className="font-serif text-3xl sm:text-5xl text-white mt-2">
                    {project.title}
                  </h2>
                </div>
                {gallery.length > 1 && currentFrameIndex !== -1 && (
                  <span className="rounded-full bg-black/70 border border-white/15 px-3 py-1 text-xs font-mono text-[#E5D3B3] shrink-0">
                    {currentFrameIndex + 1} / {gallery.length}
                  </span>
                )}
              </div>
            </div>
          ) : (
            <div className="pt-10 px-6 sm:px-10">
              <span className="text-[11px] uppercase tracking-[0.26em] text-[#D4AF77]">
                {project.category} &bull; {project.year}
              </span>
              <h2 className="font-serif text-3xl sm:text-5xl text-white mt-2">
                {project.title}
              </h2>
            </div>
          )}

          <div className="p-6 sm:p-10 space-y-10">
            {/* Embedded Video Player */}
            {currentVideo && (
              <div>
                <div className="flex flex-wrap items-center justify-between gap-4 mb-4">
                  <h3 className="text-xs uppercase tracking-[0.22em] text-[#D4AF77] flex items-center gap-2">
                    <Film className="w-4 h-4" />
                    <span>{currentVideo.label}</span>
                  </h3>

                  {videoList.length > 1 && (
                    <div className="flex flex-wrap gap-2">
                      {videoList.map((vid, idx) => (
                        <button
                          key={vid.src}
                          type="button"
                          onClick={() => {
                            setActiveVideoIndex(idx)
                            setVideoError(false)
                          }}
                          className={`rounded-full px-3.5 py-1.5 text-[11px] uppercase tracking-[0.14em] border transition-colors ${
                            idx === activeVideoIndex
                              ? 'border-[#D4AF77] bg-[#D4AF77] text-[#0A0A0A] font-semibold'
                              : 'border-white/15 bg-[#181818] text-[#B3B3B3] hover:text-white'
                          }`}
                        >
                          {vid.label}
                        </button>
                      ))}
                    </div>
                  )}
                </div>

                <div className="relative aspect-video w-full rounded-sm overflow-hidden border border-white/10 bg-black">
                  {videoError ? (
                    <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center bg-[#0D0D0D]">
                      <Film className="w-8 h-8 text-[#D4AF77] mb-3" />
                      <p className="font-serif text-xl text-white">
                        Large Film File Hosted Locally
                      </p>
                      <p className="mt-2 text-xs text-[#9E9E9E] max-w-md">
                        This full-length file exceeds standard web upload limits. Host it on Vimeo, YouTube, or cloud storage and link it via{' '}
                        <code className="text-[#E5D3B3]">videoUrl</code> in <code className="text-[#E5D3B3]">src/data/portfolioData.js</code>.
                      </p>
                    </div>
                  ) : (
                    <video
                      key={currentVideo.src}
                      src={encodeURI(currentVideo.src)}
                      poster={project.coverImage ? encodeURI(project.coverImage) : undefined}
                      controls
                      autoPlay
                      playsInline
                      onLoadedMetadata={(e) => {
                        if (e.currentTarget.videoWidth === 0) setVideoError(true)
                      }}
                      onError={() => setVideoError(true)}
                      className="w-full h-full object-contain"
                    />
                  )}
                </div>
              </div>
            )}

            {/* Key Details */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-5 pb-8 border-b border-white/[0.08]">
              <div>
                <span className="text-[10px] uppercase tracking-[0.2em] text-[#737373] block">
                  Client
                </span>
                <span className="mt-1 text-sm text-white block">{project.client}</span>
              </div>
              <div>
                <span className="text-[10px] uppercase tracking-[0.2em] text-[#737373] block">
                  Location
                </span>
                <span className="mt-1 text-sm text-white inline-flex items-center gap-1.5">
                  <MapPin className="w-3.5 h-3.5 text-[#D4AF77]" />
                  {project.location}
                </span>
              </div>
              <div>
                <span className="text-[10px] uppercase tracking-[0.2em] text-[#737373] block">
                  Year
                </span>
                <span className="mt-1 text-sm text-white inline-flex items-center gap-1.5">
                  <Calendar className="w-3.5 h-3.5 text-[#D4AF77]" />
                  {project.year}
                </span>
              </div>
              <div>
                <span className="text-[10px] uppercase tracking-[0.2em] text-[#737373] block">
                  Production
                </span>
                <span className="mt-1 text-sm text-white inline-flex items-center gap-1.5">
                  <Camera className="w-3.5 h-3.5 text-[#D4AF77]" />
                  {project.gear}
                </span>
              </div>
            </div>

            {/* Overview & Creative Approach */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div>
                <h3 className="text-xs uppercase tracking-[0.22em] text-[#D4AF77] mb-3">
                  Project Overview
                </h3>
                <p className="text-sm sm:text-base text-[#C2C2C2] font-light leading-relaxed">
                  {project.overview}
                </p>
              </div>
              <div>
                <h3 className="text-xs uppercase tracking-[0.22em] text-[#D4AF77] mb-3">
                  Creative Approach
                </h3>
                <p className="text-sm sm:text-base text-[#A3A3A3] font-light leading-relaxed">
                  {project.approach}
                </p>
              </div>
            </div>

            {/* Photography Gallery */}
            {gallery.length > 0 && (
              <div>
                <h3 className="text-xs uppercase tracking-[0.22em] text-[#D4AF77] mb-4">
                  Project Gallery ({gallery.length} Frames — Click or Use Arrow Keys)
                </h3>
                <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
                  {gallery.map((imgSrc, idx) => (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => setActiveImage(imgSrc)}
                      className={`group relative overflow-hidden rounded-sm border transition-all ${
                        heroImage === imgSrc
                          ? 'border-[#D4AF77] ring-1 ring-[#D4AF77]'
                          : 'border-white/10 hover:border-[#D4AF77]/50'
                      }`}
                    >
                      <LazyImage
                        src={imgSrc}
                        alt={`${project.title} frame ${idx + 1}`}
                        aspectClass="aspect-[4/5]"
                        className="group-hover:scale-105 transition-transform duration-500"
                      />
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Footer Actions */}
            <div className="pt-4 border-t border-white/[0.08] flex flex-wrap items-center justify-between gap-4">
              <div className="flex flex-wrap items-center gap-5">
                <Link
                  to={`/projects/${project.slug}`}
                  onClick={onClose}
                  className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.18em] text-[#E5D3B3] hover:text-white transition-colors"
                >
                  <span>Open Dedicated Project Page</span>
                  <ArrowUpRight className="w-4 h-4" />
                </Link>

                <button
                  type="button"
                  onClick={async () => {
                    const shareUrl = `${window.location.origin}/projects/${project.slug}`
                    try {
                      if (navigator.share) {
                        await navigator.share({ title: project.title, url: shareUrl })
                      } else if (navigator.clipboard) {
                        await navigator.clipboard.writeText(shareUrl)
                      }
                      setCopied(true)
                      setTimeout(() => setCopied(false), 2000)
                    } catch {
                      // Ignore cancelled share
                    }
                  }}
                  className="inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.16em] text-[#9E9E9E] hover:text-[#D4AF77] transition-colors"
                >
                  {copied ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-[#D4AF77]" />
                      <span className="text-[#D4AF77]">Link Copied</span>
                    </>
                  ) : (
                    <>
                      <Share2 className="w-3.5 h-3.5" />
                      <span>Copy Share Link</span>
                    </>
                  )}
                </button>
              </div>

              <a
                href="#contact"
                onClick={onClose}
                className="inline-flex items-center gap-2 rounded-full bg-[#D4AF77] px-6 py-2.5 text-xs font-semibold uppercase tracking-[0.16em] text-[#0A0A0A] hover:bg-[#E5D3B3] transition-colors"
              >
                Inquire About Similar Work
              </a>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  )
}
