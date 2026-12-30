import { formatIdr } from '@/lib/utils';

const labels: Record<string, string> = {
  new: 'Baru',
  like_new: 'Seperti Baru',
  good: 'Layak Pakai',
  fair: 'Cukup',
};

export function ConditionBadge({ condition }: { condition?: string | null }) {
  return (
    <span className="absolute left-2 top-2 sm:left-3 sm:top-3 bg-brand-cream text-brand-green rounded-full text-[10px] sm:text-xs font-bold px-2.5 py-1.5">
      {labels[condition ?? ''] || 'Preloved'}
    </span>
  );
}

export function ProductInfo({ title, price, size }: { title: string; price: number; size?: string | null }) {
  return (
    <div className="pt-3">
      <div className="flex justify-between items-start gap-1">
        <h3 className="line-clamp-2 text-sm sm:text-base font-semibold text-foreground">{title}</h3>
        <span className="px-2 py-0.5 whitespace-nowrap rounded-md border border-brand-green/15 text-xs text-brand-green">
          {size || 'All'}
        </span>
      </div>
      {price === 0 ? (
        <span className="inline-block mt-1.5 bg-clay/15 rounded-full text-[#953d26] text-xs font-bold px-2.5 py-1">
          Gratis Donasi
        </span>
      ) : (
        <p className="mt-1 text-sm sm:text-lg font-extrabold text-brand-green">{formatIdr(price)}</p>
      )}
    </div>
  );
}
