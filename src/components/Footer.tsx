import React from 'react';
import { CANDIDATE_PORTRAIT, WARDS } from '../data/agendaData';
import { SocialLinks } from './SocialLinks';
import { TaglineLockup } from './TaglineLockup';

interface FooterProps {
  onNavigateTab: (tab: 'home' | 'about' | 'agenda' | 'gallery' | 'join') => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigateTab }) => {
  return (
    <footer className="bg-[#14532D] text-white border-t border-[#166534]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
          <div className="md:col-span-6 flex items-start gap-4">
            <div className="w-16 h-20 sm:w-20 sm:h-24 rounded-xl overflow-hidden border-2 border-[#F59E0B]/70 bg-[#FAF9F6] shrink-0 shadow-xs">
              <img
                src={CANDIDATE_PORTRAIT}
                alt="Official portrait of Alfred Kibiwott Maiyo, MP Aspirant for Nandi Hills Constituency"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover object-top"
              />
            </div>

            <div className="space-y-3 min-w-0">
              <div>
                <p className="text-xl sm:text-2xl font-extrabold tracking-tight text-white">
                  Alfred Kibiwott Maiyo
                </p>
                <p className="text-xs font-medium text-[#D9E7DC] mt-0.5">
                  MP Aspirant · Nandi Hills Constituency
                </p>
              </div>

              {/* Required Footer Tagline directly under the candidate name */}
              <TaglineLockup variant="footer" className="pt-1" />

              {/* Social Media Channels */}
              <SocialLinks variant="dark" className="pt-2" />
            </div>
          </div>

          <div className="md:col-span-3 space-y-2.5">
            <p className="text-xs font-semibold uppercase tracking-widest text-[#FDE68A]">
              Campaign Navigation
            </p>
            <ul className="space-y-2 text-sm text-white/85">
              <li>
                <button
                  type="button"
                  onClick={() => onNavigateTab('home')}
                  className="hover:text-[#F59E0B] transition-colors"
                >
                  Home
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigateTab('about')}
                  className="hover:text-[#F59E0B] transition-colors"
                >
                  About Alfred Maiyo
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigateTab('agenda')}
                  className="hover:text-[#F59E0B] transition-colors"
                >
                  Plan / Agenda
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigateTab('gallery')}
                  className="hover:text-[#F59E0B] transition-colors"
                >
                  Gallery
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigateTab('join')}
                  className="hover:text-[#F59E0B] transition-colors"
                >
                  Join the Campaign
                </button>
              </li>
            </ul>
          </div>

          <div className="md:col-span-3 space-y-2.5">
            <p className="text-xs font-semibold uppercase tracking-widest text-[#FDE68A]">
              Nandi Hills Wards
            </p>
            <ul className="space-y-1.5 text-sm text-white/85">
              {WARDS.map((ward) => (
                <li key={ward.name}>{ward.name}</li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-white/15 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs text-white/75">
          <p>© {new Date().getFullYear()} Alfred Kibiwott Maiyo Campaign · Nandi Hills Constituency</p>
          <p>People-Centred Development · Equitable Ward Progress</p>
        </div>
      </div>
    </footer>
  );
};
