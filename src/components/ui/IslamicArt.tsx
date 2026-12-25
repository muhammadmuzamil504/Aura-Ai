import React from 'react';
import type { Course } from '@/src/types';

interface IslamicVisualProps {
  motif: Course['motif'];
  arabicTitle?: string;
  className?: string;
}

/**
 * Refined Islamic geometric art panel used for course slots beyond the generated photo batch.
 * Crisp hairline SVG geometry + classical Naskh Arabic title over calm emerald/mint gradients.
 */
export function IslamicCourseVisual({ motif, arabicTitle, className = '' }: IslamicVisualProps) {
  const palette: Record<Course['motif'], string> = {
    star: 'from-[#054434] via-[#065F46] to-[#0D6E64]',
    arch: 'from-[#073B30] via-[#0B5542] to-[#116B5D]',
    dome: 'from-[#042F25] via-[#07513D] to-[#0E6459]',
    lattice: 'from-[#09473A] via-[#0B6350] to-[#0F766E]',
    crescent: 'from-[#063E31] via-[#095946] to-[#127262]',
    lantern: 'from-[#083F34] via-[#0B5747] to-[#14746A]',
    rosette: 'from-[#05382B] via-[#065F46] to-[#0F766E]',
    octagram: 'from-[#043228] via-[#074F3E] to-[#11685B]',
  };

  return (
    <div
      className={`relative overflow-hidden bg-gradient-to-br ${palette[motif]} flex items-center justify-center ${className}`}
      aria-hidden="true"
    >
      {/* Subtle geometric pattern SVG */}
      <svg
        viewBox="0 0 240 160"
        className="w-full h-full opacity-25 text-[#DFC07A]"
        fill="none"
        stroke="currentColor"
        strokeWidth="0.9"
      >
        {motif === 'arch' && (
          <>
            <path d="M70 160 V90 Q70 35 120 18 Q170 35 170 90 V160" />
            <path d="M84 160 V94 Q84 48 120 34 Q156 48 156 94 V160" />
            <circle cx="120" cy="88" r="24" />
            <path d="M120 56 L128 80 L152 88 L128 96 L120 120 L112 96 L88 88 L112 80 Z" />
          </>
        )}
        {motif === 'dome' && (
          <>
            <path d="M30 140 Q120 10 210 140" />
            <circle cx="120" cy="88" r="46" />
            <rect x="88" y="56" width="64" height="64" />
            <rect x="88" y="56" width="64" height="64" transform="rotate(45 120 88)" />
          </>
        )}
        {motif === 'lattice' && (
          <>
            {[0, 60, 120, 180].map((x) =>
              [0, 54, 108].map((y) => (
                <g key={`${x}-${y}`} transform={`translate(${x + 30}, ${y + 26})`}>
                  <path d="M0 -24 L7 -7 L24 0 L7 7 L0 24 L-7 7 L-24 0 L-7 -7 Z" />
                  <circle r="6" />
                </g>
              ))
            )}
          </>
        )}
        {motif === 'octagram' && (
          <>
            <circle cx="120" cy="80" r="62" />
            <circle cx="120" cy="80" r="48" />
            <rect x="80" y="40" width="80" height="80" />
            <rect x="80" y="40" width="80" height="80" transform="rotate(45 120 80)" />
            <rect x="94" y="54" width="52" height="52" transform="rotate(22.5 120 80)" />
          </>
        )}
        {motif === 'lantern' && (
          <>
            <line x1="120" y1="0" x2="120" y2="30" />
            <path d="M104 34 H136 L146 68 L120 128 L94 68 Z" />
            <path d="M108 42 H132 L138 68 L120 112 L102 68 Z" />
            <circle cx="120" cy="70" r="38" strokeDasharray="3 4" />
          </>
        )}
        {motif === 'crescent' && (
          <>
            <circle cx="120" cy="80" r="56" strokeDasharray="2 5" />
            <path d="M132 36 A46 46 0 1 0 132 124 A36 36 0 1 1 132 36 Z" fill="currentColor" fillOpacity="0.16" />
            <path d="M150 62 L153 71 L162 74 L153 77 L150 86 L147 77 L138 74 L147 71 Z" fill="currentColor" fillOpacity="0.45" />
          </>
        )}
        {(motif === 'star' || motif === 'rosette') && (
          <>
            <circle cx="120" cy="80" r="58" />
            <circle cx="120" cy="80" r="40" />
            <path d="M120 14 L135 65 L186 80 L135 95 L120 146 L105 95 L54 80 L105 65 Z" />
            <path d="M120 14 L135 65 L186 80 L135 95 L120 146 L105 95 L54 80 L105 65 Z" transform="rotate(45 120 80)" />
          </>
        )}
      </svg>

      {arabicTitle && (
        <div className="absolute inset-0 flex flex-col items-center justify-center px-6 text-center">
          <span
            className="font-arabic text-3xl sm:text-[34px] text-[#FBF9F4] drop-shadow-sm leading-relaxed"
            dir="rtl"
          >
            {arabicTitle}
          </span>
        </div>
      )}
    </div>
  );
}

/**
 * Small crisp 8-point Islamic star mark used purely as the brand emblem or divider accent.
 */
export function RubElHizbMark({ className = 'w-5 h-5' }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" className={className} fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
      <rect x="7" y="7" width="18" height="18" />
      <rect x="7" y="7" width="18" height="18" transform="rotate(45 16 16)" />
      <circle cx="16" cy="16" r="2.2" fill="currentColor" stroke="none" />
    </svg>
  );
}

/**
 * Resilient image component with graceful Islamic gradient fallback (Zero-Broken-Image Policy).
 */
export function SafeImage({
  src,
  alt,
  className = '',
  fallbackMotif = 'rosette',
  fallbackLabel,
}: {
  src?: string;
  alt: string;
  className?: string;
  fallbackMotif?: Course['motif'];
  fallbackLabel?: string;
}) {
  const [failed, setFailed] = React.useState(false);

  if (!src || failed) {
    return (
      <IslamicCourseVisual
        motif={fallbackMotif}
        arabicTitle={fallbackLabel}
        className={className}
      />
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
    />
  );
}
