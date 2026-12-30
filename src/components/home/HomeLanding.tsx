import Link from 'next/link';
import { DonationSteps } from '../DonationSteps';
import { ArrowRight } from 'lucide-react';
import type { DonationWishlist } from '@/types/database';
import { HeroSection } from './HeroSection';
import { HomeSearch } from './HomeSearch';
import { DropoffMapLoader } from './DropoffMapLoader';
import { Collection } from './Collection';

export function HomeLanding({ campaigns }: { campaigns: DonationWishlist[] }) {
  return (
    <div className="bg-brand-cream text-foreground">
      <div className="wrap-site pt-4 lg:pt-7 pb-14">
        <HeroSection />
        <Collection />
        <DonationSteps />
        <section className="mt-12 grid md:grid-cols-2 items-center gap-8 lg:gap-16">
          <div>
            <h2 className="section-title">Salurkan Pakaianmu</h2>
            <p className="mt-3 mb-5 text-sm leading-relaxed">
              Cuci dan kemas pakaian yang masih layak pakai. Cari kebutuhan donasi atau hubungi yayasan untuk
              memastikan lokasi drop-off.
            </p>
            <HomeSearch />
            {campaigns.map((item) => (
              <Link
                key={item.id}
                href={`/donasi/${item.id}`}
                className="flex items-center justify-between border-b border-brand-green/15 py-4 gap-3 text-brand-green hover:underline"
              >
                <span>
                  <strong>{item.title}</strong>
                  <span className="block text-sm mt-1">
                    Terkumpul {item.fulfilled_items} dari {item.target_items} pakaian
                  </span>
                </span>
                <ArrowRight size={18} />
              </Link>
            ))}
            <Link className="pill mt-6" href="/donasi">
              Lihat Semua Donasi
            </Link>
          </div>
          <div className="relative isolate h-[22rem] rounded-2xl overflow-hidden">
            <DropoffMapLoader />
          </div>
        </section>
      </div>
    </div>
  );
}
