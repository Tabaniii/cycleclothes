'use client';

import { FormEvent, useState } from 'react';
import { Search } from 'lucide-react';
import { useRouter } from 'next/navigation';

export function HomeSearch() {
  const router = useRouter();
  const [query, setQuery] = useState('');

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const value = query.trim();
    router.push(value ? `/donasi?q=${encodeURIComponent(value)}` : '/donasi');
  }

  return (
    <form
      onSubmit={onSubmit}
      role="search"
      aria-label="Donasi"
      className="mt-6 flex items-center gap-2 rounded-full bg-white p-1.5 pl-4 text-brand-green focus-within:ring-2 focus-within:ring-brand-light-green focus-within:ring-offset-2 focus-within:ring-offset-brand-green sm:gap-3 sm:pl-5"
    >
      <Search size={19} className="shrink-0 text-brand-green/65" />
      <input
        type="search"
        value={query}
        onChange={(event) => setQuery(event.target.value)}
        placeholder="Cari donasi..."
        aria-label="Cari kebutuhan donasi"
        className="min-w-0 flex-1 text-base placeholder:text-sm placeholder:text-neutral-500 focus-visible:outline-none"
      />
      <button
        type="submit"
        className="h-10 rounded-full bg-[#ac4e32] px-4 text-sm font-bold text-white transition-colors hover:bg-[#903d27] sm:h-11 sm:px-7"
      >
        Cari
      </button>
    </form>
  );
}
