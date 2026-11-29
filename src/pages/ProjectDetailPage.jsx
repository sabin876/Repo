import { useEffect, useState } from 'react'
import { useParams, useNavigate, Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowLeft, MapPin, Calendar, Camera, Film, ArrowUpRight, Share2, Check } from 'lucide-react'
import { PROJECTS } from '../data/portfolioData'
import { SITE_CONFIG } from '../data/siteConfig'
import { LazyImage } from '../components/ui/LazyImage'
import { luxuryEase } from '../components/ui/MotionPrimitives'

export function ProjectDetailPage() {
  const { slug } = useParams()
  const navigate = useNavigate()
  const project = PROJECTS.find((p) => p.slug === slug)
  const [selectedFrame, setSelectedFrame] = useState(null)
  const [activeVideoIndex, setActiveVideoIndex] = useState(0)
  const [videoError, setVideoError] = useState(false)
  const [copied, setCopied] = useState(false)

  useEffect(() => {
    window.scrollTo(0, 0)
    setSelectedFrame(null)
    setActiveVideoIndex(0)
    setVideoError(false)
    setCopied(false)
    if (project) {
      document.title = `${project.title} — ${SITE_CONFIG.brand.ownerName}`
    } else {
      document.title = `Project Not Found — ${SITE_CONFIG.brand.ownerName}`
    }
  }, [project])

  if (!project) {
    return (
      <main className="min-h-[80vh] flex flex-col items-center justify-center px-6 text-center pt-28 pb-20">
        <span className="text-xs uppercase tracking-[0.26em] text-[#D4AF77]">
          Archive Entry Missing
        </span>
        <h1 className="font-serif text-4xl sm:text-5xl text-white mt-3">
          Project Not Found
        </h1>
        <p className="mt-4 text-sm text-[#A3A3A3] max-w-md">
          The requested project could not be found in the current archive.
        </p>
        <Link
          to="/"
          className="mt-8 inline-flex items-center gap-2 rounded-full bg-[#D4AF77] px-6 py-3 text-xs font-semibold uppercase tracking-[0.18em] text-[#0A0A0A] hover:bg-[#E5D3B3] transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          Return Home
        </Link>
      </main>
    )
  }

  const videoList = project.videos?.length
    ? project.videos
    : project.videoUrl
    ? [{ label: project.title, src: project.videoUrl }]
    : []

  const currentVideo = videoList[activeVideoIndex] || null
  const heroImage = selectedFrame || project.coverImage

  return (
    <main className="pt-24 pb-24 bg-[#0A0A0A]">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 pt-6 pb-8 flex flex-wrap items-center justify-between gap-4">
        <button
          type="button"
          onClick={() => navigate('/', { state: { scrollTo: 'projects' } })}
          className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-[#A3A3A3] hover:text-[#D4AF77] transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Projects</span>
        </button>

        <button
          type="button"
          onClick={async () => {
            const shareUrl = window.location.href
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
          className="inline-flex items-center gap-2 rounded-full border border-[#D4AF77]/45 bg-[#D4AF77]/10 px-4 py-2 text-xs uppercase tracking-[0.16em] text-[#E5D3B3] hover:bg-[#D4AF77] hover:text-[#0A0A0A] transition-colors"
        >
          {copied ? (
            <>
              <Check className="w-3.5 h-3.5" />
              <span>Link Copied</span>
            </>
          ) : (
            <>
              <Share2 className="w-3.5 h-3.5" />
              <span>Share Project</span>
            </>
          )}
        </button>
      </div>

      <section className="max-w-7xl mx-auto px-5 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: luxuryEase }}
        >
          <span className="text-xs uppercase tracking-[0.26em] text-[#D4AF77]">
            {project.category} &bull; {project.year}
          </span>
          <h1 className="font-serif text-4xl sm:text-6xl text-white mt-3 leading-tight">
            {project.title}
          </h1>
          <p className="mt-4 max-w-2xl text-base sm:text-lg text-[#A3A3A3] font-light leading-relaxed">
            {project.shortDescription}
          </p>
        </motion.div>

        {heroImage && (
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.12, ease: luxuryEase }}
            className="mt-10 rounded-sm overflow-hidden border border-white/10"
          >
            <LazyImage
              src={heroImage}
              alt={project.title}
              aspectClass="aspect-[16/9]"
              className="object-contain bg-black"
              priority
            />
          </motion.div>
        )}

        {currentVideo && (
          <div className="mt-12">
            <div className="flex flex-wrap items-center justify-between gap-4 mb-5">
              <h2 className="text-xs uppercase tracking-[0.24em] text-[#D4AF77] flex items-center gap-2">
                <Film className="w-4 h-4" />
                <span>{currentVideo.label}</span>
              </h2>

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
                      className={`rounded-full px-4 py-1.5 text-xs uppercase tracking-[0.14em] border transition-colors ${
                        idx === activeVideoIndex
                          ? 'border-[#D4AF77] bg-[#D4AF77] text-[#0A0A0A] font-semibold'
                          : 'border-white/15 bg-[#141414] text-[#B3B3B3] hover:text-white'
                      }`}
                    >
                      {vid.label}
                    </button>
                  ))}
                </div>
              )}
            </div>

            <div className="relative aspect-video rounded-sm overflow-hidden border border-white/10 bg-black">
              {videoError ? (
                <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center bg-[#0D0D0D]">
                  <Film className="w-9 h-9 text-[#D4AF77] mb-3" />
                  <p className="font-serif text-2xl text-white">
                    Large Film File Hosted Externally
                  </p>
                  <p className="mt-2 text-xs text-[#9E9E9E] max-w-md">
                    This video exceeds standard Git/web bundle limits. Host it on Vimeo, YouTube, or cloud storage and update{' '}
                    <code className="text-[#E5D3B3]">videoUrl</code> in <code className="text-[#E5D3B3]">src/data/portfolioData.js</code>.
                  </p>
                </div>
              ) : (
                <video
                  key={currentVideo.src}
                  src={encodeURI(currentVideo.src)}
                  poster={project.coverImage ? encodeURI(project.coverImage) : undefined}
                  controls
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

        <div className="mt-10 grid grid-cols-2 sm:grid-cols-4 gap-6 py-8 border-y border-white/[0.08]">
          <div>
            <span className="text-[10px] uppercase tracking-[0.22em] text-[#737373] block">
              Client
            </span>
            <span className="mt-1.5 text-sm sm:text-base text-white block">
              {project.client}
            </span>
          </div>
          <div>
            <span className="text-[10px] uppercase tracking-[0.22em] text-[#737373] block">
              Location
            </span>
            <span className="mt-1.5 text-sm sm:text-base text-white inline-flex items-center gap-1.5">
              <MapPin className="w-4 h-4 text-[#D4AF77]" />
              {project.location}
            </span>
          </div>
          <div>
            <span className="text-[10px] uppercase tracking-[0.22em] text-[#737373] block">
              Year
            </span>
            <span className="mt-1.5 text-sm sm:text-base text-white inline-flex items-center gap-1.5">
              <Calendar className="w-4 h-4 text-[#D4AF77]" />
              {project.year}
            </span>
          </div>
          <div>
            <span className="text-[10px] uppercase tracking-[0.22em] text-[#737373] block">
              Production
            </span>
            <span className="mt-1.5 text-sm sm:text-base text-white inline-flex items-center gap-1.5">
              <Camera className="w-4 h-4 text-[#D4AF77]" />
              {project.gear}
            </span>
          </div>
        </div>

        <div className="mt-14 grid grid-cols-1 md:grid-cols-2 gap-10 lg:gap-16">
          <div>
            <h2 className="text-xs uppercase tracking-[0.24em] text-[#D4AF77] mb-4">
              Project Overview
            </h2>
            <p className="text-base text-[#CCCCCC] font-light leading-relaxed">
              {project.overview}
            </p>
          </div>
          <div>
            <h2 className="text-xs uppercase tracking-[0.24em] text-[#D4AF77] mb-4">
              Creative Approach
            </h2>
            <p className="text-base text-[#A3A3A3] font-light leading-relaxed">
              {project.approach}
            </p>
          </div>
        </div>

        {project.gallery?.length > 0 && (
          <div className="mt-16">
            <h2 className="text-xs uppercase tracking-[0.24em] text-[#D4AF77] mb-6">
              Project Gallery
            </h2>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
              {project.gallery.map((img, i) => (
                <button
                  key={i}
                  type="button"
                  onClick={() => {
                    setSelectedFrame(img)
                    window.scrollTo({ top: 140, behavior: 'smooth' })
                  }}
                  className="group overflow-hidden rounded-sm border border-white/10 hover:border-[#D4AF77]/60 transition-colors"
                >
                  <LazyImage
                    src={img}
                    alt={`${project.title} frame ${i + 1}`}
                    aspectClass="aspect-[4/5]"
                    className="group-hover:scale-105 transition-transform duration-700"
                  />
                </button>
              ))}
            </div>
          </div>
        )}

        <div className="mt-20 p-8 sm:p-12 rounded-sm border border-white/10 bg-[#111111] flex flex-col sm:flex-row sm:items-center justify-between gap-6">
          <div>
            <span className="text-[11px] uppercase tracking-[0.24em] text-[#D4AF77]">
              Collaborate
            </span>
            <h3 className="font-serif text-2xl sm:text-3xl text-white mt-1">
              Have a project with a similar vision?
            </h3>
          </div>
          <button
            type="button"
            onClick={() => navigate('/', { state: { scrollTo: 'contact' } })}
            className="inline-flex items-center gap-2 rounded-full bg-[#D4AF77] px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.18em] text-[#0A0A0A] hover:bg-[#E5D3B3] transition-colors shrink-0"
          >
            <span>Start a Conversation</span>
            <ArrowUpRight className="w-4 h-4" />
          </button>
        </div>
      </section>
    </main>
  )
}
