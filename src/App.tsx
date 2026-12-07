import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { AgendaTab } from './components/AgendaTab';
import { HomeTab } from './components/HomeTab';
import { AboutTab } from './components/AboutTab';
import { JoinTab } from './components/JoinTab';
import { GalleryTab } from './components/GalleryTab';
import { Footer } from './components/Footer';

type TabKey = 'home' | 'about' | 'agenda' | 'gallery' | 'join';

const NAV_ITEMS: { key: TabKey; label: string }[] = [
  { key: 'home', label: 'Home' },
  { key: 'about', label: 'About' },
  { key: 'agenda', label: 'Plan / Agenda' },
  { key: 'gallery', label: 'Gallery' },
  { key: 'join', label: 'Join Us' },
];

export default function App() {
  const [activeTab, setActiveTab] = useState<TabKey>('agenda');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [targetPillarRequest, setTargetPillarRequest] = useState<{
    pillar: number;
    nonce: number;
  } | null>(null);

  const handleNavigateTab = (tab: TabKey, pillarNumber?: number) => {
    setActiveTab(tab);
    setMobileMenuOpen(false);

    if (tab === 'agenda' && pillarNumber) {
      setTargetPillarRequest({ pillar: pillarNumber, nonce: Date.now() });
    } else {
      setTargetPillarRequest(null);
      window.scrollTo(0, 0);
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF9F6] text-[#141A16]">
      {/* Strict 3-Zone Top Navigation Bar */}
      <header className="sticky top-0 z-40 h-[65px] bg-[#FAF9F6]/95 backdrop-blur-md border-b border-[#E4E2DC]">
        <div className="max-w-7xl mx-auto h-full px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-8">
          {/* Zone 1: Single-line Brand Wordmark */}
          <button
            type="button"
            onClick={() => handleNavigateTab('home')}
            className="text-base sm:text-lg font-extrabold tracking-tight text-[#141A16] hover:text-[#14532D] transition-colors whitespace-nowrap shrink-0 text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#14532D]"
          >
            Alfred Kibiwott Maiyo
          </button>

          {/* Zone 2: Concise Single-line Tab Navigation */}
          <nav className="hidden md:flex items-center gap-7" aria-label="Primary navigation">
            {NAV_ITEMS.map((item) => {
              const isActive = activeTab === item.key;
              return (
                <button
                  key={item.key}
                  type="button"
                  onClick={() => handleNavigateTab(item.key)}
                  aria-current={isActive ? 'page' : undefined}
                  className={`relative py-1 text-sm font-semibold transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#14532D] ${
                    isActive
                      ? 'text-[#14532D]'
                      : 'text-[#4B554E] hover:text-[#141A16]'
                  }`}
                >
                  {item.label}
                  {isActive && (
                    <span className="absolute inset-x-0 -bottom-[21px] h-0.5 bg-[#B45309]" />
                  )}
                </button>
              );
            })}
          </nav>

          {/* Zone 3: Single Primary Action + Mobile Menu Toggle */}
          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => handleNavigateTab('join')}
              className="hidden sm:inline-flex items-center px-4 py-2 rounded-lg bg-[#14532D] hover:bg-[#0F3D24] text-white text-xs font-semibold transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#14532D]"
            >
              Support Agenda
            </button>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileMenuOpen}
              className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded-lg border border-[#E4E2DC] bg-white text-[#141A16]"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        {mobileMenuOpen && (
          <div className="md:hidden bg-white border-b border-[#E4E2DC] px-4 py-3 space-y-1 shadow-sm">
            {NAV_ITEMS.map((item) => {
              const isActive = activeTab === item.key;
              return (
                <button
                  key={item.key}
                  type="button"
                  onClick={() => handleNavigateTab(item.key)}
                  className={`w-full text-left px-3 py-2.5 rounded-lg text-sm font-semibold transition-colors ${
                    isActive
                      ? 'bg-[#F2F5F2] text-[#14532D]'
                      : 'text-[#4B554E] hover:bg-[#FAF9F6]'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </div>
        )}
      </header>

      {/* Main Content */}
      <main className="flex-1">
        {activeTab === 'home' && <HomeTab onNavigateTab={handleNavigateTab} />}
        {activeTab === 'about' && <AboutTab onNavigateTab={handleNavigateTab} />}
        {activeTab === 'agenda' && (
          <AgendaTab
            onNavigateTab={handleNavigateTab}
            targetPillarRequest={targetPillarRequest}
          />
        )}
        {activeTab === 'gallery' && <GalleryTab />}
        {activeTab === 'join' && <JoinTab />}
      </main>

      <Footer onNavigateTab={handleNavigateTab} />
    </div>
  );
}
