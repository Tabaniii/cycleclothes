'use client';

import { useSearchParams } from 'next/navigation';
import { Suspense, useEffect, useState } from 'react';
import Link from 'next/link';
import { PageShell } from '@/components/PageShell';
import { ListingCard } from '@/components/ListingCard';
import { Input } from '@/components/ui/input';
import { Select } from '@/components/ui/select';
import { Button } from '@/components/ui/button';
import { CLOTHING_CATEGORIES, CLOTHING_SIZES, LISTING_CONDITIONS } from '@/lib/constants';
import { useOptionalWishlist } from '@/components/WishlistProvider';
import type { Listing, Paginated } from '@/types/database';

export default function PrelovedPage() {
  return (
    <PageShell className="bg-brand-cream text-foreground">
      <Suspense fallback={<p className="wrap-site py-10">Memuat katalog...</p>}>
        <Catalog />
      </Suspense>
    </PageShell>
  );
}

function Catalog() {
  const searchParams = useSearchParams();
  const wishlist = useOptionalWishlist();
  const loggedIn = Boolean(wishlist?.userId);
  const [items, setItems] = useState<Listing[]>([]);
  const [cursor, setCursor] = useState<string | null>(null);
  const [hasMore, setHasMore] = useState(false);
  const [filters, setFilters] = useState({
    q: searchParams.get('q') || '',
    category: '',
    size: '',
    condition: '',
    location: '',
    min_price: '',
    max_price: '',
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  function reload(reset = false, criteria = filters) {
    setLoading(true);
    setError('');
    return load(reset, criteria);
  }

  async function load(reset: boolean, criteria = filters) {
    const params = new URLSearchParams({ limit: '12' });
    Object.entries(criteria).forEach(([key, value]) => {
      if (value) params.set(key, value);
    });
    if (!reset && cursor) params.set('cursor', cursor);
    try {
      const res = await fetch(`/api/listings?${params.toString()}`);
      const body = (await res.json()) as Paginated<Listing> & { error?: string };
      if (!res.ok) throw new Error(body.error || 'Gagal memuat listing.');
      setItems((prev) => (reset ? body.data : [...prev, ...body.data]));
      setCursor(body.nextCursor);
      setHasMore(body.hasMore);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Gagal memuat listing.');
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    load(true);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div className="wrap-site py-8 md:py-12">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="section-title">Katalog Preloved</h1>
          <p className="mt-2 text-brand-green/80">
            Temukan pakaian sesuai gaya dan ukuranmu. Pembayaran dalam mode uji coba.
          </p>
        </div>
        {loggedIn ? (
          <Link
            href="/preloved/new"
            className="inline-flex h-10 items-center rounded-lg bg-brand-green px-4 text-sm font-semibold text-brand-cream hover:bg-brand-green/90 transition-colors"
          >
            Jual pakaian
          </Link>
        ) : null}
      </div>
      <form
        className="mt-6"
        onSubmit={(event) => {
          event.preventDefault();
          reload(true);
        }}
      >
        <div className="flex flex-wrap gap-2 mb-4">
          {['', ...CLOTHING_CATEGORIES].map((category) => (
            <button
              type="button"
              key={category}
              className="pill capitalize"
              aria-pressed={filters.category === category}
              onClick={() => {
                const next = { ...filters, category };
                setFilters(next);
                reload(true, next);
              }}
              disabled={loading}
            >
              {category || 'Semua'}
            </button>
          ))}
        </div>
        <div className="grid grid-cols-2 gap-3 md:grid-cols-4 lg:grid-cols-7">
          <Input
            placeholder="Cari pakaian"
            aria-label="Cari pakaian"
            value={filters.q}
            onChange={(e) => setFilters((f) => ({ ...f, q: e.target.value }))}
          />
          <Select
            aria-label="Ukuran"
            value={filters.size}
            onChange={(e) => setFilters((f) => ({ ...f, size: e.target.value }))}
          >
            <option value="">Ukuran</option>
            {CLOTHING_SIZES.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </Select>
          <Select
            aria-label="Kondisi"
            value={filters.condition}
            onChange={(e) => setFilters((f) => ({ ...f, condition: e.target.value }))}
          >
            <option value="">Kondisi</option>
            {LISTING_CONDITIONS.map((item) => (
              <option key={item.value} value={item.value}>
                {item.value === 'good' ? 'Layak Pakai' : item.label}
              </option>
            ))}
          </Select>
          <Input
            placeholder="Lokasi"
            value={filters.location}
            onChange={(e) => setFilters((f) => ({ ...f, location: e.target.value }))}
          />
          <Input
            placeholder="Harga min"
            type="number"
            value={filters.min_price}
            onChange={(e) => setFilters((f) => ({ ...f, min_price: e.target.value }))}
          />
          <Input
            placeholder="Harga max"
            type="number"
            value={filters.max_price}
            onChange={(e) => setFilters((f) => ({ ...f, max_price: e.target.value }))}
          />
          <Button className="h-11 col-span-2 lg:col-span-1" type="submit" disabled={loading}>
            Terapkan
          </Button>
        </div>
      </form>
      {error && (
        <div role="alert" className="mt-6 text-sm text-[#953d26]">
          Pakaian belum bisa dimuat.{' '}
          <button className="font-bold underline" disabled={loading} onClick={() => reload(true)}>
            Coba lagi
          </button>
        </div>
      )}
      <div className="mt-8 grid grid-cols-2 gap-x-4 gap-y-8 lg:grid-cols-4">
        {items.map((listing) => (
          <ListingCard key={listing.id} listing={listing} />
        ))}
      </div>
      {!loading && items.length === 0 && !error ? (
        <div className="mt-8 rounded-2xl border border-brand-green/10 bg-brand-cream/20 p-10 text-center text-brand-green">
          <p className="font-semibold text-base">Belum ada pakaian preloved yang tersedia.</p>
          <p className="mt-1 text-sm text-brand-green/70">
            Silakan cek kembali nanti atau ubah filter pencarianmu.
          </p>
        </div>
      ) : null}
      {loading && (
        <div role="status" className="grid grid-cols-2 gap-4 lg:grid-cols-4">
          <span className="sr-only">Memuat pakaian...</span>
          {[0, 1, 2, 3].map((i) => (
            <div key={i} className="rounded-2xl bg-brand-green/5 aspect-square motion-safe:animate-pulse" />
          ))}
        </div>
      )}
      {hasMore ? (
        <div className="mt-8 flex justify-center">
          <Button variant="outline" disabled={loading} onClick={() => reload(false)}>
            Muat lebih banyak
          </Button>
        </div>
      ) : null}
    </div>
  );
}
