import React, { useEffect, useRef, useState } from 'react';
import { ArrowRight } from 'lucide-react';
import {
  AGENDA_INTRO_CLOSING,
  AGENDA_INTRO_LEAD,
  CANDIDATE_PORTRAIT,
  PILLARS,
  VISION_TEXT,
} from '../data/agendaData';
import { CommitmentsStrip } from './CommitmentsStrip';
import { PillarCard } from './PillarCard';
import { TaglineLockup } from './TaglineLockup';

interface AgendaTabProps {
  onNavigateTab: (tab: 'home' | 'about' | 'agenda' | 'join') => void;
  targetPillarRequest?: { pillar: number; nonce: number } | null;
}

export const AgendaTab: React.FC<AgendaTabProps> = ({
  onNavigateTab,
  targetPillarRequest,
}) => {
  const [activePillar, setActivePillar] = useState<number>(
    targetPillarRequest?.pillar ?? 1
  );
  const stickyBarRef = useRef<HTMLDivElement | null>(null);
  const lockedPillarRef = useRef<number | null>(null);
  const unlockTimerRef = useRef<number | null>(null);

  const getStickyOffset = () => {
    const barBottom = stickyBarRef.current?.getBoundingClientRect().bottom;
    if (barBottom && barBottom > 0) {
      return barBottom + 16;
    }
    return 136;
  };

  const scrollToPillar = (pillarNumber: number) => {
    setActivePillar(pillarNumber);
    lockedPillarRef.current = pillarNumber;
    if (unlockTimerRef.current) {
      window.clearTimeout(unlockTimerRef.current);
    }

    const el = document.getElementById(`pillar-${pillarNumber}`);
    if (el) {
      const offset = getStickyOffset();
      const targetTop = Math.max(
        0,
        el.getBoundingClientRect().top + window.scrollY - offset
      );
      window.scrollTo({ top: targetTop, behavior: 'smooth' });
    }

    unlockTimerRef.current = window.setTimeout(() => {
      lockedPillarRef.current = null;
    }, 1100);
  };

  useEffect(() => {
    if (targetPillarRequest?.pillar) {
      const timer = window.setTimeout(() => {
        scrollToPillar(targetPillarRequest.pillar);
      }, 60);
      return () => window.clearTimeout(timer);
    }
    return undefined;
  }, [targetPillarRequest]);

  useEffect(() => {
    const elements = PILLARS.map((p) => document.getElementById(p.id)).filter(
      (el): el is HTMLElement => Boolean(el)
    );
    if (elements.length === 0) return;

    let rafId = 0;

    const syncActivePillar = () => {
      if (lockedPillarRef.current !== null) return;

      const stickyBottom =
        stickyBarRef.current?.getBoundingClientRect().bottom ?? 124;
      const triggerY = stickyBottom + 48;

      const nearBottom =
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 24;
      if (nearBottom) {
        setActivePillar(PILLARS[PILLARS.length - 1].number);
        return;
      }

      let current = PILLARS[0].number;
      for (const el of elements) {
        const rect = el.getBoundingClientRect();
        if (rect.top <= triggerY) {
          const num = Number(el.getAttribute('data-pillar-number'));
          if (!Number.isNaN(num)) {
            current = num;
          }
        }
      }
      setActivePillar(current);
    };

    const handleScroll = () => {
      if (rafId) cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(syncActivePillar);
    };

    const handleScrollEnd = () => {
      if (lockedPillarRef.current !== null) {
        lockedPillarRef.current = null;
      }
      syncActivePillar();
    };

    const observer = new IntersectionObserver(syncActivePillar, {
      threshold: [0, 0.1, 0.25, 0.5, 0.75, 1],
    });
    elements.forEach((el) => observer.observe(el));

    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('scrollend', handleScrollEnd);
    syncActivePillar();

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      if (unlockTimerRef.current) window.clearTimeout(unlockTimerRef.current);
      observer.disconnect();
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('scrollend', handleScrollEnd);
    };
  }, []);

  return (
    <div>
      {/* 1. Header Band */}
      <section className="pt-6 pb-10 sm:pt-8 sm:pb-12 bg-gradient-to-b from-[#F2F5F2] via-[#FAF9F6] to-[#FAF9F6]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
            <div className="lg:col-span-7">
              <div className="flex items-center gap-3.5 mb-4">
                <div className="w-12 h-12 rounded-full overflow-hidden border-2 border-[#B45309] bg-[#F2F5F2] shrink-0">
                  <img
                    src={CANDIDATE_PORTRAIT}
                    alt="Alfred Kibiwott Maiyo"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover object-top"
                  />
                </div>
                <div>
                  <p className="text-xs font-bold uppercase tracking-widest text-[#14532D]">
                    Alfred Kibiwott Maiyo
                  </p>
                  <p className="text-xs text-[#4B554E]">
                    MP Aspirant · Nandi Hills Constituency
                  </p>
                </div>
              </div>

              <TaglineLockup variant="hero-animated" />

              <p className="mt-6 text-lg sm:text-xl font-medium text-[#141A16] leading-relaxed max-w-2xl">
                {AGENDA_INTRO_LEAD}
              </p>

              <p className="mt-4 text-base text-[#4B554E] leading-relaxed max-w-2xl">
                {AGENDA_INTRO_CLOSING}
              </p>
            </div>

            {/* Vision Box (clean hairline border, generous padding, no thick left bar) */}
            <div className="lg:col-span-5">
              <div className="rounded-2xl border border-[#E4E2DC] bg-white p-6 sm:p-8 shadow-xs">
                <p className="text-xs font-semibold uppercase tracking-widest text-[#B45309]">
                  Our Constituency Vision
                </p>
                <p className="mt-3 font-serif text-lg sm:text-xl text-[#141A16] leading-relaxed">
                  {VISION_TEXT}
                </p>
                <div className="mt-5 pt-4 border-t border-[#E4E2DC] flex items-center justify-between text-xs text-[#4B554E]">
                  <span>Ol&apos;lessos · Kapchorua · Chepkunyuk · Nandi Hills</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Five Signature Commitments Strip */}
      <CommitmentsStrip onSelectPillar={scrollToPillar} />

      {/* 3. Sticky Pillar Navigation (Numbered Pills 1–5) */}
      <div
        ref={stickyBarRef}
        className="sticky top-[65px] z-30 bg-[#FAF9F6]/95 backdrop-blur-md border-b border-[#E4E2DC]"
        role="navigation"
        aria-label="Agenda pillars navigation"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2.5">
          <div className="flex items-center gap-2 overflow-x-auto no-scrollbar">
            {PILLARS.map((pillar) => {
              const isActive = activePillar === pillar.number;
              return (
                <button
                  key={pillar.id}
                  type="button"
                  onClick={() => scrollToPillar(pillar.number)}
                  aria-current={isActive ? 'step' : undefined}
                  className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-full text-xs sm:text-sm font-semibold transition-all duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#14532D] ${
                    isActive
                      ? 'bg-[#14532D] text-white shadow-xs'
                      : 'bg-white text-[#4B554E] border border-[#E4E2DC] hover:border-[#14532D]/40 hover:text-[#141A16]'
                  }`}
                >
                  <span
                    className={`inline-flex items-center justify-center w-5 h-5 rounded-full font-mono text-xs font-bold tabular-nums ${
                      isActive
                        ? 'bg-[#D97706] text-white'
                        : 'bg-[#F2F5F2] text-[#14532D]'
                    }`}
                  >
                    {pillar.number}
                  </span>
                  <span>{pillar.shortTitle}</span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* 4. The Five Pillars */}
      <section className="py-10 sm:py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8 sm:space-y-12">
          {PILLARS.map((pillar) => (
            <PillarCard key={pillar.id} pillar={pillar} />
          ))}
        </div>
      </section>

      {/* Bottom Callout to Join */}
      <section className="pb-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="rounded-2xl bg-[#14532D] text-white p-8 sm:p-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-widest text-[#FDE68A]">
                Join the Movement
              </p>
              <h3 className="mt-2 text-2xl sm:text-3xl font-extrabold tracking-tight [text-wrap:balance]">
                Stand with Alfred Kibiwott Maiyo for Nandi Hills Constituency
              </h3>
              <p className="mt-2 text-sm sm:text-base text-white/85">
                Volunteer in Ol&apos;lessos, Kapchorua, Chepkunyuk, or Nandi Hills Ward to help deliver Agenda ni Tano Tano Fresh.
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigateTab('join')}
              className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-[#D97706] hover:bg-[#B45309] text-white font-semibold text-sm transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              <span>Become a Ward Volunteer</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};
