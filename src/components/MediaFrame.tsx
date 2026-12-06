interface MediaSlot {
  src: string;
  alt: string;
  label: string;
  aspect?: string;
  initials?: string;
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
 * Purple-brand MediaFrame.
 * - Renders authentic local photos with smooth hover zoom when `media.src` is provided.
 * - For leadership portraits without a local photo yet (never using fake AI portraits),
 *   renders a sophisticated deep-purple studio monogram portrait frame.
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
          <figcaption className="absolute bottom-3 left-3 px-3 py-1 rounded-full bg-[#211536]/80 backdrop-blur-md text-white text-[11px] font-medium border border-white/15">
            {caption}
          </figcaption>
        )}
      </figure>
    );
  }

  return (
    <div
      className={`relative overflow-hidden select-none flex flex-col items-center justify-center text-center p-6 ${ratio} ${
        dark
          ? 'bg-gradient-to-br from-[#2B1B47] via-[#211536] to-[#170E27] text-white'
          : 'bg-gradient-to-br from-[#F3ECFF] via-[#E9DCFF]/80 to-[#DFCEFF] text-[#211536]'
      } ${className}`}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-12 -right-12 w-40 h-40 rounded-full bg-[#8B5CF6]/25 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-12 -left-12 w-40 h-40 rounded-full bg-[#FFCB70]/25 blur-3xl"
      />

      {media.initials ? (
        <div className="relative z-10 flex flex-col items-center">
          <div className="w-20 h-20 rounded-full bg-gradient-to-br from-[#7541C8] to-[#211536] text-white font-display font-extrabold text-2xl tracking-tight flex items-center justify-center shadow-lg shadow-[#7541C8]/25 ring-4 ring-white/70 transition-transform duration-500 group-hover:scale-105">
            {media.initials}
          </div>
          <span className="mt-4 text-xs font-semibold text-[#211536]/75 bg-white/75 backdrop-blur-sm px-3 py-1 rounded-full border border-[#7541C8]/15">
            {media.label}
          </span>
        </div>
      ) : (
        <span className="relative z-10 text-xs font-semibold text-[#7541C8] bg-white/80 px-3 py-1.5 rounded-full border border-[#7541C8]/20">
          {media.label}
        </span>
      )}
    </div>
  );
}
