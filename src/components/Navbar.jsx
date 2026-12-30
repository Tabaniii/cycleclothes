'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu, Search, UserRound, Heart, MessageCircle } from 'lucide-react';
import { Wordmark } from './Wordmark';
import { supabase } from '@/lib/supabase';
import { useOptionalWishlist } from '@/components/WishlistProvider';

const NAV_LINKS = [
  { label: 'Beranda', href: '/' },
  { label: 'Donasi', href: '/donasi' },
  { label: 'Preloved', href: '/preloved' },
  { label: 'Tentang Kami', href: '/about' },
];

function UserIcon({ className = 'h-6 w-6' }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 -960 960 960"
      className={className}
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M480-480q-66 0-113-47t-47-113q0-66 47-113t113-47q66 0 113 47t47 113q0 66-47 113t-113 47ZM160-160v-112q0-34 17.5-62.5T224-378q62-31 126-46.5T480-440q66 0 130 15.5T736-378q29 15 46.5 43.5T800-272v112H160Z" />
    </svg>
  );
}

function ChatIcon({ className = 'h-6 w-6' }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      className={className}
      aria-hidden="true"
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M4.5 6.75A2.25 2.25 0 0 1 6.75 4.5h10.5A2.25 2.25 0 0 1 19.5 6.75v6A2.25 2.25 0 0 1 17.25 15H12l-4.5 3.75V15H6.75A2.25 2.25 0 0 1 4.5 12.75v-6Z"
      />
    </svg>
  );
}

function HeartIcon({ className = 'h-6 w-6' }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 -960 960 960"
      className={className}
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="m480-173.85-30.31-27.38q-97.92-89.46-162-153.15-64.07-63.7-101.15-112.35-37.08-48.65-51.81-88.04Q120-594.15 120-634q0-76.31 51.85-128.15Q223.69-814 300-814q52.77 0 99 27t81 78.54Q514.77-760 561-787q46.23-27 99-27 76.31 0 128.15 51.85Q840-710.31 840-634q0 39.85-14.73 79.23-14.73 39.39-51.81 88.04-37.08 48.65-100.77 112.35Q609-290.69 510.31-201.23L480-173.85Z" />
    </svg>
  );
}

function BagIcon({ className = 'h-6 w-6' }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 -960 960 960"
      className={className}
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M264.62-120q-27.62 0-46.12-18.5Q200-157 200-184.62v-430.76q0-27.62 18.5-46.12Q237-680 264.62-680H340v-20q0-58.31 40.85-99.15Q421.69-840 480-840t99.15 40.85Q620-758.31 620-700v20h75.38q27.62 0 46.12 18.5Q760-643 760-615.38v430.76q0 27.62-18.5 46.12Q723-120 695.38-120H264.62ZM380-680h200v-20q0-42.23-28.88-71.12Q522.23-800 480-800q-42.23 0-71.12 28.88Q380-742.23 380-700v20Z" />
    </svg>
  );
}

function DonateIcon({ className = 'h-6 w-6' }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      className={className}
      aria-hidden="true"
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M12 21s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 11c0 5.6-7 10-7 10Z"
      />
    </svg>
  );
}

function PhoneIcon({ className = 'h-6 w-6' }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      className={className}
      aria-hidden="true"
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M6.6 4.8h2.3l1.1 2.8-1.5 1.5a12.6 12.6 0 0 0 5.4 5.4l1.5-1.5 2.8 1.1v2.3c0 .7-.5 1.3-1.2 1.4A15.2 15.2 0 0 1 5.2 6c.1-.7.7-1.2 1.4-1.2Z"
      />
    </svg>
  );
}

function CloseIcon({ className = 'h-6 w-6' }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      className={className}
      aria-hidden="true"
    >
      <path strokeLinecap="round" d="M6 6l12 12M18 6 6 18" />
    </svg>
  );
}

function ChevronIcon({ className = 'h-4 w-4' }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      className={className}
      aria-hidden="true"
    >
      <path strokeLinecap="round" strokeLinejoin="round" d="M9 6l6 6-6 6" />
    </svg>
  );
}

