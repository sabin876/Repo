import { useState, useMemo, useRef, useEffect } from 'react'
import { motion } from 'framer-motion'
import { Play, Repeat, Share2, Check, Film } from 'lucide-react'
import { PROJECT_CATEGORIES, PROJECTS } from '../data/portfolioData'
import { LazyImage } from './ui/LazyImage'
import { ProjectDetailModal } from './ProjectDetailModal'
import { luxuryEase } from './ui/MotionPrimitives'

const WAVEFORM_BARS = [
  14, 24, 18, 34, 48, 28, 16, 40, 56, 32, 22, 44, 62, 36, 20, 48, 38, 18,
  26, 46, 60, 34, 20, 42, 54, 28, 16, 38, 46, 24, 14, 28, 20, 14,
]

function WaveformPlayOverlay({ isReady = false }) {
  return (
    <div
      className={`absolute inset-0 flex items-center justify-center pointer-events-none px-4 transition-opacity duration-300 ${
        isReady ? 'opacity-45 group-hover:opacity-95' : 'opacity-85'
      }`}
    >
      <div className="relative flex items-center justify-center gap-[3px] sm:gap-[4px] w-full max-w-[340px]">
        {WAVEFORM_BARS.map((height, i) => (
          <span
            key={i}
            style={{ height: `${height}px` }}
            className="w-[2px] rounded-full bg-white/75"
          />
        ))}
        <span className="absolute flex h-12 w-12 sm:h-14 sm:w-14 items-center justify-center rounded-full border border-white/40 bg-black/55 backdrop-blur-md text-white shadow-xl transition-transform duration-300 group-hover:scale-110 group-hover:border-[#D4AF77] group-hover:bg-[#D4AF77] group-hover:text-[#0A0A0A]">
          <Play className="w-5 h-5 fill-current ml-0.5" />
        </span>
      </div>
    </div>
  )
}

function BentoTileMedia({ project }) {
  const videoRef = useRef(null)
  const [videoFailed, setVideoFailed] = useState(false)
  const [videoReady, setVideoReady] = useState(false)

  useEffect(() => {
    const el = videoRef.current
    if (!el || !project.videoUrl || videoFailed) return

    // Ensure muted DOM property is set before invoking play() for browser autoplay policy
    el.defaultMuted = true
    el.muted = true

    const attemptPlay = () => {
      if (el.paused) {
        el.play().catch(() => {})
      }
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          attemptPlay()
        } else {
          el.pause()
        }
      },
      { threshold: 0.1 }
    )

    observer.observe(el)
    attemptPlay()

    return () => {
      observer.disconnect()
    }
  }, [project.videoUrl, videoFailed])

  if (project.coverImage) {
    return (
      <LazyImage
        src={project.coverImage}
        alt={project.title}
        wrapperClassName={`absolute inset-0 w-full h-full ${
          project.isLightTile ? 'bg-white' : ''
        }`}
        className={`w-full h-full ${
          project.isLightTile ? 'object-contain p-5' : 'object-cover object-top'
        } transition-transform duration-700 ease-out group-hover:scale-105`}
      />
    )
  }

  if (project.videoUrl && !videoFailed) {
    return (
      <div className="absolute inset-0 w-full h-full bg-[#121212]">
        {!videoReady && (
          <div
            className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(212,175,119,0.16),transparent_60%),linear-gradient(135deg,#1A1A1A_0%,#0B0B0B_100%)] animate-pulse"
            aria-hidden="true"
          />
        )}
        <video
          ref={videoRef}
          src={encodeURI(project.videoUrl)}
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          onLoadedMetadata={(e) => {
            // Catch audio-only / unsupported HEVC (hvc1) tracks that render black in Chrome
            if (e.currentTarget.videoWidth === 0) {
              setVideoFailed(true)
            }
          }}
          onCanPlay={(e) => {
            setVideoReady(true)
            e.currentTarget.muted = true
            e.currentTarget.play().catch(() => {})
          }}
          onError={() => setVideoFailed(true)}
          className={`absolute inset-0 w-full h-full object-cover transition-all duration-700 ease-out group-hover:scale-105 ${
            videoReady ? 'opacity-100' : 'opacity-0'
          }`}
        />
        <WaveformPlayOverlay isReady={videoReady} />
      </div>
    )
  }

  // Fallback for >100MB or unsupported HEVC codecs when viewed on web
  return (
    <div className="absolute inset-0 w-full h-full bg-[radial-gradient(circle_at_top_right,rgba(212,175,119,0.16),transparent_60%),linear-gradient(135deg,#1A1A1A_0%,#0B0B0B_100%)] flex flex-col items-center justify-center p-4">
      <WaveformPlayOverlay />
      <span className="mt-20 inline-flex items-center gap-1.5 text-[10px] uppercase tracking-[0.22em] text-[#8E8E8E]">
        <Film className="w-3 h-3 text-[#D4AF77]" />
        {project.title}
      </span>
    </div>
  )
}

