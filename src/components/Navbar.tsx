import { useState } from 'react';
import { Menu, X } from 'lucide-react';

export type PageRoute = 'home' | 'flavours' | 'story';

interface NavbarProps {
  activePage: PageRoute;
  onNavigate: (page: PageRoute) => void;
  onInquire: () => void;
}

const NAV_ITEMS: { id: PageRoute; label: string }[] = [
  { id: 'home', label: 'Home' },
  { id: 'flavours', label: 'Flavours' },
  { id: 'story', label: 'Story Gallery' },
];

export function Navbar({ activePage, onNavigate, onInquire }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleLinkClick = (page: PageRoute) => {
    setMobileOpen(false);
    onNavigate(page);
  };

  const handleInquireClick = () => {
    setMobileOpen(false);
    onInquire();
  };

  return (
    <header className="sticky top-0 z-40 w-full bg-[#0B0B0D]/92 backdrop-blur-md border-b border-[#26262E]">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Single-element brand wordmark */}
        <button
          type="button"
          onClick={() => handleLinkClick('home')}
          className="font-display text-2xl sm:text-[1.75rem] font-extrabold tracking-tight text-[#F5F5F2] hover:text-[#F6C90E] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          aria-label="MakX CRUNCH Home"
        >
          Mak<span className="text-[#F6C90E]">X</span> CRUNCH
        </button>

        {/* Zone 2: Clean single-line navigation links */}
        <nav
          className="hidden md:flex items-center gap-8"
          aria-label="Primary navigation"
        >
          {NAV_ITEMS.map((item) => {
            const active = activePage === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleLinkClick(item.id)}
                className={`relative py-2 text-sm font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  active
                    ? 'text-[#F6C90E]'
                    : 'text-[#A8A8B3] hover:text-[#F5F5F2]'
                }`}
              >
                {item.label}
                <span
                  aria-hidden="true"
                  className={`absolute left-0 right-0 bottom-0 h-[2px] bg-[#F6C90E] transition-opacity duration-200 ${
                    active ? 'opacity-100' : 'opacity-0'
                  }`}
                />
              </button>
            );
          })}
        </nav>

        {/* Zone 3: Single primary action */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={handleInquireClick}
            className="hidden sm:inline-flex items-center justify-center px-5 py-2 text-sm font-semibold text-[#0B0B0D] bg-[#F6C90E] hover:bg-[#FFDA3D] rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            Inquire
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-lg text-[#F5F5F2] hover:bg-[#1C1C22] transition-colors cursor-pointer"
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile navigation drawer */}
      {mobileOpen && (
        <nav
          className="md:hidden border-t border-[#26262E] bg-[#0B0B0D] px-5 py-4 flex flex-col gap-1"
          aria-label="Mobile navigation"
        >
          {NAV_ITEMS.map((item) => {
            const active = activePage === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleLinkClick(item.id)}
                className={`w-full text-left px-3 py-3 rounded-lg text-base font-medium transition-colors cursor-pointer ${
                  active
                    ? 'bg-[#1C1C22] text-[#F6C90E]'
                    : 'text-[#F5F5F2] hover:bg-[#141418]'
                }`}
              >
                {item.label}
              </button>
            );
          })}
          <button
            type="button"
            onClick={handleInquireClick}
            className="mt-2 w-full px-5 py-3 text-sm font-semibold text-[#0B0B0D] bg-[#F6C90E] hover:bg-[#FFDA3D] rounded-lg transition-colors cursor-pointer"
          >
            Inquire
          </button>
        </nav>
      )}
    </header>
  );
}
