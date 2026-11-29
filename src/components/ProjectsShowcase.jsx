import { useState, useMemo, useRef } from 'react'
import { Link } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { ArrowUpRight, Film, Calendar, MapPin, Play, Share2, Check, Images } from 'lucide-react'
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
          <span className="flex h-14 w-14 items-center justify-center rounded-full border border-[#D4AF77]/70 bg-black/55 backdrop-blur-md text-[#D4AF77] transition-all duration-300 group-hover:scale-110 group-hover:bg-[#D4AF77] group-hover:text-[#0A0A0A]">
            <Play className="w-5 h-5 fill-current ml-0.5" />
          </span>
        </div>
      </div>
    )
  }

  return (
    <div className="relative aspect-[16/10] w-full overflow-hidden bg-gradient-to-br from-[#161616] via-[#101010] to-[#0A0A0A] flex flex-col items-center justify-center p-6 text-center">
      <span className="flex h-14 w-14 items-center justify-center rounded-full border border-[#D4AF77]/50 bg-[#D4AF77]/10 text-[#D4AF77] mb-3 transition-transform duration-300 group-hover:scale-110">
        <Film className="w-6 h-6" />
      </span>
      <span className="font-serif text-lg text-[#E5D3B3]">{project.title}</span>
      <span className="mt-1 text-[10px] uppercase tracking-[0.22em] text-[#737373]">
        AVSR Film Production
      </span>
    </div>
  )
}

export function ProjectsShowcase() {
  const [activeCategory, setActiveCategory] = useState('All')
  const [selectedProject, setSelectedProject] = useState(null)
  const [copiedId, setCopiedId] = useState(null)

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
      // Ignore canceled share sheets
    }
  }

  return (
    <section
      id="projects"
      className="relative py-16 sm:py-24 bg-[#0D0D0D]"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <SectionHeading
            eyebrow="Completed Works"
            title="Projects"
            highlight="I've Done"
            description="Every completed shoot, commercial film, wedding series, and design project in one place. View any project or copy its direct link to share."
          />

          <span className="text-xs uppercase tracking-[0.2em] text-[#8E8E8E]">
            Showing {filteredProjects.length} of {PROJECTS.length} Projects
          </span>
        </div>

        {/* Category Filter Pills */}
        <div
          className="mt-9 flex flex-wrap gap-2"
          role="tablist"
          aria-label="Filter projects by category"
        >
          {PROJECT_CATEGORIES.map((category) => {
            const isActive = activeCategory === category
            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveCategory(category)}
                className={`relative rounded-full px-4 py-2 text-xs tracking-[0.12em] uppercase transition-colors duration-300 border ${
                  isActive
                    ? 'border-[#D4AF77] text-[#0A0A0A] font-semibold'
                    : 'border-white/10 bg-[#141414] text-[#B3B3B3] hover:border-[#D4AF77]/50 hover:text-white'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="active-category-pill"
                    transition={{ type: 'spring', stiffness: 320, damping: 28 }}
                    className="absolute inset-0 rounded-full bg-[#D4AF77] -z-0"
                  />
                )}
                <span className="relative z-10">{category}</span>
              </button>
            )
          })}
        </div>

        {/* Projects Grid */}
        <motion.div
          layout
          className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-8"
        >
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project, idx) => {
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
                          <span className="inline-flex items-center gap-1.5 rounded-full bg-black/70 backdrop-blur-md border border-white/15 px-3 py-1 text-[10px] uppercase tracking-[0.14em] text-white">
                            <Images className="w-3 h-3 text-[#D4AF77]" />
                            {project.gallery.length} Photos
                          </span>
                        )}
                        {project.hasVideo && (
                          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#D4AF77]/90 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.16em] text-[#0A0A0A]">
                            <Film className="w-3 h-3" />
                            Video
                          </span>
                        )}
                      </div>
                    </div>

                    <div className="p-6 sm:p-7 pb-4">
                      <div className="flex items-center gap-2 text-xs text-[#8E8E8E] mb-2">
                        <MapPin className="w-3.5 h-3.5 text-[#D4AF77]" />
                        <span>{project.location}</span>
                      </div>
                      <h3
                        onClick={() => setSelectedProject(project)}
                        className="font-serif text-2xl sm:text-3xl text-white group-hover:text-[#E5D3B3] transition-colors cursor-pointer"
                      >
                        {project.title}
                      </h3>
                      <p className="mt-2.5 text-sm text-[#A3A3A3] font-light leading-relaxed">
                        {project.shortDescription}
                      </p>
                    </div>
                  </div>

                  <div className="px-6 sm:px-7 pb-6 pt-4 border-t border-white/[0.06] flex flex-wrap items-center justify-between gap-3">
                    <button
                      type="button"
                      onClick={() => setSelectedProject(project)}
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
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  )
}
