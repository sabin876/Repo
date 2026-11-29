import { useState, useMemo, useRef } from 'react'
import { Link } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import {
  ArrowUpRight,
  Film,
  Calendar,
  MapPin,
  Play,
  Share2,
  Check,
  Images,
  Camera,
  Sparkles,
} from 'lucide-react'
import { PROJECT_CATEGORIES, PROJECTS } from '../data/portfolioData'
import { SectionHeading } from './ui/SectionHeading'
import { LazyImage } from './ui/LazyImage'
import { ProjectDetailModal } from './ProjectDetailModal'
import { luxuryEase } from './ui/MotionPrimitives'

function ProjectCoverMedia({ project, aspectClass = 'aspect-[16/10]' }) {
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
        aspectClass={aspectClass}
        className="transition-transform duration-700 ease-out group-hover:scale-105"
      />
    )
  }

  if (project.videoUrl && !videoFailed) {
    return (
      <div
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
        className={`relative ${aspectClass} w-full overflow-hidden bg-[#141414]`}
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
          <span className="flex h-14 w-14 items-center justify-center rounded-full border border-[#D4AF77]/75 bg-black/60 backdrop-blur-md text-[#D4AF77] transition-all duration-300 group-hover:scale-110 group-hover:bg-[#D4AF77] group-hover:text-[#0A0A0A] shadow-lg">
            <Play className="w-5 h-5 fill-current ml-0.5" />
          </span>
        </div>
      </div>
    )
  }

  // Branded Cinema Slate fallback when large >100MB local video is hosted externally
  return (
    <div
      className={`relative ${aspectClass} w-full overflow-hidden bg-[radial-gradient(circle_at_top_right,rgba(212,175,119,0.14),transparent_55%),linear-gradient(135deg,#171717_0%,#0B0B0B_100%)] flex flex-col items-center justify-center p-6 text-center`}
    >
      <div className="absolute inset-4 border border-white/[0.06] pointer-events-none" />
      <span className="flex h-14 w-14 items-center justify-center rounded-full border border-[#D4AF77]/50 bg-[#D4AF77]/12 text-[#D4AF77] mb-3 transition-transform duration-300 group-hover:scale-110">
        <Film className="w-6 h-6" />
      </span>
      <span className="font-serif text-xl sm:text-2xl text-[#E5D3B3]">
        {project.title}
      </span>
      <span className="mt-1.5 text-[10px] uppercase tracking-[0.26em] text-[#8E8E8E]">
        AVSR Film Archive &bull; {project.year}
      </span>
    </div>
  )
}

