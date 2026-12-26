import { useState } from 'react';
import chimpooBirdNoLegs from '../assets/images/chimpoo_bird_no_legs_1798302872871.jpg';
import chimpooWordmarkGlow from '../assets/images/chimpoo_wordmark_glow.png';

export const CHIMPOO_BIRD_IMAGE = chimpooBirdNoLegs;
export const CHIMPOO_WORDMARK_IMAGE = chimpooWordmarkGlow;

function ChimpooGlowingWordmark({
  size = 'lg',
  trimHorizontal = false,
}: {
  size?: 'lg' | 'md' | 'sm';
  trimHorizontal?: boolean;
}) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <span
        className={`relative font-display font-bold uppercase leading-none text-[#E0F7FF] select-none ${
          size === 'lg'
            ? 'text-4xl sm:text-5xl tracking-[0.2em] [text-shadow:0_0_6px_rgba(224,247,255,0.95),0_0_16px_rgba(56,189,248,0.85),0_0_34px_rgba(14,165,233,0.65)]'
            : size === 'md'
              ? 'text-2xl sm:text-3xl tracking-[0.18em] [text-shadow:0_0_5px_rgba(224,247,255,0.92),0_0_14px_rgba(56,189,248,0.82)]'
              : 'text-xl sm:text-2xl tracking-[0.16em] [text-shadow:0_0_4px_rgba(224,247,255,0.9),0_0_12px_rgba(56,189,248,0.8)]'
        }`}
      >
        CHIMPOO
      </span>
    );
  }

  const widthClass =
    size === 'lg'
      ? 'w-[285px] sm:w-[370px]'
      : size === 'md'
        ? 'w-[192px] sm:w-[224px]'
        : 'w-[126px] sm:w-[144px]';

  return (
    <span
      className={`relative block overflow-hidden select-none shrink-0 ${
        trimHorizontal ? 'aspect-[1160/285]' : 'aspect-[1365/285]'
      } ${widthClass}`}
    >
      <img
        src={CHIMPOO_WORDMARK_IMAGE}
        alt="CHIMPOO"
        referrerPolicy="no-referrer"
        onError={() => setHasError(true)}
        className={`absolute bottom-0 h-auto max-w-none select-none pointer-events-none mix-blend-screen [mask-image:linear-gradient(to_bottom,transparent_0%,black_14%,black_100%)] ${
          trimHorizontal ? 'left-[-8.5%] w-[117%]' : 'left-0 w-full'
        }`}
      />
    </span>
  );
}

export function ChimpooBirdIllustration({
  className = 'w-full max-w-[380px]',
}: {
  className?: string;
}) {
  const [hasError, setHasError] = useState(false);

  return (
    <div
      className={`relative flex flex-col items-center justify-center ${className}`}
    >
      {/* Isolated electric-cyan & cobalt-blue CHIMPOO bird lifted cleanly above the glowing wordmark */}
      <div className="relative w-[136px] h-[130px] sm:w-[168px] sm:h-[160px] flex items-center justify-center overflow-hidden mb-4 sm:mb-5">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-1 rounded-full bg-[radial-gradient(circle,rgba(56,189,248,0.22),transparent_70%)] blur-xl"
        />
        {!hasError ? (
          <img
            src={CHIMPOO_BIRD_IMAGE}
            alt="CHIMPOO electric cyan and cobalt blue bird"
            referrerPolicy="no-referrer"
            onError={() => setHasError(true)}
            className="absolute left-1/2 -translate-x-1/2 top-[-28%] w-[195%] max-w-none h-auto select-none pointer-events-none mix-blend-screen"
          />
        ) : (
          <div
            className="relative w-20 h-20 rounded-2xl border border-[#38BDF8]/30 bg-[#091020] flex items-center justify-center font-display text-3xl font-bold text-[#38BDF8]"
            aria-hidden="true"
          >
            C
          </div>
        )}
      </div>

      {/* Sparkling glowing uniform-size CHIMPOO wordmark below the lifted bird */}
      <ChimpooGlowingWordmark size="lg" />
    </div>
  );
}

export function ChimpooFooterLockup({
  className = '',
}: {
  className?: string;
}) {
  const [hasError, setHasError] = useState(false);

  return (
    <span
      className={`inline-flex flex-col items-center justify-center select-none ${className}`}
    >
      {!hasError && (
        <span className="relative w-[84px] h-[80px] sm:w-[96px] sm:h-[92px] flex items-center justify-center overflow-hidden mb-3 sm:mb-3.5">
          <img
            src={CHIMPOO_BIRD_IMAGE}
            alt=""
            aria-hidden="true"
            referrerPolicy="no-referrer"
            onError={() => setHasError(true)}
            className="absolute left-1/2 -translate-x-1/2 top-[-28%] w-[195%] max-w-none h-auto select-none pointer-events-none mix-blend-screen"
          />
        </span>
      )}
      <ChimpooGlowingWordmark size="md" />
    </span>
  );
}

export function ChimpooBrandLockup({
  className = '',
}: {
  className?: string;
}) {
  return (
    <span className={`inline-flex items-center select-none ${className}`}>
      <ChimpooGlowingWordmark size="sm" trimHorizontal />
    </span>
  );
}

export function ChimpooAppIcon({
  className = 'w-14 h-14',
}: {
  className?: string;
}) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        className={`inline-flex items-center justify-center rounded-2xl bg-[#091020] border border-[#38BDF8]/30 font-display text-xs font-bold tracking-wider text-[#38BDF8] ${className}`}
        aria-hidden="true"
      >
        C
      </div>
    );
  }

  return (
    <div
      className={`relative inline-flex items-center justify-center rounded-2xl bg-[#050811] border border-[#38BDF8]/30 shadow-[0_8px_24px_rgba(2,132,199,0.28)] overflow-hidden ${className}`}
      aria-hidden="true"
    >
      <img
        src={CHIMPOO_BIRD_IMAGE}
        alt=""
        referrerPolicy="no-referrer"
        onError={() => setHasError(true)}
        className="absolute left-1/2 -translate-x-1/2 top-[-26%] w-[185%] max-w-none h-auto select-none pointer-events-none mix-blend-screen"
      />
    </div>
  );
}

export function PlayTriangleIcon({ className = 'w-4 h-4' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <path d="M7.5 4.8C6.8 4.4 6 4.9 6 5.7V18.3C6 19.1 6.8 19.6 7.5 19.2L18.4 12.9C19.1 12.5 19.1 11.5 18.4 11.1L7.5 4.8Z" />
    </svg>
  );
}
