import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { DonationSteps } from '../DonationSteps';
import type { DonationWishlist } from '@/types/database';
import { HeroSection } from './HeroSection';
import { HomeSearch } from './HomeSearch';
import { Collection } from './Collection';

export function HomeLanding({ campaigns }: { campaigns: DonationWishlist[] }) {
  return (
    <div className="bg-brand-cream text-foreground">
      <div className="wrap-site pt-4 lg:pt-7 pb-14">
        <HeroSection />
        <Collection />
        <DonationSteps />
        <section aria-labelledby="donation-title" className="mt-6 lg:mt-8">
          <div className="grid grid-cols-1 overflow-hidden rounded-3xl bg-brand-green text-brand-cream md:grid-cols-[55%_45%]">
            <div className="min-w-0 self-center px-5 py-7 sm:p-9 lg:p-12 xl:p-14">
              <h2 id="donation-title" className="text-2xl font-extrabold tracking-[-0.04em] sm:text-3xl lg:text-4xl">
                Salurkan Pakaianmu
              </h2>
              <p className="mt-3 max-w-md text-sm leading-relaxed text-brand-cream/85 lg:text-base">
                Cari tahu pakaian apa yang dibutuhkan. Hubungi yayasan untuk memilih cara kirim atau lokasi drop-off.
              </p>
              <HomeSearch />
              <Link href="/donasi" className="group mt-5 inline-flex items-center gap-2 rounded-sm text-sm font-bold hover:underline underline-offset-4 focus-visible:outline-white">
                Lihat Semua Donasi
                <ArrowRight size={17} className="motion-safe:transition-transform group-hover:translate-x-1" />
              </Link>
            </div>
            <div className="relative order-first aspect-[2/1] md:order-last md:aspect-auto">
              <Image
                src="/home/hero-package.jpg"
                alt="Pakaian bersih yang sudah dilipat dan diikat untuk disumbangkan"
                fill
                sizes="(min-width: 768px) 42vw, 92vw"
                className="object-cover"
              />
            </div>
          </div>
          {campaigns.length > 0 && (
            <div className="mt-6 grid gap-5 md:grid-cols-3 md:gap-8">
              {campaigns.map((item) => (
                <Link key={item.id} href={`/donasi/${item.id}`} className="group flex min-w-0 flex-col text-brand-green">
                  <span className="mb-2 flex items-start justify-between gap-3 font-bold">
                    <span className="line-clamp-2 break-words group-hover:underline">{item.title}</span>
                    <ArrowRight size={18} className="mt-1 shrink-0" />
                  </span>
                  <span className="mt-auto text-sm">Terkumpul {item.fulfilled_items} dari {item.target_items} pakaian</span>
                  <progress aria-label={item.title} max={Math.max(1, item.target_items)} value={item.fulfilled_items}
                    className="mt-2 h-1.5 w-full overflow-hidden rounded-full accent-brand-green [&::-webkit-progress-bar]:bg-brand-green/10 [&::-webkit-progress-value]:bg-brand-green" />
                </Link>
              ))}
            </div>
          )}
        </section>
      </div>
    </div>
  );
}
