import React, { useState } from 'react';
import {
  ChevronDown,
  GraduationCap,
  HardHat,
  HeartPulse,
  Sprout,
  Users,
  Check,
  ImageOff,
} from 'lucide-react';
import { PillarIconKey, PillarItem } from '../data/agendaData';
import { WardPoultryChart } from './WardPoultryChart';

interface PillarCardProps {
  pillar: PillarItem;
}

const PILLAR_ICONS: Record<PillarIconKey, React.FC<{ className?: string }>> = {
  education: GraduationCap,
  infrastructure: HardHat,
  agriculture: Sprout,
  women: Users,
  healthcare: HeartPulse,
};

export const PillarCard: React.FC<PillarCardProps> = ({ pillar }) => {
  const [openSections, setOpenSections] = useState<Record<'A' | 'B' | 'C', boolean>>({
    A: true,
    B: false,
    C: false,
  });
  const [activeImageIdx, setActiveImageIdx] = useState(0);
  const [failedImages, setFailedImages] = useState<Record<number, boolean>>({});

  const Icon = PILLAR_ICONS[pillar.iconKey];
  const currentImage = pillar.images[activeImageIdx] ?? pillar.images[0];
  const isImageBroken = failedImages[activeImageIdx];
  const imageLeft = pillar.imageSide === 'left';

  const allOpen = openSections.A && openSections.B && openSections.C;

  const handleToggleSubSection = (key: 'A' | 'B' | 'C') => {
    setOpenSections((prev) => ({
      ...prev,
      [key]: !prev[key],
    }));
  };

  const handleToggleAll = () => {
    setOpenSections(
      allOpen
        ? { A: true, B: false, C: false }
        : { A: true, B: true, C: true }
    );
  };

  return (
    <article
      id={pillar.id}
      data-pillar-number={pillar.number}
      className="scroll-mt-32 sm:scroll-mt-36 bg-white border border-[#E4E2DC] rounded-2xl overflow-hidden shadow-xs"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
        {/* Media Column */}
        <div
          className={`lg:col-span-5 flex flex-col justify-start bg-[#FAF9F6] ${
            imageLeft
              ? 'lg:order-1 lg:border-r lg:border-[#E4E2DC]'
              : 'lg:order-2 lg:border-l lg:border-[#E4E2DC]'
          }`}
        >
          <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#14532D]/10">
            {!isImageBroken && currentImage ? (
              <img
                src={currentImage.src}
                alt={currentImage.alt}
                referrerPolicy="no-referrer"
                onError={() =>
                  setFailedImages((prev) => ({ ...prev, [activeImageIdx]: true }))
                }
                className="w-full h-full object-cover object-top transition-opacity duration-300"
              />
            ) : (
              <div className="w-full h-full flex flex-col items-center justify-center p-8 text-center bg-gradient-to-br from-[#14532D]/15 to-[#D97706]/10">
                <ImageOff className="w-8 h-8 text-[#14532D] mb-2" aria-hidden="true" />
                <p className="text-sm font-semibold text-[#141A16]">{pillar.title}</p>
                <p className="text-xs text-[#4B554E] mt-1">{currentImage?.alt}</p>
              </div>
            )}

            <div className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-black/65 via-black/25 to-transparent" />
            <div className="absolute bottom-3 left-4 right-4 flex items-center justify-between gap-2 text-white">
              <span className="font-mono text-xs font-semibold tracking-wider uppercase text-[#FDE68A]">
                Pillar 0{pillar.number}
              </span>
              {pillar.images.length > 1 && (
                <span className="font-mono text-xs text-white/90 tabular-nums">
                  {activeImageIdx + 1} / {pillar.images.length}
                </span>
              )}
            </div>
          </div>

          <div className="p-4 sm:p-5 border-t border-[#E4E2DC] bg-[#FAF9F6]">
            <p className="font-serif italic text-xs sm:text-sm text-[#4B554E] leading-relaxed">
              {currentImage?.caption}
            </p>

            {pillar.images.length > 1 && (
              <div className="mt-3 flex items-center gap-2 overflow-x-auto pb-1">
                {pillar.images.map((img, idx) => {
                  const selected = idx === activeImageIdx;
                  return (
                    <button
                      key={img.src}
                      type="button"
                      onClick={() => setActiveImageIdx(idx)}
                      aria-label={`View photo ${idx + 1} for ${pillar.shortTitle}`}
                      className={`relative w-16 h-11 rounded-lg overflow-hidden shrink-0 border-2 transition-all focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#14532D] ${
                        selected
                          ? 'border-[#B45309] ring-1 ring-[#B45309]/40'
                          : 'border-transparent opacity-75 hover:opacity-100'
                      }`}
                    >
                      <img
                        src={img.src}
                        alt={img.alt}
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover"
                      />
                    </button>
                  );
                })}
              </div>
            )}
          </div>
        </div>

        {/* Content Column */}
        <div
          className={`lg:col-span-7 p-6 sm:p-8 lg:p-10 flex flex-col justify-between ${
            imageLeft ? 'lg:order-2' : 'lg:order-1'
          }`}
        >
          <div>
            {/* Header Row */}
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <span className="inline-flex items-center justify-center w-10 h-10 rounded-xl bg-[#14532D] text-white font-mono text-sm font-semibold tabular-nums shrink-0">
                  0{pillar.number}
                </span>
                <span className="inline-flex items-center justify-center w-10 h-10 rounded-xl bg-[#F2F5F2] text-[#14532D] border border-[#E4E2DC] shrink-0">
                  <Icon className="w-5 h-5" aria-hidden="true" />
                </span>
                <span className="text-xs font-semibold uppercase tracking-widest text-[#B45309]">
                  Pillar {pillar.number} of 5
                </span>
              </div>

              <button
                type="button"
                onClick={handleToggleAll}
                className="text-xs font-semibold text-[#14532D] hover:text-[#B45309] transition-colors whitespace-nowrap shrink-0 py-1.5 px-3 rounded-lg border border-[#E4E2DC] hover:border-[#14532D]/40"
              >
                {allOpen ? 'Collapse sections' : 'Expand all A–C'}
              </button>
            </div>

            <h3 className="mt-5 text-2xl sm:text-3xl font-extrabold tracking-tight text-[#141A16] [text-wrap:balance]">
              {pillar.title}
            </h3>

            <p className="mt-3 text-base text-[#4B554E] leading-relaxed max-w-2xl">
              {pillar.intro}
            </p>

            {/* Sub-sections A, B, C Accordion */}
            <div className="mt-6 space-y-3">
              {pillar.subSections.map((sub) => {
                const isOpen = openSections[sub.key];
                return (
                  <div
                    key={sub.key}
                    className={`rounded-xl border transition-colors duration-200 ${
                      isOpen
                        ? 'border-[#14532D]/35 bg-[#FAF9F6]'
                        : 'border-[#E4E2DC] bg-white hover:border-[#14532D]/25'
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => handleToggleSubSection(sub.key)}
                      aria-expanded={isOpen}
                      className="w-full flex items-center justify-between gap-3 px-4 py-3.5 text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#14532D] rounded-xl"
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <span
                          className={`inline-flex items-center justify-center w-7 h-7 rounded-lg font-mono text-xs font-bold shrink-0 transition-colors ${
                            isOpen
                              ? 'bg-[#B45309] text-white'
                              : 'bg-[#F2F5F2] text-[#14532D]'
                          }`}
                        >
                          {sub.key}
                        </span>
                        <span className="text-sm sm:text-base font-bold text-[#141A16] leading-snug">
                          {sub.title}
                        </span>
                      </div>
                      <ChevronDown
                        className={`w-4 h-4 text-[#4B554E] shrink-0 transition-transform duration-200 ${
                          isOpen ? 'rotate-180 text-[#14532D]' : ''
                        }`}
                        aria-hidden="true"
                      />
                    </button>

                    {isOpen && (
                      <div className="px-4 pb-4 pt-1 border-t border-[#E4E2DC]/70">
                        <p className="text-sm font-medium text-[#14532D] leading-relaxed">
                          {sub.summary}
                        </p>

                        {sub.highlightNote && (
                          <div className="mt-2.5 rounded-lg bg-white border border-[#E4E2DC] px-3.5 py-2 text-xs font-semibold text-[#B45309]">
                            {sub.highlightNote}
                          </div>
                        )}

                        {sub.specialisations && (
                          <div className="mt-3 grid grid-cols-1 sm:grid-cols-2 gap-2">
                            {sub.specialisations.map((spec, idx) => (
                              <div
                                key={spec}
                                className="flex items-center gap-2 rounded-lg bg-white border border-[#E4E2DC] px-3 py-2 text-xs sm:text-sm font-medium text-[#141A16]"
                              >
                                <span className="font-mono text-xs font-bold text-[#B45309] tabular-nums">
                                  {idx + 1}.
                                </span>
                                <span>{spec}</span>
                              </div>
                            ))}
                          </div>
                        )}

                        <ul className="mt-3 space-y-2">
                          {sub.points.map((point) => (
                            <li
                              key={point}
                              className="flex items-start gap-2.5 text-sm text-[#4B554E] leading-relaxed"
                            >
                              <Check
                                className="w-4 h-4 text-[#14532D] shrink-0 mt-0.5"
                                aria-hidden="true"
                              />
                              <span>{point}</span>
                            </li>
                          ))}
                        </ul>

                        {sub.hasWardChart && <WardPoultryChart />}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Closing Promise Quote */}
          <div className="mt-7 pt-5 border-t border-[#E4E2DC]">
            <p className="text-xs font-semibold uppercase tracking-widest text-[#6B726C]">
              Our Promise
            </p>
            <blockquote className="mt-1.5 font-serif italic text-lg sm:text-xl font-semibold text-[#B45309] leading-snug">
              &ldquo;{pillar.promise}&rdquo;
            </blockquote>
          </div>
        </div>
      </div>
    </article>
  );
};
