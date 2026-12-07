import React from 'react';

interface SocialLinksProps {
  variant?: 'dark' | 'light';
  className?: string;
}

const SOCIAL_ACCOUNTS = [
  {
    name: 'Facebook',
    ariaLabel: 'Follow Alfred Kibiwott Maiyo on Facebook',
    href: 'https://www.facebook.com/brinton.maiyoz',
    icon: (
      <svg viewBox="0 0 24 24" className="w-[18px] h-[18px] fill-current" aria-hidden="true">
        <path d="M22.675 0H1.325C.593 0 0 .593 0 1.325v21.351C0 23.407.593 24 1.325 24H12.82v-9.294H9.692v-3.622h3.128V8.413c0-3.1 1.893-4.788 4.659-4.788 1.325 0 2.463.099 2.795.143v3.24l-1.918.001c-1.504 0-1.795.715-1.795 1.763v2.313h3.587l-.467 3.622h-3.12V24h6.116c.73 0 1.323-.593 1.323-1.325V1.325C24 .593 23.407 0 22.675 0z" />
      </svg>
    ),
  },
  {
    name: 'TikTok',
    ariaLabel: 'Follow Alfred Kibiwott Maiyo on TikTok',
    href: 'https://www.tiktok.com/@maiyoalfred3?lang=en',
    icon: (
      <svg viewBox="0 0 24 24" className="w-[18px] h-[18px] fill-current" aria-hidden="true">
        <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z" />
      </svg>
    ),
  },
  {
    name: 'X (formerly Twitter)',
    ariaLabel: 'Follow Alfred Kibiwott Maiyo on X (formerly Twitter)',
    href: 'https://x.com/ItsAlfredMaiyo',
    icon: (
      <svg viewBox="0 0 24 24" className="w-[18px] h-[18px] fill-current" aria-hidden="true">
        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
      </svg>
    ),
  },
];

export const SocialLinks: React.FC<SocialLinksProps> = ({
  variant = 'dark',
  className = '',
}) => {
  const linkStyles =
    variant === 'dark'
      ? 'bg-white/10 hover:bg-[#D97706] text-white border-white/15 hover:border-[#D97706]'
      : 'bg-[#FAF9F6] hover:bg-[#14532D] text-[#141A16] hover:text-white border-[#E4E2DC] hover:border-[#14532D]';

  return (
    <div className={`flex items-center gap-2.5 flex-wrap ${className}`}>
      {SOCIAL_ACCOUNTS.map((item) => (
        <a
          key={item.name}
          href={item.href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={item.ariaLabel}
          title={item.name}
          className={`inline-flex items-center justify-center w-10 h-10 rounded-xl border transition-colors shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F59E0B] ${linkStyles}`}
        >
          {item.icon}
        </a>
      ))}
    </div>
  );
};