export function ProjectsShowcase() {
  const [activeCategory, setActiveCategory] = useState('All')
  const [selectedState, setSelectedState] = useState({ project: null, frame: null })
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

  const openProject = (project, initialFrame = null) => {
    setSelectedState({ project, frame: initialFrame })
  }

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

  const hasSpotlight = filteredProjects.length >= 3
  const spotlightProject = hasSpotlight ? filteredProjects[0] : null
  const gridProjects = hasSpotlight ? filteredProjects.slice(1) : filteredProjects

  return (
    <section
      id="projects"
      className="relative py-16 sm:py-24 bg-[#0B0B0B]"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b border-white/[0.07]">
          <SectionHeading
            eyebrow="Project Archive"
            title="Selected"
            highlight="Projects"
            description="Browse completed commercial films, bridal shoots, editorial portraits, and creative branding work. Select any card to watch films, inspect frames, or copy a share link."
          />

          <div className="flex items-center gap-3 text-xs uppercase tracking-[0.2em] text-[#9E9E9E]">
            <span className="h-2 w-2 rounded-full bg-[#D4AF77]" />
            <span>
              {filteredProjects.length} of {PROJECTS.length} Projects
            </span>
          </div>
        </div>

        {/* Category Filter Tabs */}
        <div
          className="mt-8 flex flex-wrap gap-2.5"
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
                className={`relative inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs tracking-[0.12em] uppercase transition-colors duration-300 border ${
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

        {/* Flagship Spotlight Lead Project */}
        <AnimatePresence mode="wait">
          {spotlightProject && (
            <motion.article
              key={`spotlight-${spotlightProject.id}`}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.5, ease: luxuryEase }}
              className="group mt-10 grid grid-cols-1 lg:grid-cols-12 rounded-sm border border-[#D4AF77]/30 bg-[#111111] overflow-hidden shadow-[0_24px_60px_rgba(0,0,0,0.6)] hover:border-[#D4AF77]/70 transition-colors duration-500"
            >
              {/* Spotlight Visual (Left 7 cols) */}
              <div
                onClick={() => openProject(spotlightProject)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault()
                    openProject(spotlightProject)
                  }
                }}
                tabIndex={0}
                role="button"
                aria-label={`Open featured project: ${spotlightProject.title}`}
                className="lg:col-span-7 relative cursor-pointer overflow-hidden"
              >
                <ProjectCoverMedia
                  project={spotlightProject}
                  aspectClass="aspect-[16/10] lg:h-full lg:min-h-[400px]"
                />
                <div
                  className="absolute inset-0 bg-gradient-to-t from-[#111111]/85 via-transparent to-black/25 pointer-events-none"
                  aria-hidden="true"
                />

                {/* Animated Viewfinder Corners */}
                <span className="pointer-events-none absolute top-4 left-4 w-5 h-5 border-t border-l border-[#D4AF77]/60 group-hover:border-[#D4AF77] transition-colors" />
                <span className="pointer-events-none absolute top-4 right-4 w-5 h-5 border-t border-r border-[#D4AF77]/60 group-hover:border-[#D4AF77] transition-colors" />
                <span className="pointer-events-none absolute bottom-4 left-4 w-5 h-5 border-b border-l border-[#D4AF77]/60 group-hover:border-[#D4AF77] transition-colors" />
                <span className="pointer-events-none absolute bottom-4 right-4 w-5 h-5 border-b border-r border-[#D4AF77]/60 group-hover:border-[#D4AF77] transition-colors" />

                <div className="absolute top-5 left-5 flex items-center gap-2 pointer-events-none">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-[#D4AF77] px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#0A0A0A]">
                    <Sparkles className="w-3 h-3" />
                    Featured Project
                  </span>
                  <span className="rounded-full bg-black/70 backdrop-blur-md border border-white/15 px-3 py-1 text-[10px] uppercase tracking-[0.2em] text-[#E5D3B3]">
                    {spotlightProject.category}
                  </span>
                </div>
              </div>

              {/* Spotlight Editorial Details (Right 5 cols) */}
              <div className="lg:col-span-5 p-6 sm:p-8 lg:p-10 flex flex-col justify-between">
                <div>
                  <div className="flex flex-wrap items-center gap-4 text-xs text-[#8E8E8E]">
                    <span className="inline-flex items-center gap-1.5 text-[#D4AF77] font-mono">
                      <Calendar className="w-3.5 h-3.5" />
                      {spotlightProject.year}
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <MapPin className="w-3.5 h-3.5 text-[#D4AF77]" />
                      {spotlightProject.location}
                    </span>
                  </div>

                  <h3
                    onClick={() => openProject(spotlightProject)}
                    className="mt-4 font-serif text-3xl sm:text-4xl text-white group-hover:text-[#E5D3B3] transition-colors cursor-pointer leading-tight"
                  >
                    {spotlightProject.title}
                  </h3>

                  <p className="mt-4 text-sm sm:text-base text-[#B3B3B3] font-light leading-relaxed">
                    {spotlightProject.overview || spotlightProject.shortDescription}
                  </p>

                  <div className="mt-6 pt-5 border-t border-white/[0.07] grid grid-cols-2 gap-4 text-xs">
                    <div>
                      <span className="block text-[10px] uppercase tracking-[0.2em] text-[#737373]">
                        Client
                      </span>
                      <span className="mt-1 block text-white">
                        {spotlightProject.client}
                      </span>
                    </div>
                    <div>
                      <span className="block text-[10px] uppercase tracking-[0.2em] text-[#737373]">
                        Production
                      </span>
                      <span className="mt-1 inline-flex items-center gap-1.5 text-white">
                        <Camera className="w-3.5 h-3.5 text-[#D4AF77]" />
                        {spotlightProject.gear}
                      </span>
                    </div>
                  </div>

                  {/* Quick Gallery Peek */}
                  {spotlightProject.gallery?.length > 0 && (
                    <div className="mt-6">
                      <span className="block text-[10px] uppercase tracking-[0.2em] text-[#737373] mb-2.5">
                        Preview Stills
                      </span>
                      <div className="flex items-center gap-2.5">
                        {spotlightProject.gallery.slice(0, 4).map((thumb, tIdx) => (
                          <button
                            key={tIdx}
                            type="button"
                            onClick={() => openProject(spotlightProject, thumb)}
                            className="h-14 w-14 rounded-sm overflow-hidden border border-white/15 hover:border-[#D4AF77] transition-colors"
                            aria-label={`Preview ${spotlightProject.title} frame ${tIdx + 1}`}
                          >
                            <LazyImage
                              src={thumb}
                              alt={`${spotlightProject.title} frame ${tIdx + 1}`}
                              aspectClass="aspect-square"
                            />
                          </button>
                        ))}
                      </div>
                    </div>
                  )}
                </div>

                {/* Spotlight Actions */}
                <div className="mt-8 pt-6 border-t border-white/[0.07] flex flex-wrap items-center justify-between gap-3">
                  <button
                    type="button"
                    onClick={() => openProject(spotlightProject)}
                    className="inline-flex items-center gap-2 rounded-full bg-[#D4AF77] px-6 py-2.5 text-xs font-semibold uppercase tracking-[0.16em] text-[#0A0A0A] transition-colors hover:bg-[#E5D3B3]"
                  >
                    <span>
                      {spotlightProject.hasVideo ? 'Watch Film & Gallery' : 'View Project'}
                    </span>
                    <ArrowUpRight className="w-4 h-4" />
                  </button>

                  <div className="flex items-center gap-4">
                    <button
                      type="button"
                      onClick={(e) => handleShare(e, spotlightProject)}
                      className="inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.14em] text-[#9E9E9E] hover:text-[#D4AF77] transition-colors"
                    >
                      {copiedId === spotlightProject.id ? (
                        <>
                          <Check className="w-3.5 h-3.5 text-[#D4AF77]" />
                          <span className="text-[#D4AF77]">Copied</span>
                        </>
                      ) : (
                        <>
                          <Share2 className="w-3.5 h-3.5" />
                          <span>Share</span>
                        </>
                      )}
                    </button>

                    <Link
                      to={`/projects/${spotlightProject.slug}`}
                      className="text-xs uppercase tracking-[0.14em] text-[#737373] hover:text-white transition-colors"
                    >
                      Full Page &rarr;
                    </Link>
                  </div>
                </div>
              </div>
            </motion.article>
          )}
        </AnimatePresence>

        {/* Remaining Projects 2-Column Showcase Grid */}
        <motion.div
          layout
          className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-8"
        >
          <AnimatePresence mode="popLayout">
            {gridProjects.map((project, idx) => {
              const isCopied = copiedId === project.id
              return (
                <motion.article
                  layout
                  key={project.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.45, delay: (idx % 2) * 0.05, ease: luxuryEase }}
                  whileHover={{ y: -4 }}
                  className="group relative flex flex-col justify-between rounded-sm border border-white/[0.08] bg-[#111111] overflow-hidden transition-colors duration-500 hover:border-[#D4AF77]/55 hover:shadow-[0_20px_50px_rgba(0,0,0,0.65)]"
                >
                  <div>
                    <div
                      onClick={() => openProject(project)}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' || e.key === ' ') {
                          e.preventDefault()
                          openProject(project)
                        }
                      }}
                      tabIndex={0}
                      role="button"
                      aria-label={`Open project: ${project.title}`}
                      className="relative cursor-pointer overflow-hidden"
                    >
                      <ProjectCoverMedia project={project} />
                      <div
                        className="absolute inset-0 bg-gradient-to-t from-[#111111] via-transparent to-black/25 pointer-events-none"
                        aria-hidden="true"
                      />

                      <span className="pointer-events-none absolute top-3 left-3 w-4 h-4 border-t border-l border-[#D4AF77]/0 group-hover:border-[#D4AF77]/80 transition-all duration-300" />
                      <span className="pointer-events-none absolute top-3 right-3 w-4 h-4 border-t border-r border-[#D4AF77]/0 group-hover:border-[#D4AF77]/80 transition-all duration-300" />

                      <div className="absolute top-4 left-4 right-4 flex items-center justify-between pointer-events-none">
                        <span className="rounded-full bg-black/65 backdrop-blur-md border border-white/15 px-3 py-1 text-[10px] uppercase tracking-[0.2em] text-[#E5D3B3]">
                          {project.category}
                        </span>
                        <span className="inline-flex items-center gap-1.5 rounded-full bg-black/65 backdrop-blur-md border border-white/15 px-3 py-1 text-[11px] font-mono text-[#D4AF77]">
                          <Calendar className="w-3 h-3" />
                          {project.year}
                        </span>
                      </div>

                      <div className="absolute bottom-4 right-4 flex items-center gap-2 pointer-events-none">
                        {project.gallery?.length > 1 && (
                          <span className="inline-flex items-center gap-1.5 rounded-full bg-black/75 backdrop-blur-md border border-white/15 px-3 py-1 text-[10px] uppercase tracking-[0.14em] text-white">
                            <Images className="w-3 h-3 text-[#D4AF77]" />
                            {project.gallery.length} Photos
                          </span>
                        )}
                        {project.hasVideo && (
                          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#D4AF77]/95 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.16em] text-[#0A0A0A]">
                            <Film className="w-3 h-3" />
                            {project.videos?.length > 1
                              ? `${project.videos.length} Videos`
                              : 'Video'}
                          </span>
                        )}
                      </div>
                    </div>

                    <div className="p-6 sm:p-7 pb-4">
                      <div className="flex items-center justify-between gap-2 text-xs text-[#8E8E8E] mb-2">
                        <span className="inline-flex items-center gap-1.5">
                          <MapPin className="w-3.5 h-3.5 text-[#D4AF77]" />
                          {project.location}
                        </span>
                        <span className="text-[11px] text-[#666666]">{project.client}</span>
                      </div>
                      <h3
                        onClick={() => openProject(project)}
                        className="font-serif text-2xl sm:text-3xl text-white group-hover:text-[#E5D3B3] transition-colors cursor-pointer"
                      >
                        {project.title}
                      </h3>
                      <p className="mt-2.5 text-sm text-[#A3A3A3] font-light leading-relaxed">
                        {project.shortDescription}
                      </p>

                      {/* Mini Photo Strip for Multi-Frame Shoots */}
                      {project.gallery?.length > 1 && (
                        <div className="mt-4 flex items-center gap-2">
                          {project.gallery.slice(0, 4).map((thumb, tIdx) => (
                            <button
                              key={tIdx}
                              type="button"
                              onClick={() => openProject(project, thumb)}
                              className="h-11 w-11 rounded-sm overflow-hidden border border-white/15 hover:border-[#D4AF77] transition-colors"
                              aria-label={`Open ${project.title} frame ${tIdx + 1}`}
                            >
                              <LazyImage
                                src={thumb}
                                alt={`${project.title} frame ${tIdx + 1}`}
                                aspectClass="aspect-square"
                              />
                            </button>
                          ))}
                          {project.gallery.length > 4 && (
                            <button
                              type="button"
                              onClick={() => openProject(project)}
                              className="h-11 px-2.5 rounded-sm border border-white/10 bg-[#181818] text-[11px] font-mono text-[#D4AF77] hover:border-[#D4AF77] transition-colors"
                            >
                              +{project.gallery.length - 4}
                            </button>
                          )}
                        </div>
                      )}
                    </div>
                  </div>

                  <div className="px-6 sm:px-7 pb-6 pt-4 border-t border-white/[0.06] flex flex-wrap items-center justify-between gap-3">
                    <button
                      type="button"
                      onClick={() => openProject(project)}
                      className="inline-flex items-center gap-2 rounded-full border border-[#D4AF77]/50 bg-[#D4AF77]/10 px-5 py-2 text-xs font-medium uppercase tracking-[0.16em] text-[#E5D3B3] transition-all duration-300 hover:bg-[#D4AF77] hover:text-[#0A0A0A]"
                    >
                      <span>{project.hasVideo ? 'Watch & View' : 'View Project'}</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </button>

                    <div className="flex items-center gap-4">
                      <button
                        type="button"
                        onClick={(e) => handleShare(e, project)}
                        className="inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.14em] text-[#9E9E9E] hover:text-[#D4AF77] transition-colors"
                        aria-label={`Copy shareable link for ${project.title}`}
                      >
                        {isCopied ? (
                          <>
                            <Check className="w-3.5 h-3.5 text-[#D4AF77]" />
                            <span className="text-[#D4AF77]">Copied</span>
                          </>
                        ) : (
                          <>
                            <Share2 className="w-3.5 h-3.5" />
                            <span>Share</span>
                          </>
                        )}
                      </button>

                      <Link
                        to={`/projects/${project.slug}`}
                        className="text-xs uppercase tracking-[0.14em] text-[#737373] hover:text-white transition-colors"
                      >
                        Open Page &rarr;
                      </Link>
                    </div>
                  </div>
                </motion.article>
              )
            })}
          </AnimatePresence>
        </motion.div>
      </div>

      <ProjectDetailModal
        project={selectedState.project}
        initialFrame={selectedState.frame}
        onClose={() => setSelectedState({ project: null, frame: null })}
      />
    </section>
  )
}
