import { useState, useMemo, useRef } from 'react'
import { Link } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import {
  ArrowUpRight,
  Film,
  Play,
  Share2,
  Check,
  Images,
  ExternalLink,
} from 'lucide-react'
import { PROJECT_CATEGORIES, PROJECTS } from '../data/portfolioData'
import { SectionHeading } from './ui/SectionHeading'
import { LazyImage } from './ui/LazyImage'
import { ProjectDetailModal } from './ProjectDetailModal'
import { luxuryEase } from './ui/MotionPrimitives'

function ProjectCoverMedia({ project }) {
  const videoRef = useRef(null)
  const [videoFailed, setVideoFailed] = useState(false)

  const handleMouseEnter = () => {
    if (project.hoverPreview && !videoFailed && videoRef.current) {
      videoRef.current.play().catch(() => {})
    }
  }

  const handleMouseLeave = () => {
    if (project.hoverPreview && !videoFailed && videoRef.current) {
      videoRef.current.pause()
    }
  }

  if (project.coverImage) {
    return (
      <LazyImage
        src={project.coverImage}
        alt={project.title}
        aspectClass="aspect-[16/10]"
        className="transition-transform duration-700 ease-out group-hover:scale-105"
      />
    )
  }

  if (project.videoUrl && !videoFailed) {
    return (
      <div
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
        className="relative aspect-[16/10] w-full overflow-hidden bg-[#141414]"
      >
        <video
          ref={videoRef}
          src={`${encodeURI(project.videoUrl)}#t=1.2`}
          muted
          loop
          playsInline
          preload="metadata"
          onError={() => setVideoFailed(true)}
          className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
        />
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
          <span className="flex h-12 w-12 sm:h-14 sm:w-14 items-center justify-center rounded-full border border-[#D4AF77]/80 bg-black/60 backdrop-blur-md text-[#D4AF77] transition-all duration-300 group-hover:scale-110 group-hover:bg-[#D4AF77] group-hover:text-[#0A0A0A] shadow-lg">
            <Play className="w-5 h-5 fill-current ml-0.5" />
          </span>
        </div>
      </div>
    )
  }

  return (
    <div className="relative aspect-[16/10] w-full overflow-hidden bg-[radial-gradient(circle_at_top_right,rgba(212,175,119,0.14),transparent_55%),linear-gradient(135deg,#171717_0%,#0B0B0B_100%)] flex flex-col items-center justify-center p-6 text-center">
      <div className="absolute inset-3 border border-white/[0.06] pointer-events-none" />
      <span className="flex h-12 w-12 items-center justify-center rounded-full border border-[#D4AF77]/50 bg-[#D4AF77]/12 text-[#D4AF77] mb-2.5">
        <Film className="w-5 h-5" />
      </span>
      <span className="font-serif text-lg sm:text-xl text-[#E5D3B3] line-clamp-1">
        {project.title}
      </span>
      <span className="mt-1 text-[10px] uppercase tracking-[0.24em] text-[#8E8E8E]">
        AVSR Film Archive
      </span>
    </div>
  )
}

