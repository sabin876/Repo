import { useState } from 'react'

export function LazyImage({
  src,
  alt,
  className = '',
  wrapperClassName = '',
  aspectClass = '',
  priority = false,
}) {
  const [loaded, setLoaded] = useState(false)
  const [errored, setErrored] = useState(false)
  const safeSrc = src ? encodeURI(src) : ''

  return (
    <div
      className={`relative overflow-hidden bg-[#141414] ${aspectClass} ${wrapperClassName}`}
    >
      {!loaded && !errored && (
        <div
          className="absolute inset-0 animate-pulse bg-gradient-to-br from-[#161616] via-[#1C1C1C] to-[#121212]"
          aria-hidden="true"
        />
      )}

      {errored || !safeSrc ? (
        <div className="absolute inset-0 flex flex-col items-center justify-center bg-[#141414] text-[#737373] p-4 text-center">
          <span className="text-xs uppercase tracking-[0.2em]">Visual Frame</span>
          <span className="text-[11px] mt-1 text-[#525252]">{alt}</span>
        </div>
      ) : (
        <img
          src={safeSrc}
          alt={alt}
          loading={priority ? 'eager' : 'lazy'}
          decoding="async"
          onLoad={() => setLoaded(true)}
          onError={() => setErrored(true)}
          className={`w-full h-full object-cover transition-all duration-700 ${
            loaded ? 'opacity-100 scale-100' : 'opacity-0 scale-[1.02]'
          } ${className}`}
        />
      )}
    </div>
  )
}
