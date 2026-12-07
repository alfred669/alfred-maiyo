import React from 'react';
import { ArrowRight } from 'lucide-react';
import { CANDIDATE_PORTRAIT, WARDS } from '../data/agendaData';

interface AboutTabProps {
  onNavigateTab: (tab: 'home' | 'about' | 'agenda' | 'join') => void;
}

export const AboutTab: React.FC<AboutTabProps> = ({ onNavigateTab }) => {
  return (
    <div className="py-12 sm:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          <div className="lg:col-span-7">
            <p className="text-xs font-semibold uppercase tracking-widest text-[#B45309]">
              Candidate Profile · Nandi Hills Constituency
            </p>
            <h1 className="mt-2 text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-[#141A16] [text-wrap:balance]">
              Alfred Kibiwott Maiyo
            </h1>
            <div className="mt-3 inline-flex items-center gap-2 flex-wrap text-sm font-bold text-[#14532D]">
              <span className="font-serif italic text-base">Kijana, Roho Safi</span>
              <span aria-hidden="true">·</span>
              <span>
                AGENDA NI <strong className="font-black text-[#B45309]">TANO TANO</strong>{' '}
                <strong className="font-black text-[#14532D]">FRESH</strong>
              </span>
            </div>

            <div className="mt-6 space-y-4 text-base text-[#4B554E] leading-relaxed max-w-2xl">
              <p>
                Alfred Kibiwott Maiyo is stepping forward to represent the people of Nandi Hills Constituency in Parliament with a clear, measurable, and people-first leadership covenant.
              </p>
              <p>
                Rooted in the values of integrity, transparency, and practical empowerment, his leadership puts constituency resources directly to work for families—investing in schools and polytechnics, maintaining rural feeder roads with constituency-owned machinery, upgrading dairy farming, supporting women&apos;s poultry enterprises, and shielding vulnerable households through SHA healthcare sponsorship.
              </p>
            </div>

            <div className="mt-7">
              <button
                type="button"
                onClick={() => onNavigateTab('agenda')}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#14532D] hover:bg-[#0F3D24] text-white text-sm font-semibold transition-colors whitespace-nowrap shrink-0"
              >
                <span>Read the Full 5-Pillar Agenda</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="rounded-2xl overflow-hidden border border-[#E4E2DC] bg-[#F2F5F2]">
              <img
                src={CANDIDATE_PORTRAIT}
                alt="Official portrait of Alfred Kibiwott Maiyo, MP Aspirant for Nandi Hills Constituency"
                referrerPolicy="no-referrer"
                className="w-full h-auto block"
              />
              <div className="p-5 bg-[#FAF9F6] border-t border-[#E4E2DC]">
                <p className="font-serif italic text-sm text-[#4B554E]">
                  Alfred Kibiwott Maiyo — Kijana, Roho Safi. Service-driven representation across Ol&apos;lessos, Kapchorua, Chepkunyuk, and Nandi Hills.
                </p>
              </div>
            </div>
          </div>
        </div>

        <section className="pt-8 border-t border-[#E4E2DC]">
          <h2 className="text-xl sm:text-2xl font-bold text-[#141A16] mb-6">
            Four Wards, One Shared Prosperity
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {WARDS.map((ward, idx) => (
              <div
                key={ward.name}
                className="rounded-xl border border-[#E4E2DC] bg-white p-5"
              >
                <span className="font-mono text-xs font-bold text-[#B45309] tabular-nums">
                  Ward 0{idx + 1}
                </span>
                <h3 className="mt-1.5 text-base font-bold text-[#141A16]">
                  {ward.name}
                </h3>
                <p className="mt-2 text-xs text-[#4B554E] leading-relaxed">
                  {ward.focus}
                </p>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
};
