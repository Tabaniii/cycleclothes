'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { ProductInfo, ConditionBadge } from '../ProductInfo';

const examples = [
  {
    title: 'Jaket Denim Vintage',
    size: 'L',
    price: 125000,
    condition: 'like_new',
    category: 'Jaket',
    photo: 0,
  },
  { title: 'Sweater Rajut Cream', size: 'M', price: 0, condition: 'good', category: 'Sweater', photo: 1 },
  { title: 'Jaket Utility Olive', size: 'XL', price: 95000, condition: 'good', category: 'Jaket', photo: 2 },
  {
    title: 'Kemeja Oxford Garis',
    size: 'M',
    price: 75000,
    condition: 'like_new',
    category: 'Kemeja',
    photo: 3,
  },
];

export function Collection() {
  const [filter, setFilter] = useState('Semua');
  const visible = examples.filter(
    (item) => filter === 'Semua' || item.category === filter || (filter === 'Gratis Donasi' && !item.price),
  );

  return (
    <section className="py-8 lg:py-10">
      <div className="flex items-center justify-between gap-2">
        <h2 className="section-title">Pilihan Preloved</h2>
        <Link
          href="/preloved"
          className="flex items-center gap-2 text-xs sm:text-sm font-bold text-brand-green hover:underline"
        >
          Lihat Semua <ArrowRight size={17} />
        </Link>
      </div>
      <div className="flex gap-2 my-5 overflow-x-auto [scrollbar-width:none] py-1 px-1 -mx-1">
        {['Semua', 'Jaket', 'Sweater', 'Kemeja', 'Gratis Donasi'].map((name) => (
          <button
            key={name}
            className="pill max-sm:px-2 max-sm:text-[11px]"
            aria-pressed={filter === name}
            onClick={() => setFilter(name)}
          >
            {name}
          </button>
        ))}
      </div>
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-5">
        {visible.map((item) => (
          <article key={item.title}>
            <div className="relative aspect-square overflow-hidden rounded-2xl bg-stone-200">
              <Image
                fill
                src={`/home/style-${item.photo}.webp`}
                unoptimized
                alt={item.title}
                className="object-cover motion-safe:transition-transform duration-500 hover:scale-105"
              />
              <ConditionBadge condition={item.condition} />
            </div>
            <ProductInfo {...item} />
          </article>
        ))}
      </div>
      <p className="mt-5 text-xs text-foreground/65">
        Contoh koleksi dan angka dampak. Cek{' '}
        <Link className="underline" href="/preloved">
          katalog
        </Link>{' '}
        untuk ketersediaan saat ini.
      </p>
    </section>
  );
}
