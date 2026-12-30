'use client';

import Link from 'next/link';
import { Wordmark } from './Wordmark';
import { CONTACT_EMAIL } from '@/data/contact';

const LINK_CLASS =
  'w-fit text-sm text-brand-cream/85 transition-colors hover:text-brand-cream hover:underline underline-offset-4 decoration-brand-light-green';

const NAV_COLUMNS = [
  {
    title: 'Jelajah',
    links: [
      { label: 'Donasi', href: '/donasi' },
      { label: 'Preloved', href: '/preloved' },
      { label: 'Instagram', href: 'https://www.instagram.com/cycleclothes.id/' },
      { label: 'LinkedIn', href: 'https://www.linkedin.com/company/cycleclothes.id/' },
    ],
  },
  {
    title: 'Perusahaan',
    links: [
      { label: 'Tentang Kami', href: '/about' },
      { label: 'Beranda', href: '/' },
      { label: 'Email', href: `mailto:${CONTACT_EMAIL}` },
    ],
  },
  {
    title: 'Bantuan',
    links: [
      { label: 'Panduan Donasi', href: '/donasi' },
      { label: 'Kontak', href: '/about#contact' },
      { label: 'Daftar Yayasan', href: '/yayasan/daftar' },
    ],
  },
];

function FooterLink({ href, label }) {
  const isExternal = href.startsWith('http') || href.startsWith('mailto:');

  if (isExternal) {
    return (
      <a
        href={href}
        className={LINK_CLASS}
        target={href.startsWith('http') ? '_blank' : undefined}
        rel={href.startsWith('http') ? 'noreferrer' : undefined}
      >
        {label}
      </a>
    );
  }

  return (
    <Link href={href} className={LINK_CLASS}>
      {label}
    </Link>
  );
}

function BackToTop() {
  function handleClick() {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  return (
    <button
      type="button"
      onClick={handleClick}
      className="w-fit text-sm text-brand-cream/85 transition-colors hover:text-brand-cream hover:underline underline-offset-4 decoration-brand-light-green"
    >
      Kembali ke atas ↑
    </button>
  );
}

export default function Footer() {
  return (
    <footer className="bg-brand-green text-brand-cream">
      <div className="wrap-site py-10">
        <div className="flex flex-col gap-8 lg:flex-row lg:justify-between">
          <div>
            <Link href="/" className="block w-fit">
              <Wordmark />
            </Link>
            <p className="mt-3 text-sm text-brand-cream/80">Semua berawal dari lemarimu.</p>
          </div>
          <div className="grid grid-cols-2 gap-8 md:grid-cols-3 lg:gap-20">
            {NAV_COLUMNS.map((column) => (
              <nav key={column.title} className="flex flex-col gap-2.5 md:gap-3">
                <h3 className="text-sm font-bold  text-brand-cream">{column.title}</h3>
                {column.links.map((link) => (
                  <FooterLink key={link.label} {...link} />
                ))}
              </nav>
            ))}
          </div>
        </div>

        <div className="mt-8 flex flex-wrap gap-3 justify-between border-t border-brand-cream/20 pt-5">
          <p className="text-sm text-brand-cream/70">© {new Date().getFullYear()} CycleClothes</p>
          <BackToTop />
        </div>
      </div>
    </footer>
  );
}