function isActivePath(pathname, href) {
  if (href === '/') return pathname === '/';
  return pathname === href || pathname.startsWith(`${href}/`);
}

function QuickAction({ href, label, icon, onClick }) {
  const className =
    'flex flex-col items-center justify-center gap-2 px-2 py-4 text-brand-green bg-brand-light-green/30 hover:bg-brand-light-green/50 transition-colors';

  const content = (
    <>
      {icon}
      <span className="text-xs font-semibold">{label}</span>
    </>
  );

  if (!href) {
    return (
      <button type="button" onClick={onClick} className={className}>
        {content}
      </button>
    );
  }

  return (
    <Link href={href} onClick={onClick} className={className}>
      {content}
    </Link>
  );
}

function MobileDrawer({ open, onClose, pathname, loggedIn }) {
  useEffect(() => {
    if (!open) return undefined;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    function handleKeyDown(event) {
      if (event.key === 'Escape') onClose();
    }

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [open, onClose]);

  return (
    <div
      className={`fixed inset-0 z-[60] md:hidden ${open ? '' : 'invisible pointer-events-none'}`}
      aria-hidden={!open}
      inert={!open}
    >
      <button
        type="button"
        aria-label="Tutup menu"
        onClick={onClose}
        className={`absolute inset-0 bg-brand-green/40 transition-opacity duration-300 ${open ? 'opacity-100' : 'opacity-0'}`}
      />

      <aside
        role="dialog"
        aria-modal="true"
        aria-label="Menu"
        className={`absolute inset-y-0 right-0 flex w-[min(100%,22.5rem)] flex-col bg-brand-cream shadow-2xl transition-transform duration-300 ease-out motion-reduce:transition-none ${
          open ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        <div className="flex items-center justify-between px-5 py-4 border-b border-brand-green/15">
          <Link href="/" onClick={onClose} aria-label="Cycle Clothes" className="text-brand-green">
            <Wordmark />
          </Link>
          <button
            type="button"
            aria-label="Tutup menu"
            onClick={onClose}
            className="text-brand-green hover:opacity-70"
          >
            <CloseIcon />
          </button>
        </div>

        {loggedIn ? (
          <>
            <div className="grid grid-cols-3 divide-x divide-brand-green/15 border-b border-brand-green/15">
              <QuickAction
                href="/dashboard"
                label="Akun"
                onClick={onClose}
                icon={<UserIcon className="h-6 w-6" />}
              />
              <QuickAction
                href="/wishlist"
                label="Wishlist"
                onClick={onClose}
                icon={<HeartIcon className="h-6 w-6" />}
              />
              <QuickAction
                href="/chat"
                label="Chat"
                onClick={onClose}
                icon={<ChatIcon className="h-6 w-6" />}
              />
            </div>
            <div className="grid grid-cols-3 divide-x divide-brand-green/15 border-b border-brand-green/15">
              <QuickAction
                href="/donasi"
                label="Donasi"
                onClick={onClose}
                icon={<DonateIcon className="h-6 w-6" />}
              />
              <QuickAction
                href="/preloved"
                label="Preloved"
                onClick={onClose}
                icon={<BagIcon className="h-6 w-6" />}
              />
              <QuickAction
                href="/about#contact"
                label="Kontak"
                onClick={onClose}
                icon={<PhoneIcon className="h-6 w-6" />}
              />
            </div>
          </>
        ) : (
          <>
            <div className="border-b border-brand-green/15 bg-brand-green/5 p-4 text-center">
              <p className="text-xs font-medium text-brand-green/80">
                Masuk untuk simpan wishlist, chat, dan bertransaksi pakaian.
              </p>
              <Link
                href="/login"
                onClick={onClose}
                className="mt-3 inline-flex w-full items-center justify-center rounded-full bg-brand-green py-2 text-xs font-bold text-brand-cream transition hover:bg-brand-green/90"
              >
                Masuk / Daftar
              </Link>
            </div>
            <div className="grid grid-cols-3 divide-x divide-brand-green/15 border-b border-brand-green/15">
              <QuickAction
                href="/donasi"
                label="Donasi"
                onClick={onClose}
                icon={<DonateIcon className="h-6 w-6" />}
              />
              <QuickAction
                href="/preloved"
                label="Preloved"
                onClick={onClose}
                icon={<BagIcon className="h-6 w-6" />}
              />
              <QuickAction
                href="/about#contact"
                label="Kontak"
                onClick={onClose}
                icon={<PhoneIcon className="h-6 w-6" />}
              />
            </div>
          </>
        )}

        <nav className="flex-1 overflow-y-auto">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={onClose}
              aria-current={isActivePath(pathname, link.href) ? 'page' : undefined}
              className="flex items-center justify-between px-5 py-4 text-base font-bold text-brand-green border-b border-brand-green/10 hover:bg-brand-light-green/25"
            >
              {link.label}
              <ChevronIcon className="h-4 w-4 text-brand-green/70" />
            </Link>
          ))}
        </nav>

        <p className="px-5 py-4 text-xs text-brand-green/70 pb-[max(1rem,env(safe-area-inset-bottom))]">
          Semua berawal dari lemarimu.
        </p>
      </aside>
    </div>
  );
}

export default function Navbar() {
  const pathname = usePathname();
  const wishlist = useOptionalWishlist();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [loggedIn, setLoggedIn] = useState(false);

  useEffect(() => {
    supabase.auth.getSession().then(({ data }) => setLoggedIn(Boolean(data.session)));
    const { data } = supabase.auth.onAuthStateChange((_event, session) => {
      setLoggedIn(Boolean(session));
    });
    return () => data.subscription.unsubscribe();
  }, []);

  return (
    <>
      <header className="sticky top-0 z-50 bg-brand-cream border-b border-brand-green/10 text-brand-green">
        <div className="wrap-site flex h-16 md:h-20 items-center justify-between gap-3">
          <Link href="/">
            <Wordmark />
          </Link>
          <nav className="hidden md:flex gap-5 xl:gap-9 text-sm font-semibold">
            {NAV_LINKS.map(({ href, label }) => (
              <Link
                key={href}
                href={href}
                aria-current={isActivePath(pathname, href) ? 'page' : undefined}
                className="py-2 border-b-2 border-transparent text-foreground/75 transition-colors hover:text-brand-green aria-[current=page]:text-brand-green aria-[current=page]:border-brand-green"
              >
                {label}
              </Link>
            ))}
          </nav>
          <div className="flex gap-3 sm:gap-5 items-center">
            <form
              action="/preloved"
              className="hidden lg:flex items-center gap-2 rounded-full border border-brand-green/15 bg-white/70 px-4 h-10 focus-within:border-brand-green"
            >
              <Search size={17} />
              <input
                className="outline-none w-32 xl:w-48 text-sm"
                name="q"
                aria-label="Cari pakaian"
                placeholder="Cari pakaian..."
              />
            </form>
            {loggedIn ? (
              <>
                <Link href="/chat" aria-label="Chat">
                  <MessageCircle size={21} />
                </Link>
                <Link href="/wishlist" aria-label="Wishlist" className="relative">
                  <Heart size={21} />
                  {!!wishlist?.count && (
                    <span className="absolute -top-2 -right-2 rounded-full bg-brand-green text-white text-xs px-1">
                      {Math.min(99, wishlist.count)}
                    </span>
                  )}
                </Link>
                <Link href="/dashboard" aria-label="Akun" className="hidden md:block">
                  <UserRound size={21} />
                </Link>
              </>
            ) : (
              <Link
                href="/login"
                className="flex items-center gap-2 rounded-full bg-brand-green text-white text-xs sm:text-sm font-bold px-4 sm:px-5 h-9 sm:h-10 hover:bg-[#285e47] transition-colors"
              >
                <UserRound size={17} />
                Masuk
              </Link>
            )}
            <button
              aria-label="Buka menu"
              aria-expanded={mobileOpen}
              className="md:hidden"
              onClick={() => setMobileOpen(true)}
            >
              <Menu />
            </button>
          </div>
        </div>
      </header>

      <MobileDrawer
        open={mobileOpen}
        onClose={() => setMobileOpen(false)}
        pathname={pathname}
        loggedIn={loggedIn}
      />
    </>
  );
}
