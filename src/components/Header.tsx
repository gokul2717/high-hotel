import { useState } from 'react';
import { Lock, Menu, Receipt, ShieldCheck, X } from 'lucide-react';
import { PageRoute } from '../types/menu';

interface HeaderProps {
  activePage: PageRoute;
  cartCount: number;
  isAdmin: boolean;
  isSignedIn: boolean;
  onNavigate: (page: PageRoute, scrollToBilling?: boolean) => void;
  onOpenAdminModal: () => void;
}

const NAV_ITEMS: { id: PageRoute; label: string }[] = [
  { id: 'home', label: 'Home' },
  { id: 'breakfast', label: 'Breakfast' },
  { id: 'lunch', label: 'Lunch' },
  { id: 'dinner', label: 'Dinner' },
];

export function Header({
  activePage,
  cartCount,
  isAdmin,
  isSignedIn,
  onNavigate,
  onOpenAdminModal,
}: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleLinkClick = (page: PageRoute) => {
    setMobileMenuOpen(false);
    onNavigate(page);
  };

  return (
    <header className="no-print sticky top-0 z-30 min-h-[72px] header-gradient text-white shadow-sm flex flex-col justify-center">
      <div className="max-w-7xl mx-auto w-full px-4 lg:px-6 py-2 flex items-center justify-between gap-4 lg:gap-8">
        <a
          href="#home"
          onClick={(e) => {
            e.preventDefault();
            handleLinkClick('home');
          }}
          className="flex items-center gap-2 shrink-0 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white rounded"
        >
          <svg width="36" height="36" viewBox="0 0 36 36" fill="none" aria-hidden="true">
            <circle cx="18" cy="18" r="17" fill="#FFF8EC" fillOpacity="0.18" stroke="#FFF8EC" strokeWidth="1.5" />
            <path
              d="M23 11C23 11 21 15 16 19C12 22.2 11 25 11 25C11 25 14.5 24.5 18.5 21.5C22.5 18.5 24.5 14 23 11Z"
              fill="#FFF8EC"
            />
            <path d="M23 11C23.5 9.5 25 8.5 26 8.5" stroke="#FFF8EC" strokeWidth="1.8" strokeLinecap="round" />
          </svg>
          <span className="font-headline text-[26px] leading-8 font-bold text-white tracking-tight">
            Spice Route
          </span>
        </a>

        <nav aria-label="Primary navigation" className="hidden md:flex items-center gap-6">
          {NAV_ITEMS.map((item) => {
            const isActive = activePage === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                aria-current={isActive ? 'page' : undefined}
                onClick={(e) => {
                  e.preventDefault();
                  handleLinkClick(item.id);
                }}
                className={`font-label text-[14px] leading-5 font-semibold text-white py-1 whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white rounded-sm ${
                  isActive ? 'border-b-2 border-white' : 'hover:underline opacity-95 hover:opacity-100'
                }`}
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => {
              setMobileMenuOpen(false);
              onOpenAdminModal();
            }}
            aria-label={isAdmin ? 'Manage Admin session' : 'Admin Login'}
            className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full font-label text-[14px] leading-5 font-semibold transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white ${
              isAdmin
                ? 'bg-[#A34E14] text-white hover:bg-[#8C400F]'
                : 'border border-white/60 text-white hover:bg-white/15'
            }`}
          >
            {isAdmin ? (
              <>
                <ShieldCheck className="w-4 h-4" aria-hidden="true" />
                <span>Admin Active</span>
              </>
            ) : (
              <>
                <Lock className="w-3.5 h-3.5" aria-hidden="true" />
                <span>{isSignedIn ? 'Account' : 'Admin Login'}</span>
              </>
            )}
          </button>

          <button
            type="button"
            onClick={() => {
              setMobileMenuOpen(false);
              onNavigate(activePage === 'home' ? 'breakfast' : activePage, true);
            }}
            aria-label="View current bill"
            className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-white text-[#1B5E43] font-label text-[14px] leading-5 font-semibold hover:bg-[#E9F0EC] transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
          >
            <Receipt className="w-4 h-4" aria-hidden="true" />
            <span>Bill</span>
            <span className="inline-flex items-center justify-center min-w-[20px] h-5 px-1.5 rounded-full bg-[#1B5E43] text-white font-label text-[12px] leading-4 font-semibold tabular-nums">
              {cartCount}
            </span>
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label="Toggle navigation menu"
            aria-expanded={mobileMenuOpen}
            className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded text-white hover:bg-white/15 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
          >
            {mobileMenuOpen ? (
              <X className="w-5 h-5" aria-hidden="true" />
            ) : (
              <Menu className="w-5 h-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <div className="md:hidden bg-[#12402D] text-white px-4 py-4 border-t border-white/20">
          <nav aria-label="Mobile navigation" className="flex flex-col gap-2">
            {NAV_ITEMS.map((item) => {
              const isActive = activePage === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  aria-current={isActive ? 'page' : undefined}
                  onClick={(e) => {
                    e.preventDefault();
                    handleLinkClick(item.id);
                  }}
                  className={`font-label text-[14px] leading-5 font-semibold py-2 px-2 rounded ${
                    isActive ? 'bg-white/15 text-white' : 'text-white/90 hover:bg-white/10'
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
          </nav>
        </div>
      )}
    </header>
  );
}