export function ProjectsShowcase() {
  const [activeCategory, setActiveCategory] = useState(PROJECT_CATEGORIES[0])
  const [selectedProject, setSelectedProject] = useState(null)
  const [copiedId, setCopiedId] = useState(null)

  const filteredProjects = useMemo(
    () => PROJECTS.filter((project) => project.category === activeCategory),
    [activeCategory]
  )

  const handleShare = async (e, project) => {
    e.stopPropagation()
    const shareUrl = `${window.location.origin}/projects/${project.slug}`
    try {
      if (navigator.share) {
        await navigator.share({
          title: project.title,
          text: project.shortDescription,
          url: shareUrl,
        })
      } else if (navigator.clipboard) {
        await navigator.clipboard.writeText(shareUrl)
      }
      setCopiedId(project.id)
      setTimeout(() => setCopiedId(null), 2000)
    } catch {
      // Ignore cancelled share sheet
    }
  }

  return (
    <section
      id="projects"
      className="relative py-12 sm:py-20 bg-[#0A0A0A]"
    >
      <div className="max-w-7xl mx-auto px-3 sm:px-8">
        {/* Centered Segmented Pill Filter Bar */}
        <div className="flex justify-center mb-8 sm:mb-10">
          <div
            className="inline-flex items-center gap-1 sm:gap-1.5 rounded-full border border-white/[0.12] bg-[#141414]/90 backdrop-blur-md p-1.5 max-w-full overflow-x-auto no-scrollbar"
            role="tablist"
            aria-label="Filter projects by media type"
          >
            {PROJECT_CATEGORIES.map((category, index) => {
              const isActive = activeCategory === category
              return (
                <div key={category} className="flex items-center shrink-0">
                  {index > 0 && (
                    <span
                      className="text-white/25 text-xs px-1 select-none hidden sm:inline"
                      aria-hidden="true"
                    >
                      &bull;
                    </span>
                  )}
                  <button
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveCategory(category)}
                    className={`relative rounded-full px-4 sm:px-5 py-1.5 sm:py-2 text-xs sm:text-sm font-medium transition-colors duration-300 ${
                      isActive ? 'text-white' : 'text-[#9E9E9E] hover:text-white'
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="bento-filter-pill"
                        transition={{ type: 'spring', stiffness: 350, damping: 30 }}
                        className="absolute inset-0 rounded-full bg-white/[0.14] border border-white/15"
                      />
                    )}
                    <span className="relative z-10 whitespace-nowrap">{category}</span>
                  </button>
                </div>
              )
            })}
          </div>
        </div>

        {/* Clean Visual Bento Grid with fixed responsive tile heights */}
        <motion.div
          key={activeCategory}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35, ease: luxuryEase }}
          className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-5 grid-flow-dense"
        >
          {filteredProjects.map((project) => {
            const isCopied = copiedId === project.id
            const spanClass = project.bentoWide ? 'col-span-2' : 'col-span-1'

            return (
              <article
                key={project.id}
                onClick={() => setSelectedProject(project)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault()
                    setSelectedProject(project)
                  }
                }}
                tabIndex={0}
                role="button"
                aria-label={`Open ${project.title}`}
                className={`${spanClass} h-[205px] sm:h-[250px] lg:h-[280px] group relative overflow-hidden rounded-xl sm:rounded-2xl border border-white/[0.1] bg-[#121212] cursor-pointer transition-all duration-300 hover:border-[#D4AF77]/65 hover:shadow-[0_14px_40px_rgba(0,0,0,0.7)]`}
              >
                <BentoTileMedia project={project} />

                <div
                  className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/15 to-transparent pointer-events-none"
                  aria-hidden="true"
                />

                <div className="absolute top-2.5 right-2.5 sm:top-3.5 sm:right-3.5 z-10 flex items-center gap-1.5">
                  {project.isLoop && (
                    <span className="inline-flex items-center gap-1 rounded-full bg-black/70 backdrop-blur-md border border-white/15 px-2.5 py-1 text-[10px] font-medium uppercase tracking-[0.14em] text-white">
                      <Repeat className="w-3 h-3" />
                      <span>LOOP</span>
                    </span>
                  )}

                  <button
                    type="button"
                    onClick={(e) => handleShare(e, project)}
                    title="Copy project link"
                    aria-label={`Copy share link for ${project.title}`}
                    className="flex h-7 w-7 sm:h-8 sm:w-8 items-center justify-center rounded-full bg-black/65 backdrop-blur-md border border-white/15 text-white/85 opacity-90 sm:opacity-0 sm:group-hover:opacity-100 hover:border-[#D4AF77] hover:text-[#D4AF77] transition-all"
                  >
                    {isCopied ? (
                      <Check className="w-3.5 h-3.5 text-[#D4AF77]" />
                    ) : (
                      <Share2 className="w-3.5 h-3.5" />
                    )}
                  </button>
                </div>

                <div className="absolute inset-x-0 bottom-0 p-3 sm:p-4 z-10 pointer-events-none">
                  <span className="block text-[10px] sm:text-xs font-medium uppercase tracking-[0.12em] text-white leading-tight drop-shadow">
                    {project.tileLabel}
                  </span>
                  <span className="mt-0.5 block text-[11px] sm:text-xs text-[#D4AF77] truncate opacity-95 sm:opacity-0 sm:group-hover:opacity-100 transition-opacity duration-300">
                    {project.title}
                  </span>
                </div>
              </article>
            )
          })}
        </motion.div>
      </div>

      <ProjectDetailModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  )
}
