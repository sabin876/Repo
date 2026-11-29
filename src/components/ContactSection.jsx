import { motion } from 'framer-motion'
import {
  Mail,
  Phone,
  MessageCircle,
  Instagram,
  Youtube,
  Facebook,
  Music2,
  MapPin,
  ArrowUpRight,
} from 'lucide-react'
import { SITE_CONFIG } from '../data/siteConfig'
import { SectionHeading } from './ui/SectionHeading'
import { luxuryEase } from './ui/MotionPrimitives'

const SOCIAL_ICON_MAP = {
  Instagram: Instagram,
  YouTube: Youtube,
  Facebook: Facebook,
  TikTok: Music2,
}

export function ContactSection() {
  const { contact, brand } = SITE_CONFIG

  const whatsappUrl = `https://wa.me/${contact.whatsappNumber}?text=${encodeURIComponent(
    contact.whatsappDefaultMessage
  )}`

  return (
    <section
      id="contact"
      className="relative py-20 sm:py-28 bg-[#0D0D0D] border-t border-white/[0.05]"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8">
          <SectionHeading
            eyebrow={contact.eyebrow}
            title={contact.heading}
            highlight={contact.highlight}
            description={contact.description}
          />

          <div className="inline-flex items-center gap-2.5 text-xs uppercase tracking-[0.18em] text-[#8E8E8E]">
            <MapPin className="w-4 h-4 text-[#D4AF77]" />
            <span>{brand.location}</span>
          </div>
        </div>

        {/* Direct Contact Cards */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.65, delay: 0.1, ease: luxuryEase }}
          className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6"
        >
          {/* WhatsApp */}
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex flex-col justify-between rounded-sm border border-[#D4AF77]/45 bg-[#D4AF77]/10 p-6 sm:p-7 transition-all duration-300 hover:bg-[#D4AF77] hover:text-[#0A0A0A]"
          >
            <div className="flex items-center justify-between">
              <span className="flex h-11 w-11 items-center justify-center rounded-full bg-[#D4AF77]/20 text-[#D4AF77] group-hover:bg-[#0A0A0A]/15 group-hover:text-[#0A0A0A] transition-colors">
                <MessageCircle className="w-5 h-5" />
              </span>
              <ArrowUpRight className="w-4 h-4 text-[#D4AF77] group-hover:text-[#0A0A0A] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </div>

            <div className="mt-8">
              <span className="block text-[10px] uppercase tracking-[0.22em] text-[#D4AF77] group-hover:text-[#0A0A0A]/75">
                WhatsApp
              </span>
              <span className="mt-1 block font-serif text-2xl text-white group-hover:text-[#0A0A0A]">
                Message Directly
              </span>
              <span className="mt-1.5 block text-sm font-mono text-[#E5D3B3] group-hover:text-[#0A0A0A]/90">
                {contact.whatsappDisplay}
              </span>
            </div>
          </a>

          {/* Phone */}
          <a
            href={`tel:${contact.phone}`}
            className="group flex flex-col justify-between rounded-sm border border-white/10 bg-[#141414] p-6 sm:p-7 hover:border-[#D4AF77]/55 transition-colors"
          >
            <div className="flex items-center justify-between">
              <span className="flex h-11 w-11 items-center justify-center rounded-full border border-white/10 bg-[#0A0A0A] text-[#D4AF77]">
                <Phone className="w-5 h-5" />
              </span>
              <ArrowUpRight className="w-4 h-4 text-[#737373] group-hover:text-[#D4AF77] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </div>

            <div className="mt-8">
              <span className="block text-[10px] uppercase tracking-[0.22em] text-[#737373]">
                Phone Call
              </span>
              <span className="mt-1 block font-serif text-2xl text-white group-hover:text-[#E5D3B3] transition-colors">
                Call Studio
              </span>
              <span className="mt-1.5 block text-sm font-mono text-[#A3A3A3]">
                {contact.phone}
              </span>
            </div>
          </a>

          {/* Email */}
          <a
            href={`mailto:${contact.email}`}
            className="group flex flex-col justify-between rounded-sm border border-white/10 bg-[#141414] p-6 sm:p-7 hover:border-[#D4AF77]/55 transition-colors"
          >
            <div className="flex items-center justify-between">
              <span className="flex h-11 w-11 items-center justify-center rounded-full border border-white/10 bg-[#0A0A0A] text-[#D4AF77]">
                <Mail className="w-5 h-5" />
              </span>
              <ArrowUpRight className="w-4 h-4 text-[#737373] group-hover:text-[#D4AF77] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </div>

            <div className="mt-8">
              <span className="block text-[10px] uppercase tracking-[0.22em] text-[#737373]">
                Direct Email
              </span>
              <span className="mt-1 block font-serif text-2xl text-white group-hover:text-[#E5D3B3] transition-colors">
                Send an Email
              </span>
              <span className="mt-1.5 block text-sm text-[#A3A3A3] break-all">
                {contact.email}
              </span>
            </div>
          </a>
        </motion.div>

        {/* Social Media Links */}
        <div className="mt-10 pt-8 border-t border-white/[0.08] flex flex-wrap items-center justify-between gap-4">
          <span className="text-[11px] uppercase tracking-[0.22em] text-[#737373]">
            Connect on Social
          </span>
          <div className="flex flex-wrap gap-2.5">
            {contact.socials.map((social) => {
              const Icon = SOCIAL_ICON_MAP[social.name] || Instagram
              return (
                <a
                  key={social.name}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-[#141414] px-4 py-2 text-xs text-[#C7C7C7] hover:border-[#D4AF77] hover:text-[#E5D3B3] transition-colors"
                >
                  <Icon className="w-3.5 h-3.5 text-[#D4AF77]" />
                  <span>{social.name}</span>
                </a>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
