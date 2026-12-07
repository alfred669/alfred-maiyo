import React from 'react';

interface TaglineLockupProps {
  variant?: 'hero-animated' | 'marquee-bar' | 'footer';
  className?: string;
}

const AnimatedWordLetters: React.FC<{
  text: string;
  startIndex: number;
  className?: string;
}> = ({ text, startIndex, className = '' }) => {
  return (
    <span className={`inline-block whitespace-nowrap ${className}`}>
      {text.split('').map((char, idx) => (
        <span
          key={`${text}-${idx}`}
          className="animate-letter-pop"
          style={{ animationDelay: `${(startIndex + idx) * 38}ms` }}
        >
          {char === ' ' ? '\u00A0' : char}
        </span>
      ))}
    </span>
  );
};

export const TaglineLockup: React.FC<TaglineLockupProps> = ({
  variant = 'hero-animated',
  className = '',
}) => {
  if (variant === 'hero-animated') {
    return (
      <div className={className}>
        <h1 className="font-sans font-extrabold tracking-tight leading-[1.08] text-[clamp(2.1rem,4.3vw,3.75rem)] text-[#141A16] [text-wrap:balance]">
          <AnimatedWordLetters text="AGENDA" startIndex={0} />{' '}
          <AnimatedWordLetters text="NI" startIndex={7} />{' '}
          <AnimatedWordLetters
            text="TANO"
            startIndex={10}
            className="font-black text-[#B45309]"
          />{' '}
          <span className="inline-flex items-baseline gap-2.5 whitespace-nowrap">
            <AnimatedWordLetters
              text="TANO"
              startIndex={15}
              className="font-black text-[#B45309]"
            />
            <AnimatedWordLetters
              text="FRESH"
              startIndex={20}
              className="font-black text-[#14532D]"
            />
          </span>
        </h1>
        <p
          className="animate-fade-up mt-3 font-serif italic text-xl sm:text-2xl text-[#14532D] font-semibold tracking-tight"
          style={{ animationDelay: '980ms' }}
        >
          Kijana, Roho Safi
        </p>
      </div>
    );
  }

  if (variant === 'marquee-bar') {
    const item = (
      <div className="flex items-center gap-6 px-6 shrink-0">
        <span className="inline-flex items-center gap-2 text-sm sm:text-base font-bold tracking-wide text-white whitespace-nowrap">
          <span>AGENDA NI</span>
          <span className="font-black text-[#F59E0B]">TANO TANO</span>
          <span className="font-black text-[#FDE68A]">FRESH</span>
        </span>
        <span className="text-white/40" aria-hidden="true">
          ·
        </span>
        <span className="font-serif italic text-sm sm:text-base text-[#FDE68A]">
          Kijana, Roho Safi
        </span>
        <span className="text-white/40" aria-hidden="true">
          ·
        </span>
        <span className="text-xs sm:text-sm font-medium text-white/85">
          Nandi Hills Constituency
        </span>
        <span className="text-white/40" aria-hidden="true">
          ·
        </span>
      </div>
    );

    return (
      <div
        className={`w-full overflow-hidden bg-[#14532D] border-y border-[#166534] py-2.5 ${className}`}
        aria-label="Campaign tagline marquee"
      >
        <div className="animate-marquee">
          {item}
          {item}
          {item}
          {item}
        </div>
      </div>
    );
  }

  // Footer variant
  return (
    <div className={`space-y-1.5 ${className}`}>
      <div className="inline-flex items-center gap-2 flex-wrap text-base font-bold tracking-tight text-white">
        <span>AGENDA NI</span>
        <span className="font-black text-[#F59E0B]">TANO TANO</span>
        <span className="font-black text-[#FDE68A]">FRESH</span>
      </div>
      <p className="font-serif italic text-sm text-[#D9E7DC]">
        Kijana, Roho Safi
      </p>
    </div>
  );
};
