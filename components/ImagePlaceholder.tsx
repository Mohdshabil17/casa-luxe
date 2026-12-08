// Renders a clearly marked architectural image placeholder ready for real photography.

interface ImagePlaceholderProps {
  label: string;
  alt: string;
  filename: string;
  dimensions: string;
  className?: string;
}

export function ImagePlaceholder({
  label,
  alt,
  filename,
  dimensions,
  className = "",
}: ImagePlaceholderProps) {
  return (
    <div
      role="img"
      aria-label={alt}
      className={`relative overflow-hidden bg-[#161616] border border-[#C9A96E]/25 flex flex-col items-center justify-center text-center px-6 py-10 ${className}`}
    >
      {/* Subtle architectural corner hairlines */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute top-3 left-3 h-4 w-4 border-t border-l border-[#C9A96E]/60"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute top-3 right-3 h-4 w-4 border-t border-r border-[#C9A96E]/60"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute bottom-3 left-3 h-4 w-4 border-b border-l border-[#C9A96E]/60"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute bottom-3 right-3 h-4 w-4 border-b border-r border-[#C9A96E]/60"
      />

      <p className="text-[11px] uppercase tracking-[0.24em] text-[#C9A96E] mb-2">
        Image Placeholder
      </p>
      <p className="font-serif text-xl sm:text-2xl text-[#F4EFE6] font-normal max-w-md">
        {label}
      </p>
      <div className="mt-4 h-px w-10 bg-[#C9A96E]/40" aria-hidden="true" />
      <p className="mt-4 text-xs text-[#F4EFE6]/60 tracking-wide">
        Add photo at <code className="text-[#C9A96E]">{filename}</code>
      </p>
      <p className="mt-1 text-[11px] text-[#F4EFE6]/45 tracking-wider">
        Recommended: {dimensions} px
      </p>
    </div>
  );
}
