import { Camera } from 'lucide-react';

interface MediaSlot {
  src: string;
  alt: string;
  label: string;
  aspect?: string;
}

interface MediaFrameProps {
  media: MediaSlot;
  aspectClass?: string;
  className?: string;
  dark?: boolean;
  caption?: string;
}

/**
 * Aspect-ratio-locked editorial media frame.
 * - Renders the real `<img>` automatically once `src` is set in `src/data/siteMedia.js`.
 * - While `src` is empty, renders a sleek zine-style placeholder with crop marks & slot label.
 */
export default function MediaFrame({
  media,
  aspectClass,
  className = '',
  dark = false,
  caption,
}: MediaFrameProps) {
  const ratio = aspectClass || media.aspect || 'aspect-[16/10]';

  if (media.src) {
    return (
      <figure className={`relative overflow-hidden ${ratio} ${className}`}>
        <img
          src={media.src}
          alt={media.alt}
          loading="lazy"
          className="w-full h-full object-cover"
        />
        {caption && (
          <figcaption className="absolute bottom-3 left-3 px-2.5 py-1 bg-[#121212]/90 text-[#FAF9F6] text-[11px] font-mono-spec border border-white/20">
            {caption}
          </figcaption>
        )}
      </figure>
    );
  }

  return (
    <div
      className={`relative overflow-hidden select-none flex flex-col items-center justify-center text-center p-5 ${ratio} ${
        dark
          ? 'bg-[#1B1B1B] text-[#FAF9F6] border border-white/20'
          : 'bg-[#F2EFE9] text-[#121212] border border-[#121212]'
      } ${className}`}
    >
      {/* Subtle diagonal hatch & corner editorial crop marks */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-3 border border-dashed opacity-35"
        style={{ borderColor: dark ? '#D4FF33' : '#121212' }}
      />
      <span
        aria-hidden="true"
        className={`absolute top-2 left-2 w-3 h-3 border-t-2 border-l-2 ${
          dark ? 'border-[#D4FF33]' : 'border-[#121212]'
        }`}
      />
      <span
        aria-hidden="true"
        className={`absolute top-2 right-2 w-3 h-3 border-t-2 border-r-2 ${
          dark ? 'border-[#D4FF33]' : 'border-[#121212]'
        }`}
      />
      <span
        aria-hidden="true"
        className={`absolute bottom-2 left-2 w-3 h-3 border-b-2 border-l-2 ${
          dark ? 'border-[#D4FF33]' : 'border-[#121212]'
        }`}
      />
      <span
        aria-hidden="true"
        className={`absolute bottom-2 right-2 w-3 h-3 border-b-2 border-r-2 ${
          dark ? 'border-[#D4FF33]' : 'border-[#121212]'
        }`}
      />

      <div
        className={`w-10 h-10 rounded-full flex items-center justify-center mb-3 border ${
          dark
            ? 'bg-[#D4FF33] text-[#121212] border-[#D4FF33]'
            : 'bg-white text-[#121212] border-[#121212] ink-shadow-sm'
        }`}
      >
        <Camera className="w-4 h-4" />
      </div>

      <span
        className={`font-mono-spec text-[11px] sm:text-xs font-medium leading-snug max-w-[240px] px-2.5 py-1 rounded-sm ${
          dark ? 'bg-white/10 text-[#D4FF33]' : 'bg-white/90 text-[#121212] border border-[#121212]/20'
        }`}
      >
        [{media.label}]
      </span>

      <span
        className={`font-mono-spec text-[10px] mt-2 opacity-60 ${
          dark ? 'text-neutral-300' : 'text-neutral-600'
        }`}
      >
        Swap in src/data/siteMedia.js
      </span>

      {caption && (
        <span
          className={`absolute bottom-3 left-3 px-2 py-0.5 text-[10px] font-mono-spec uppercase tracking-wider ${
            dark ? 'bg-[#D4FF33] text-[#121212]' : 'bg-[#121212] text-[#FAF9F6]'
          }`}
        >
          {caption}
        </span>
      )}
    </div>
  );
}
