import { LogIn, LogOut, Inbox } from 'lucide-react';
import type { User } from 'firebase/auth';
import type { PageRoute } from './Navbar';

interface FooterProps {
  onNavigate: (page: PageRoute) => void;
  onInquire: () => void;
  user: User | null;
  isAdmin: boolean;
  onSignIn: () => void;
  onSignOut: () => void;
  onOpenInquiries: () => void;
}

export function Footer({
  onNavigate,
  onInquire,
  user,
  isAdmin,
  onSignIn,
  onSignOut,
  onOpenInquiries,
}: FooterProps) {
  return (
    <footer className="border-t border-[#26262E] bg-[#0B0B0D]">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 py-12 flex flex-col gap-10 md:flex-row md:items-end md:justify-between">
        <div className="space-y-3">
          <div className="font-display text-2xl font-extrabold tracking-tight text-[#F5F5F2]">
            Mak<span className="text-[#F6C90E]">X</span> CRUNCH
          </div>
          <p className="text-sm text-[#A8A8B3]">
            No Guilt. All Power. · Flavoured Roasted Makhana · Product of India
          </p>
          <p className="text-xs text-[#A8A8B3]/75">
            © {new Date().getFullYear()} MakX CRUNCH. Brand showcase website.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row sm:items-center gap-6 text-sm">
          <div className="flex items-center gap-6 text-[#A8A8B3]">
            <button
              type="button"
              onClick={() => onNavigate('home')}
              className="hover:text-[#F5F5F2] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              Home
            </button>
            <button
              type="button"
              onClick={() => onNavigate('flavours')}
              className="hover:text-[#F5F5F2] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              Flavours
            </button>
            <button
              type="button"
              onClick={() => onNavigate('story')}
              className="hover:text-[#F5F5F2] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              Story Gallery
            </button>
            <button
              type="button"
              onClick={onInquire}
              className="hover:text-[#F5F5F2] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              Inquire
            </button>
          </div>

          <div className="h-4 w-px bg-[#26262E] hidden sm:block" aria-hidden="true" />

          <div className="flex items-center gap-4">
            {isAdmin && (
              <button
                type="button"
                onClick={onOpenInquiries}
                className="inline-flex items-center gap-1.5 text-xs font-medium text-[#F6C90E] hover:text-[#FFDA3D] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <Inbox className="w-3.5 h-3.5" />
                Inquiries
              </button>
            )}

            {user ? (
              <button
                type="button"
                onClick={onSignOut}
                className="inline-flex items-center gap-1.5 text-xs font-medium text-[#A8A8B3] hover:text-[#F5F5F2] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                title={user.email || 'Signed in'}
              >
                <LogOut className="w-3.5 h-3.5" />
                Sign Out
              </button>
            ) : (
              <button
                type="button"
                onClick={onSignIn}
                className="inline-flex items-center gap-1.5 text-xs font-medium text-[#A8A8B3] hover:text-[#F5F5F2] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <LogIn className="w-3.5 h-3.5" />
                Owner Sign In
              </button>
            )}
          </div>
        </div>
      </div>
    </footer>
  );
}
