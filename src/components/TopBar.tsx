import { Menu, X } from 'lucide-react';
import { useState } from 'react';
import { AppView } from '../types/science';

interface TopBarProps {
  activeView: AppView;
  onNavigate: (view: AppView) => void;
  onStartPlay: () => void;
  compact?: boolean;
}

const NAV_ITEMS: { id: AppView; label: string }[] = [
  { id: 'beranda', label: 'Beranda' },
  { id: 'eksperimen', label: 'Eksperimen' },
  { id: 'coba-nyata', label: 'Coba Nyata' },
  { id: 'buku-stiker', label: 'Buku Stiker' },
];

function BrandBeaker() {
  return (
    <svg
      viewBox="0 0 40 40"
      className="h-[62%] w-[62%]"
      aria-hidden="true"
      focusable="false"
    >
      <path
        d="M11.5 8.5h17l1.8 20.4c.4 4.1-2.9 7.1-7 7.1h-6.6c-4.1 0-7.4-3-7-7.1Z"
        fill="#FFFFFF"
        stroke="#264260"
        strokeWidth="2.4"
        strokeLinejoin="round"
      />
      <path d="M12 23h16v9c0 2.2-1.8 4-4 4h-8c-2.2 0-4-1.8-4-4Z" fill="#7DD3FC" />
      <path d="M12 27.5h16v4.5H12Z" fill="#34D399" />
      <path d="M10.5 8.5h19" stroke="#264260" strokeWidth="2.4" strokeLinecap="round" />
      <circle cx="17" cy="20" r="1.6" fill="#FFFFFF" />
      <circle cx="23.5" cy="18.5" r="1.1" fill="#FFFFFF" />
      <path
        d="M30.5 6.5l1.1 2.6 2.7.3-2 1.8.6 2.7-2.4-1.4-2.4 1.4.6-2.7-2-1.8 2.7-.3Z"
        fill="#FDE047"
        stroke="#264260"
        strokeWidth="1.4"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function TopBar({
  activeView,
  onNavigate,
  onStartPlay,
  compact = false,
}: TopBarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleNav = (view: AppView) => {
    onNavigate(view);
    setMobileOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 shrink-0 border-b-2 border-white/70 bg-[#EAF7FF]/85 backdrop-blur-md">
      <div className="mx-auto flex h-[clamp(56px,8vh,68px)] max-w-[1800px] items-center justify-between gap-4 px-3 sm:px-5 lg:px-7">
        {/* Brand */}
        <button
          type="button"
          onClick={() => handleNav('beranda')}
          className="flex min-h-[44px] shrink-0 cursor-pointer items-center gap-2.5 rounded-2xl pr-1 text-left focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-[#0E7490]"
        >
          <span className="grid h-[clamp(34px,5.2vh,44px)] w-[clamp(34px,5.2vh,44px)] place-items-center rounded-2xl border-2 border-white bg-gradient-to-br from-[#FDE047] to-[#FDBA74] shadow-[0_4px_0_#E7B93B]">
            <BrandBeaker />
          </span>
          <span className="flex flex-col">
            <span className="font-display text-[clamp(17px,2.5vh,24px)] font-extrabold leading-none tracking-tight text-[#1E2A4A]">
              Taman Sains Cilik
            </span>
            <span className="mt-0.5 hidden text-[10px] font-extrabold leading-none text-[#0E7490] sm:block">
              Bermain, mencoba, menemukan!
            </span>
          </span>
        </button>

        {/* Desktop navigation */}
        <nav
          aria-label="Navigasi utama"
          className="hidden items-center gap-0.5 rounded-2xl border-2 border-white/90 bg-white/45 p-1 md:flex"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = activeView === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNav(item.id)}
                aria-current={isActive ? 'page' : undefined}
                className={`min-h-[40px] cursor-pointer whitespace-nowrap rounded-xl px-2.5 py-1.5 text-[13px] font-extrabold transition-[background-color,color,transform] duration-150 focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-[#0E7490] lg:px-3.5 ${
                  isActive
                    ? 'bg-[#0E7490] text-white shadow-[0_3px_0_#0A5C74]'
                    : 'text-[#3B5874] hover:bg-white hover:text-[#0E7490]'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>

        {/* Actions */}
        <div className="flex shrink-0 items-center gap-2">
          {!compact && (
            <button
              type="button"
              onClick={onStartPlay}
              className="hidden min-h-[46px] cursor-pointer items-center justify-center rounded-2xl border-b-4 border-[#E0683A] bg-[#FF8A5B] px-4 py-2 text-sm font-extrabold text-[#3B1F0F] shadow-[0_8px_18px_-10px_rgba(224,104,58,0.9)] transition-[transform,filter] duration-150 hover:-translate-y-0.5 hover:brightness-105 active:translate-y-[2px] active:border-b-2 focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-[#C2410C] sm:inline-flex"
            >
              Mulai Bermain
            </button>
          )}

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Tutup menu navigasi' : 'Buka menu navigasi'}
            className="inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-2xl border-2 border-white bg-white/80 text-[#264260] shadow-[0_3px_0_#D5EAF5] transition-transform active:translate-y-[2px] active:shadow-none focus-visible:outline-3 focus-visible:outline-[#0E7490] md:hidden"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Compact mobile drawer */}
      {mobileOpen && (
        <div className="border-t-2 border-white/80 bg-[#F4FBFF] px-4 py-3 md:hidden">
          <div className="mx-auto grid max-w-md gap-1.5">
            {NAV_ITEMS.map((item) => {
              const isActive = activeView === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleNav(item.id)}
                  className={`min-h-[48px] cursor-pointer rounded-2xl px-4 text-left text-sm font-extrabold transition-colors ${
                    isActive
                      ? 'bg-[#0E7490] text-white shadow-[0_3px_0_#0A5C74]'
                      : 'bg-white/80 text-[#3B5874] hover:bg-white hover:text-[#0E7490]'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
            {!compact && (
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onStartPlay();
                }}
                className="mt-1 min-h-[48px] cursor-pointer rounded-2xl border-b-4 border-[#E0683A] bg-[#FF8A5B] px-4 py-2.5 text-sm font-extrabold text-[#3B1F0F] active:translate-y-[2px] active:border-b-2"
              >
                Mulai Bermain
              </button>
            )}
          </div>
        </div>
      )}
    </header>
  );
}
