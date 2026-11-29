import { useState } from 'react'
import { motion } from 'framer-motion'
import {
  Mail,
  Phone,
  MessageCircle,
  Send,
  CheckCircle2,
  Instagram,
  Youtube,
  Facebook,
  Music2,
  MapPin,
} from 'lucide-react'
import { SITE_CONFIG } from '../data/siteConfig'
import { INQUIRY_PROJECT_TYPES } from '../data/portfolioData'
import { SectionHeading } from './ui/SectionHeading'
import { luxuryEase } from './ui/MotionPrimitives'

const SOCIAL_ICON_MAP = {
  Instagram: Instagram,
  YouTube: Youtube,
  Facebook: Facebook,
  TikTok: Music2,
}

const INITIAL_FORM = {
  fullName: '',
  email: '',
  phone: '',
  service: '',
  eventDate: '',
  details: '',
}

export function ContactSection() {
  const { contact, brand } = SITE_CONFIG
  const [formData, setFormData] = useState(INITIAL_FORM)
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState('idle')

  const whatsappUrl = `https://wa.me/${contact.whatsappNumber}?text=${encodeURIComponent(
    contact.whatsappDefaultMessage
  )}`

  const validate = () => {
    const nextErrors = {}
    if (!formData.fullName.trim()) nextErrors.fullName = 'Please enter your full name.'
    if (!formData.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      nextErrors.email = 'Please enter a valid email address.'
    }
    if (!formData.service) nextErrors.service = 'Please select a project type.'
    if (!formData.details.trim() || formData.details.trim().length < 10) {
      nextErrors.details = 'Please share a few details about your project.'
    }
    return nextErrors
  }

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }))
    }
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    const validationErrors = validate()
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors)
      return
    }
    setStatus('submitting')
    await new Promise((resolve) => setTimeout(resolve, 600))
    setStatus('success')
    setFormData(INITIAL_FORM)
  }

  const sendViaMailto = () => {
    const subject = encodeURIComponent(
      `[Project Inquiry] ${formData.service || 'Photography / Video'} — ${
        formData.fullName || 'Client'
      }`
    )
    const body = encodeURIComponent(
      `Name: ${formData.fullName}\nEmail: ${formData.email}\nPhone: ${formData.phone}\nProject Type: ${formData.service}\nDate: ${formData.eventDate}\n\nDetails:\n${formData.details}`
    )
    window.location.href = `mailto:${contact.email}?subject=${subject}&body=${body}`
  }

  return (
    <section
      id="contact"
      className="relative py-20 sm:py-28 bg-[#0D0D0D] border-t border-white/[0.05]"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
          {/* Left Column */}
          <div className="lg:col-span-5 flex flex-col justify-between">
            <div>
              <SectionHeading
                eyebrow={contact.eyebrow}
                title={contact.heading}
                highlight={contact.highlight}
                description={contact.description}
              />

              <motion.div
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.65, delay: 0.1, ease: luxuryEase }}
                className="mt-8 space-y-4"
              >
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center justify-between rounded-sm border border-[#D4AF77]/40 bg-[#D4AF77]/10 p-4 sm:p-5 transition-all duration-300 hover:bg-[#D4AF77] hover:text-[#0A0A0A]"
                >
                  <div className="flex items-center gap-3.5">
                    <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#D4AF77]/20 text-[#D4AF77] group-hover:bg-[#0A0A0A]/15 group-hover:text-[#0A0A0A]">
                      <MessageCircle className="w-5 h-5" />
                    </span>
                    <div>
                      <span className="block text-[10px] uppercase tracking-[0.2em] text-[#D4AF77] group-hover:text-[#0A0A0A]/80">
                        WhatsApp
                      </span>
                      <span className="font-serif text-lg text-white group-hover:text-[#0A0A0A]">
                        Message Directly
                      </span>
                    </div>
                  </div>
                  <span className="text-xs font-mono opacity-75">
                    {contact.whatsappDisplay}
                  </span>
                </a>

                <a
                  href={`tel:${contact.phone}`}
                  className="group flex items-center gap-3.5 rounded-sm border border-white/10 bg-[#141414] p-4 sm:p-5 hover:border-[#D4AF77]/50 transition-colors"
                >
                  <span className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-[#0A0A0A] text-[#D4AF77]">
                    <Phone className="w-4 h-4" />
                  </span>
                  <div>
                    <span className="block text-[10px] uppercase tracking-[0.2em] text-[#737373]">
                      Phone
                    </span>
                    <span className="text-sm text-white group-hover:text-[#E5D3B3] transition-colors font-mono">
                      {contact.phone}
                    </span>
                  </div>
                </a>

                <a
                  href={`mailto:${contact.email}`}
                  className="group flex items-center gap-3.5 rounded-sm border border-white/10 bg-[#141414] p-4 sm:p-5 hover:border-[#D4AF77]/50 transition-colors"
                >
                  <span className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-[#0A0A0A] text-[#D4AF77]">
                    <Mail className="w-4 h-4" />
                  </span>
                  <div>
                    <span className="block text-[10px] uppercase tracking-[0.2em] text-[#737373]">
                      Email
                    </span>
                    <span className="text-sm text-white group-hover:text-[#E5D3B3] transition-colors">
                      {contact.email}
                    </span>
                  </div>
                </a>

                <div className="flex items-center gap-2.5 text-xs text-[#8E8E8E] pt-1">
                  <MapPin className="w-4 h-4 text-[#D4AF77]" />
                  <span>{brand.location}</span>
                </div>
              </motion.div>
            </div>

            <div className="mt-8 pt-6 border-t border-white/[0.08] flex flex-wrap gap-2.5">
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

          {/* Right Column: Contact Form */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.7, ease: luxuryEase }}
            className="lg:col-span-7"
          >
            <div className="rounded-sm border border-white/[0.08] bg-[#111111] p-6 sm:p-9">
              {status === 'success' ? (
                <div className="py-14 text-center space-y-4">
                  <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full border border-[#D4AF77]/50 bg-[#D4AF77]/15 text-[#D4AF77]">
                    <CheckCircle2 className="w-7 h-7" />
                  </div>
                  <h3 className="font-serif text-3xl text-white">Inquiry Received</h3>
                  <p className="max-w-md mx-auto text-sm text-[#A3A3A3] leading-relaxed">
                    Thanks for reaching out. I&apos;ll review your note and get back to you soon.
                  </p>
                  <button
                    type="button"
                    onClick={() => setStatus('idle')}
                    className="mt-2 rounded-full border border-[#D4AF77]/50 px-6 py-2.5 text-xs uppercase tracking-[0.18em] text-[#E5D3B3] hover:bg-[#D4AF77] hover:text-[#0A0A0A] transition-colors"
                  >
                    Send Another Message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label
                        htmlFor="fullName"
                        className="block text-[11px] uppercase tracking-[0.18em] text-[#A3A3A3] mb-2"
                      >
                        Full Name *
                      </label>
                      <input
                        id="fullName"
                        name="fullName"
                        type="text"
                        value={formData.fullName}
                        onChange={handleChange}
                        placeholder="Your name"
                        className="w-full rounded-sm border border-white/10 bg-[#0A0A0A] px-4 py-3 text-sm text-white placeholder-[#525252] focus:border-[#D4AF77] focus:outline-none"
                      />
                      {errors.fullName && (
                        <p className="mt-1 text-xs text-amber-400">{errors.fullName}</p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="email"
                        className="block text-[11px] uppercase tracking-[0.18em] text-[#A3A3A3] mb-2"
                      >
                        Email Address *
                      </label>
                      <input
                        id="email"
                        name="email"
                        type="email"
                        value={formData.email}
                        onChange={handleChange}
                        placeholder="you@example.com"
                        className="w-full rounded-sm border border-white/10 bg-[#0A0A0A] px-4 py-3 text-sm text-white placeholder-[#525252] focus:border-[#D4AF77] focus:outline-none"
                      />
                      {errors.email && (
                        <p className="mt-1 text-xs text-amber-400">{errors.email}</p>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label
                        htmlFor="phone"
                        className="block text-[11px] uppercase tracking-[0.18em] text-[#A3A3A3] mb-2"
                      >
                        Phone / WhatsApp
                      </label>
                      <input
                        id="phone"
                        name="phone"
                        type="tel"
                        value={formData.phone}
                        onChange={handleChange}
                        placeholder="+1 (555) 000-0000"
                        className="w-full rounded-sm border border-white/10 bg-[#0A0A0A] px-4 py-3 text-sm text-white placeholder-[#525252] focus:border-[#D4AF77] focus:outline-none"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="eventDate"
                        className="block text-[11px] uppercase tracking-[0.18em] text-[#A3A3A3] mb-2"
                      >
                        Project / Event Date
                      </label>
                      <input
                        id="eventDate"
                        name="eventDate"
                        type="date"
                        value={formData.eventDate}
                        onChange={handleChange}
                        className="w-full rounded-sm border border-white/10 bg-[#0A0A0A] px-4 py-3 text-sm text-white [color-scheme:dark] focus:border-[#D4AF77] focus:outline-none"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="service"
                      className="block text-[11px] uppercase tracking-[0.18em] text-[#A3A3A3] mb-2"
                    >
                      Project Type *
                    </label>
                    <select
                      id="service"
                      name="service"
                      value={formData.service}
                      onChange={handleChange}
                      className="w-full rounded-sm border border-white/10 bg-[#0A0A0A] px-4 py-3 text-sm text-white focus:border-[#D4AF77] focus:outline-none"
                    >
                      <option value="">Select project type...</option>
                      {INQUIRY_PROJECT_TYPES.map((type) => (
                        <option key={type} value={type}>
                          {type}
                        </option>
                      ))}
                    </select>
                    {errors.service && (
                      <p className="mt-1 text-xs text-amber-400">{errors.service}</p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="details"
                      className="block text-[11px] uppercase tracking-[0.18em] text-[#A3A3A3] mb-2"
                    >
                      Project Details *
                    </label>
                    <textarea
                      id="details"
                      name="details"
                      rows={4}
                      value={formData.details}
                      onChange={handleChange}
                      placeholder="Tell me briefly about what you'd like to shoot or film..."
                      className="w-full rounded-sm border border-white/10 bg-[#0A0A0A] px-4 py-3 text-sm text-white placeholder-[#525252] focus:border-[#D4AF77] focus:outline-none resize-y"
                    />
                    {errors.details && (
                      <p className="mt-1 text-xs text-amber-400">{errors.details}</p>
                    )}
                  </div>

                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-2">
                    <button
                      type="submit"
                      disabled={status === 'submitting'}
                      className="inline-flex items-center justify-center gap-2.5 rounded-full bg-[#D4AF77] px-8 py-3.5 text-xs font-semibold uppercase tracking-[0.18em] text-[#0A0A0A] hover:bg-[#E5D3B3] transition-colors disabled:opacity-60"
                    >
                      <span>{status === 'submitting' ? 'Sending...' : 'Send Message'}</span>
                      <Send className="w-3.5 h-3.5" />
                    </button>

                    <button
                      type="button"
                      onClick={sendViaMailto}
                      className="text-xs text-[#8E8E8E] hover:text-[#E5D3B3] underline underline-offset-4 transition-colors"
                    >
                      Open in Email App
                    </button>
                  </div>
                </form>
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
