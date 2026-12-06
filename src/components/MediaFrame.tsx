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
  zoomOnHover?: boolean;
}

/**
 * Studio-grade, aspect-ratio-locked editorial media frame.
 * - Automatically displays the real image once `src` is provided in `src/data/siteMedia.js`.
 * - While `src` is empty, renders a refined studio placeholder with ambient gradient depth,
 *   hairline crop frame, and clear `[Photo Slot: ...]` label.
 */
export default function MediaFrame({
  media,
  aspectClass,
  className = '',
  dark = false,
  caption,
  zoomOnHover = true,
}: MediaFrameProps) {
  const ratio = aspectClass || media.aspect || 'aspect-[16/10]';

  if (media.src) {
    return (
      <figure className={`relative overflow-hidden ${ratio} ${className}`}>
        <img
          src={media.src}
          alt={media.alt}
          loading="lazy"
          className={`w-full h-full object-cover transition-transform duration-700 ease-out ${
            zoomOnHover ? 'group-hover:scale-105' : ''
          }`}
        />
        {caption && (
          <figcaption className="absolute bottom-3 left-3 px-3 py-1 rounded-full bg-[#121212]/80 backdrop-blur-md text-[#FAF9F6] text-[11px] font-mono-spec border border-white/15">
            {caption}
          </figcaption>
        )}
      </figure>
    );
  }

  return (
    <div
      className={`relative overflow-hidden select-none flex flex-col items-center justify-center text-center p-6 transition-transform duration-700 ${ratio} ${
        dark
          ? 'bg-gradient-to-br from-[#1C1C1F] via-[#151518] to-[#0E0E10] text-[#FAF9F6]'
          : 'bg-gradient-to-br from-[#F4F1EA] via-[#EFECE3] to-[#E8E3D8] text-[#121212]'
      } ${className}`}
    >
      {/* Subtle studio ambient radial glow inside placeholder */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute -top-14 -right-14 w-44 h-44 rounded-full blur-3xl transition-opacity duration-500 ${
          dark ? 'bg-[#CCFF00]/15 group-hover:bg-[#CCFF00]/25' : 'bg-[#CCFF00]/35 group-hover:bg-[#CCFF00]/50'
        }`}
      />
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute -bottom-16 -left-14 w-44 h-44 rounded-full blur-3xl ${
          dark ? 'bg-[#FF5E3A]/15' : 'bg-[#FF5E3A]/20'
        }`}
      />

      {/* Subtle hairline dashed frame */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-3.5 rounded-xl border border-dashed ${
          dark ? 'border-white/15' : 'border-black/15'
        }`}
      />

      <div
        className={`relative z-10 w-11 h-11 rounded-2xl flex items-center justify-center mb-3 backdrop-blur-md transition-transform duration-500 ${
          zoomOnHover ? 'group-hover:scale-110 group-hover:-rotate-3' : ''
        } ${
          dark
            ? 'bg-white/10 text-[#CCFF00] border border-white/15'
            : 'bg-white/85 text-[#121212] border border-black/10 shadow-sm'
        }`}
      >
        <Camera className="w-4 h-4" />
      </div>

      <span
        className={`relative z-10 font-mono-spec text-[11px] font-medium leading-snug max-w-[230px] px-3 py-1.5 rounded-lg backdrop-blur-sm ${
          dark
            ? 'bg-white/[0.07] text-[#CCFF00] border border-white/10'
            : 'bg-white/80 text-[#121212] border border-black/10 shadow-xs'
        }`}
      >
        [{media.label}]
      </span>

      <span
        className={`relative z-10 font-mono-spec text-[10px] mt-2 ${
          dark ? 'text-neutral-400' : 'text-neutral-500'
        }`}
      >
        src/data/siteMedia.js
      </span>

      {caption && (
        <span
          className={`absolute bottom-3 left-3 z-10 px-2.5 py-1 rounded-full text-[10px] font-mono-spec uppercase tracking-wider backdrop-blur-md ${
            dark
              ? 'bg-[#CCFF00] text-[#121212] font-semibold'
              : 'bg-[#121212]/90 text-[#FAF9F6]'
          }`}
        >
          {caption}
        </span>
      )}
    </div>
  );
}
