import { User } from 'firebase/auth';
import { LogIn, LogOut, ShieldCheck, ShieldAlert, X } from 'lucide-react';
import { useEffect } from 'react';
import { BOOTSTRAPPED_ADMIN_EMAIL } from '../firebase';

interface AdminLoginModalProps {
  isOpen: boolean;
  user: User | null;
  isAdmin: boolean;
  authLoading: boolean;
  authError: string | null;
  onClose: () => void;
  onSignIn: () => void;
  onSignOut: () => void;
}

export function AdminLoginModal({
  isOpen,
  user,
  isAdmin,
  authLoading,
  authError,
  onClose,
  onSignIn,
  onSignOut,
}: AdminLoginModalProps) {
  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="no-print fixed inset-0 z-50 bg-[#14241D]/70 flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="admin-login-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="bg-white border border-[#D8E4DD] rounded-xl max-w-md w-full p-6 flex flex-col gap-4 shadow-lg">
        <header className="flex items-center justify-between pb-3 border-b border-[#D8E4DD]">
          <div className="flex items-center gap-2">
            <ShieldCheck className="w-5 h-5 text-[#1B5E43]" aria-hidden="true" />
            <h2 id="admin-login-title" className="font-headline text-[26px] leading-8 font-bold text-[#14241D]">
              Admin Access
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close admin login modal"
            className="w-8 h-8 rounded flex items-center justify-center text-[#52665C] hover:bg-[#E9F0EC] cursor-pointer"
          >
            <X className="w-4 h-4" aria-hidden="true" />
          </button>
        </header>

        {!user ? (
          <div className="flex flex-col gap-4">
            <p className="font-body text-[14px] leading-5 text-[#52665C]">
              Sign in with your authorized Spice Route Admin Google account to add new dishes, remove menu items, and generate GST bills.
            </p>
            <div className="bg-[#F5F8F6] border border-[#D8E4DD] rounded-lg p-3 flex flex-col gap-1">
              <span className="font-label text-[12px] font-semibold text-[#52665C]">
                Authorized Admin Account
              </span>
              <span className="font-body text-[14px] font-medium text-[#14241D]">
                {BOOTSTRAPPED_ADMIN_EMAIL}
              </span>
            </div>

            {authError && (
              <p className="font-body text-[13px] text-[#B91C1C] bg-[#B91C1C]/10 border border-[#B91C1C]/30 rounded px-3 py-2">
                {authError}
              </p>
            )}

            <button
              type="button"
              disabled={authLoading}
              onClick={onSignIn}
              className="w-full inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded bg-[#1B5E43] text-white font-label text-[14px] font-semibold hover:bg-[#12402D] transition-colors duration-150 disabled:opacity-60 cursor-pointer"
            >
              <LogIn className="w-4 h-4" aria-hidden="true" />
              <span>{authLoading ? 'Signing in...' : 'Sign in with Google'}</span>
            </button>
          </div>
        ) : isAdmin ? (
          <div className="flex flex-col gap-4">
            <div className="bg-[#E9F0EC] border border-[#D8E4DD] rounded-lg p-4 flex items-start gap-3">
              <ShieldCheck className="w-5 h-5 text-[#1B5E43] shrink-0 mt-0.5" aria-hidden="true" />
              <div className="flex flex-col gap-1 min-w-0">
                <span className="font-label text-[14px] font-semibold text-[#1B5E43]">
                  Admin Session Active
                </span>
                <span className="font-body text-[14px] text-[#14241D] truncate">
                  {user.email}
                </span>
                <span className="font-body text-[13px] text-[#52665C]">
                  You have full access to add dishes, remove dishes, and generate GST bills.
                </span>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={onClose}
                className="flex-1 py-2.5 px-4 rounded bg-[#1B5E43] text-white font-label text-[14px] font-semibold hover:bg-[#12402D] transition-colors cursor-pointer"
              >
                Continue Working
              </button>
              <button
                type="button"
                disabled={authLoading}
                onClick={onSignOut}
                className="inline-flex items-center justify-center gap-1.5 py-2.5 px-4 rounded border border-[#B91C1C] text-[#B91C1C] font-label text-[14px] font-semibold hover:bg-[#B91C1C]/10 transition-colors cursor-pointer"
              >
                <LogOut className="w-4 h-4" aria-hidden="true" />
                <span>Sign Out</span>
              </button>
            </div>
          </div>
        ) : (
          <div className="flex flex-col gap-4">
            <div className="bg-[#B91C1C]/10 border border-[#B91C1C]/30 rounded-lg p-4 flex items-start gap-3">
              <ShieldAlert className="w-5 h-5 text-[#B91C1C] shrink-0 mt-0.5" aria-hidden="true" />
              <div className="flex flex-col gap-1 min-w-0">
                <span className="font-label text-[14px] font-semibold text-[#B91C1C]">
                  Not Authorized as Admin
                </span>
                <span className="font-body text-[14px] text-[#14241D] truncate">
                  Signed in as {user.email}
                </span>
                <span className="font-body text-[13px] text-[#52665C]">
                  Only the authorized hotel admin ({BOOTSTRAPPED_ADMIN_EMAIL}) can add, remove, or generate bills.
                </span>
              </div>
            </div>

            <button
              type="button"
              disabled={authLoading}
              onClick={onSignOut}
              className="w-full inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded border border-[#14241D] text-[#14241D] font-label text-[14px] font-semibold hover:bg-[#E9F0EC] transition-colors cursor-pointer"
            >
              <LogOut className="w-4 h-4" aria-hidden="true" />
              <span>Sign Out &amp; Switch Account</span>
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
