import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import { ArrowLeft, Aperture } from 'lucide-react'
import { SITE_CONFIG } from '../data/siteConfig'

export function NotFoundPage() {
  useEffect(() => {
    document.title = `404 — Frame Not Found | ${SITE_CONFIG.brand.ownerName}`
  }, [])

  return (
    <main className="min-h-[85vh] flex flex-col items-center justify-center px-6 text-center bg-[#0A0A0A] pt-28 pb-20">
      <span className="flex h-16 w-16 items-center justify-center rounded-full border border-[#D4AF77]/40 bg-[#121212] text-[#D4AF77] mb-8">
        <Aperture className="w-7 h-7" />
      </span>

      <span className="text-xs uppercase tracking-[0.3em] text-[#D4AF77]">
        Error 404 &bull; Out of Frame
      </span>

      <h1 className="font-serif text-5xl sm:text-7xl text-white mt-4">
        Lost in the Darkroom
      </h1>

      <p className="mt-5 max-w-md text-sm sm:text-base text-[#9E9E9E] font-light leading-relaxed">
        The frame you are looking for has been moved, archived, or never exposed. Let&apos;s return to the main gallery.
      </p>

      <Link
        to="/"
        className="mt-9 inline-flex items-center gap-2.5 rounded-full bg-[#D4AF77] px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.18em] text-[#0A0A0A] hover:bg-[#E5D3B3] transition-colors"
      >
        <ArrowLeft className="w-4 h-4" />
        <span>Return to Portfolio</span>
      </Link>
    </main>
  )
}
