import React from 'react';
import { ArrowRight } from 'lucide-react';
import { CANDIDATE_PORTRAIT, PILLARS, VISION_TEXT } from '../data/agendaData';

interface HomeTabProps {
  onNavigateTab: (
    tab: 'home' | 'about' | 'agenda' | 'gallery' | 'join',
    pillarNumber?: number
  ) => void;
}

export const HomeTab: React.FC<HomeTabProps> = ({ onNavigateTab }) => {
  return (
    <div>
      {/* Hero Section */}
      <section className="pt-5 pb-0 sm:pt-7 bg-gradient-to-b from-[#F2F5F2] to-[#FAF9F6] border-b border-[#E4E2DC] overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-center">
            <div className="lg:col-span-7 py-4 sm:py-8 lg:pb-12 flex flex-col justify-center">
              <div className="inline-flex items-center gap-2 flex-wrap text-xs sm:text-sm font-bold tracking-wide text-[#14532D] mb-4">
                <span>AGENDA NI</span>
                <span className="font-black text-[#B45309]">TANO TANO</span>
                <span className="font-black text-[#14532D]">FRESH</span>
                <span className="text-[#4B554E] font-serif italic font-medium">
                  · Kijana, Roho Safi
                </span>
              </div>

              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-[#141A16] leading-[1.08] [text-wrap:balance]">
                Alfred Kibiwott Maiyo for Member of Parliament, Nandi Hills
              </h1>

              <p className="mt-5 text-base sm:text-lg text-[#4B554E] leading-relaxed max-w-2xl">
                {VISION_TEXT}
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={() => onNavigateTab('agenda')}
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#14532D] hover:bg-[#0F3D24] text-white font-semibold text-sm transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#14532D]"
                >
                  <span>Explore Agenda ni Tano Tano Fresh</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => onNavigateTab('join')}
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-xl border border-[#E4E2DC] bg-white hover:border-[#14532D]/40 text-[#141A16] font-semibold text-sm transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#14532D]"
                >
                  <span>Join the Campaign</span>
                </button>
              </div>
            </div>

            {/* Full uncropped Photoroom portrait displayed as-is */}
            <div className="lg:col-span-5 flex justify-center self-end">
              <div className="w-full max-w-xs sm:max-w-sm lg:max-w-[390px] lg:-mt-8">
                <img
                  src={CANDIDATE_PORTRAIT}
                  alt="Official portrait of Alfred Kibiwott Maiyo, MP Aspirant for Nandi Hills Constituency"
                  referrerPolicy="no-referrer"
                  className="w-full h-auto block drop-shadow-[0_12px_28px_rgba(20,83,45,0.14)]"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Five Pillars Preview */}
      <section className="py-12 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
            <div>
              <p className="text-xs font-semibold uppercase tracking-widest text-[#B45309]">
                Five Pillars of Transformation
              </p>
              <h2 className="mt-1 text-2xl sm:text-3xl font-extrabold tracking-tight text-[#141A16]">
                A practical blueprint for every ward
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigateTab('agenda')}
              className="text-sm font-semibold text-[#14532D] hover:text-[#B45309] transition-colors inline-flex items-center gap-1.5 whitespace-nowrap shrink-0"
            >
              <span>View full Plan / Agenda</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
            {PILLARS.map((pillar) => (
              <button
                key={pillar.id}
                type="button"
                onClick={() => onNavigateTab('agenda', pillar.number)}
                className="group text-left bg-white border border-[#E4E2DC] rounded-xl p-5 flex flex-col justify-between transition-all hover:border-[#14532D]/40 hover:shadow-xs focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#14532D]"
              >
                <div>
                  <span className="font-mono text-xs font-bold text-[#B45309] tabular-nums">
                    0{pillar.number}
                  </span>
                  <h3 className="mt-2 text-base font-bold text-[#141A16] group-hover:text-[#14532D] transition-colors">
                    {pillar.title}
                  </h3>
                  <p className="mt-2 text-xs text-[#4B554E] leading-relaxed line-clamp-3">
                    {pillar.intro}
                  </p>
                </div>
                <span className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-[#14532D] group-hover:text-[#B45309] transition-colors">
                  <span>Read Pillar {pillar.number}</span>
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </span>
              </button>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};
