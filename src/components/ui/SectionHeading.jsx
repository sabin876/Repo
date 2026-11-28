import { motion } from 'framer-motion'

export function SectionHeading({
  eyebrow,
  title,
  highlight,
  description,
  align = 'left',
  className = '',
}) {
  const alignClasses =
    align === 'center' ? 'text-center mx-auto items-center' : 'text-left items-start'

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      className={`flex flex-col max-w-2xl ${alignClasses} ${className}`}
    >
      {eyebrow && (
        <span className="inline-flex items-center gap-3 text-[11px] font-medium uppercase tracking-[0.28em] text-[#D4AF77] mb-4">
          <span className="w-6 h-px bg-[#D4AF77]/60" aria-hidden="true" />
          {eyebrow}
          {align === 'center' && (
            <span className="w-6 h-px bg-[#D4AF77]/60" aria-hidden="true" />
          )}
        </span>
      )}

      <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-medium tracking-tight text-white leading-[1.12]">
        {title}{' '}
        {highlight && (
          <span className="italic font-normal text-[#E5D3B3]">{highlight}</span>
        )}
      </h2>

      {description && (
        <p className="mt-4 text-sm sm:text-base text-[#A3A3A3] leading-relaxed font-light">
          {description}
        </p>
      )}
    </motion.div>
  )
}
