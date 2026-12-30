'use client';

import Image from 'next/image';
import Link from 'next/link';
import { ProductInfo, ConditionBadge } from './ProductInfo';
import { UserBadgePill } from '@/components/UserBadgePill';
import { WishlistButton } from '@/components/WishlistButton';
import { useOptionalWishlist } from '@/components/WishlistProvider';

import { productImageUrl } from '@/lib/storage';
import type { Listing } from '@/types/database';

export function ListingCard({ listing, showWishlist = true }: { listing: Listing; showWishlist?: boolean }) {
  const src = productImageUrl(listing.images?.[0], 600);
  const sellerName = listing.profiles?.full_name || 'Penjual';
  const wishlist = useOptionalWishlist();
  const isLoggedIn = Boolean(wishlist?.userId);
  const isOwn = Boolean(isLoggedIn && wishlist?.userId === listing.seller_id);
  const canSave = showWishlist && isLoggedIn && !isOwn;

  return (
    <article className="relative">
      {canSave ? (
        <WishlistButton listingId={listing.id} size="sm" className="absolute right-2 top-2 z-10" />
      ) : null}
      <Link href={`/preloved/${listing.id}`} className="group block">
        <div className="relative aspect-square rounded-2xl bg-stone-200 overflow-hidden">
          {src ? (
            <Image
              src={src}
              alt={listing.title}
              fill
              sizes="(max-width: 768px) 50vw, 25vw"
              className="object-cover motion-safe:transition-transform duration-500 group-hover:scale-105"
            />
          ) : (
            <div className="flex h-full items-center justify-center text-sm text-brand-green/50">
              Tanpa foto
            </div>
          )}
          <ConditionBadge condition={listing.condition} />
        </div>
        <ProductInfo title={listing.title} price={Number(listing.price)} size={listing.size} />
        <div className="mt-2 flex flex-wrap items-center gap-2 text-xs text-brand-green/70">
          {listing.category && <span className="capitalize">{listing.category} ·</span>}
          {sellerName}
          {listing.location ? ` · ${listing.location}` : ''}
          <UserBadgePill status={listing.profiles?.badge_status} compact />
        </div>
      </Link>
    </article>
  );
}