export function ProjectsShowcase() {
  const [activeCategory, setActiveCategory] = useState('All')
  const [selectedProject, setSelectedProject] = useState(null)
  const [copiedId, setCopiedId] = useState(null)

  const categoryCounts = useMemo(() => {
    const counts = { All: PROJECTS.length }
    for (const cat of PROJECT_CATEGORIES) {
      if (cat !== 'All') {
        counts[cat] = PROJECTS.filter((p) => p.category === cat).length
      }
    }
    return counts
  }, [])

  const filteredProjects = useMemo(() => {
    if (activeCategory === 'All') return PROJECTS
    return PROJECTS.filter((project) => project.category === activeCategory)
  }, [activeCategory])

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
      className="relative py-14 sm:py-24 bg-[#0B0B0B]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        {/* Clean Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-6 border-b border-white/[0.07]">
          <SectionHeading
            eyebrow="Completed Work"
            title="My"
            highlight="Projects"
            description="A clean showcase of my completed video productions, weddings, fashion portraits, and visual designs. Tap any project to watch or view full frames."
          />

          <span className="text-[11px] uppercase tracking-[0.2em] text-[#8E8E8E] shrink-0">
            {filteredProjects.length} {filteredProjects.length === 1 ? 'Project' : 'Projects'}
          </span>
        </div>

        {/* Mobile-First Single-Row Scrollable Category Bar */}
        <div
          className="mt-6 -mx-4 px-4 sm:mx-0 sm:px-0 flex items-center gap-2 overflow-x-auto no-scrollbar pb-2"
          role="tablist"
          aria-label="Filter projects by category"
        >
          {PROJECT_CATEGORIES.map((category) => {
            const isActive = activeCategory === category
            const count = categoryCounts[category] ?? 0
            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveCategory(category)}
                className={`relative shrink-0 inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-[11px] sm:text-xs tracking-[0.11em] uppercase transition-colors duration-300 border ${
                  isActive
                    ? 'border-[#D4AF77] text-[#0A0A0A] font-semibold'
                    : 'border-white/10 bg-[#141414] text-[#B3B3B3] hover:border-[#D4AF77]/50 hover:text-white'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="active-category-pill"
                    transition={{ type: 'spring', stiffness: 320, damping: 28 }}
                    className="absolute inset-0 rounded-full bg-[#D4AF77]"
                  />
                )}
                <span className="relative z-10">{category}</span>
                <span
                  className={`relative z-10 text-[10px] font-mono ${
                    isActive ? 'text-[#0A0A0A]/75' : 'text-[#737373]'
                  }`}
                >
                  {count}
                </span>
              </button>
            )
          })}
        </div>

        {/* Uniform, Disciplined Responsive Grid (1 col mobile, 2 col tablet, 3 col desktop) */}
        <motion.div
          layout
          className="mt-7 sm:mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-7"
        >
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project, idx) => {
              const isCopied = copiedId === project.id
              const mediaLabel = project.hasVideo
                ? project.videos?.length > 1
                  ? `${project.videos.length} Videos`
                  : 'Video'
                : project.gallery?.length > 1
                ? `${project.gallery.length} Photos`
                : 'Photo'

              return (
                <motion.article
                  layout
                  key={project.id}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.4, delay: (idx % 3) * 0.04, ease: luxuryEase }}
                  className="group flex flex-col justify-between rounded-sm border border-white/[0.08] bg-[#111111] overflow-hidden transition-colors duration-300 hover:border-[#D4AF77]/55"
                >
                  <div>
                    {/* Clean Visual Thumbnail — single unobtrusive media badge */}
                    <div
                      onClick={() => setSelectedProject(project)}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' || e.key === ' ') {
                          e.preventDefault()
                          setSelectedProject(project)
                        }
                      }}
                      tabIndex={0}
                      role="button"
                      aria-label={`Open project: ${project.title}`}
                      className="relative cursor-pointer overflow-hidden"
                    >
                      <ProjectCoverMedia project={project} />
                      <div
                        className="absolute inset-0 bg-gradient-to-t from-[#111111] via-transparent to-transparent opacity-75 pointer-events-none"
                        aria-hidden="true"
                      />

                      <span className="absolute top-3 right-3 inline-flex items-center gap-1.5 rounded-full bg-black/75 backdrop-blur-md border border-white/15 px-2.5 py-1 text-[10px] uppercase tracking-[0.14em] text-[#E5D3B3] pointer-events-none">
                        {project.hasVideo ? (
                          <Film className="w-3 h-3 text-[#D4AF77]" />
                        ) : (
                          <Images className="w-3 h-3 text-[#D4AF77]" />
                        )}
                        {mediaLabel}
                      </span>
                    </div>

                    {/* Uniform Structured Body */}
                    <div className="p-5 pb-4">
                      <div className="flex items-center justify-between gap-2 text-[11px] uppercase tracking-[0.16em]">
                        <span className="text-[#D4AF77] truncate">{project.category}</span>
                        <span className="text-[#737373] font-mono shrink-0">{project.year}</span>
                      </div>

                      <h3
                        onClick={() => setSelectedProject(project)}
                        className="mt-2 font-serif text-xl sm:text-2xl text-white group-hover:text-[#E5D3B3] transition-colors cursor-pointer line-clamp-1"
                      >
                        {project.title}
                      </h3>

                      <p className="mt-2 text-sm text-[#A3A3A3] font-light leading-relaxed line-clamp-2 min-h-[2.75rem]">
                        {project.shortDescription}
                      </p>
                    </div>
                  </div>

                  {/* Mobile-Proof 1-Row Footer Actions (44px tap targets) */}
                  <div className="px-5 pb-5 pt-3 border-t border-white/[0.06] flex items-center gap-2.5">
                    <button
                      type="button"
                      onClick={() => setSelectedProject(project)}
                      className="flex-1 inline-flex items-center justify-center gap-2 rounded-full border border-[#D4AF77]/50 bg-[#D4AF77]/12 px-4 py-2.5 text-xs font-medium uppercase tracking-[0.15em] text-[#E5D3B3] transition-colors hover:bg-[#D4AF77] hover:text-[#0A0A0A]"
                    >
                      <span>{project.hasVideo ? 'Watch' : 'View'}</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </button>

                    <button
                      type="button"
                      onClick={(e) => handleShare(e, project)}
                      title="Copy shareable link"
                      aria-label={`Copy shareable link for ${project.title}`}
                      className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/12 bg-[#161616] text-[#B3B3B3] hover:border-[#D4AF77] hover:text-[#D4AF77] transition-colors"
                    >
                      {isCopied ? (
                        <Check className="w-4 h-4 text-[#D4AF77]" />
                      ) : (
                        <Share2 className="w-4 h-4" />
                      )}
                    </button>

                    <Link
                      to={`/projects/${project.slug}`}
                      title="Open dedicated project page"
                      aria-label={`Open full page for ${project.title}`}
                      className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/12 bg-[#161616] text-[#B3B3B3] hover:border-[#D4AF77] hover:text-[#D4AF77] transition-colors"
                    >
                      <ExternalLink className="w-4 h-4" />
                    </Link>
                  </div>
                </motion.article>
              )
            })}
          </AnimatePresence>
        </motion.div>
      </div>

      <ProjectDetailModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  )
}
