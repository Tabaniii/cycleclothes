import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, HandHeart, MapPin, Shirt, ShoppingBag, UsersRound } from 'lucide-react';

const paths = [
  {
    href: '/preloved',
    image: 'shop',
    icon: ShoppingBag,
    label: 'Preloved',
    lines: ['Beli Pakaian', 'Layak Pakai'],
    action: 'Mulai Belanja',
  },
  {
    href: '/donasi',
    image: 'give',
    icon: HandHeart,
    label: 'Donasi',
    lines: ['Salurkan untuk', 'Bencana Alam'],
    action: 'Donasi Sekarang',
  },
];

const sampleImpact = [
  { icon: Shirt, total: '1.240+', label: 'Pakaian Tersalurkan' },
  { icon: UsersRound, total: '580+', label: 'Donatur Bergabung' },
  { icon: MapPin, total: '3', label: 'Daerah Bencana Terbantu' },
];

export function HeroSection() {
  return (
    <section>
      <h1 className="sr-only">Belanja dan donasi pakaian di CycleClothes</h1>
      <div className="grid gap-3 md:grid-cols-2 lg:gap-5">
        {paths.map(({ href, image, icon: Icon, label, lines, action }) => (
          <Link
            key={href}
            href={href}
            className="group relative isolate flex aspect-[1.76] flex-col justify-center items-start rounded-2xl lg:rounded-3xl overflow-hidden pl-[5.5%] text-brand-green bg-[#d8e1c8] last:bg-[#f8dbc4] last:text-[#532e20] [container-type:inline-size]"
          >
            <Image
              src={`/home/${image}.webp`}
              alt=""
              fill
              unoptimized
              loading="eager"
              className="-z-10 object-cover object-left-top"
            />
            <span className="flex items-center gap-[1.25cqw] text-[max(11px,2.4cqw)] font-bold mb-[3cqw]">
              <Icon className="size-[3.8cqw]" />
              {label}
            </span>
            <h2 className="font-extrabold text-[6.65cqw] tracking-[-0.035em] leading-[1.13]">
              {lines[0]}
              <br />
              {lines[1]}
            </h2>
            <span
              className={`mt-[5cqw] inline-flex items-center gap-[2cqw] rounded-full px-[3.8cqw] h-[max(34px,8cqw)] text-[max(11px,2.5cqw)] font-bold text-white transition-colors ${image === 'shop' ? 'bg-brand-green group-hover:bg-[#2c5b45]' : 'bg-[#ac4e32] group-hover:bg-[#903d27]'}`}
            >
              {action}
              <ArrowRight className="size-[3.2cqw] motion-safe:transition-transform group-hover:translate-x-1" />
            </span>
          </Link>
        ))}
      </div>
      <dl
        aria-label="Contoh dampak CycleClothes"
        className="grid grid-cols-3 divide-x divide-brand-green/15 py-6 lg:py-8 border-b border-brand-green/15"
      >
        {sampleImpact.map(({ icon: Icon, total, label }) => (
          <div
            key={label}
            className="flex flex-col items-center justify-start md:justify-center md:flex-row gap-1 md:gap-4 px-1"
          >
            <dt className="sr-only">{label}</dt>
            <dd className="contents">
              <span className="flex items-center justify-center rounded-full bg-[#e5ede3] text-brand-green size-9 md:size-12">
                <Icon className="size-5 md:size-6" strokeWidth={1.7} />
              </span>
              <span className="text-center md:text-left">
                <strong className="block text-xl md:text-2xl lg:text-[28px] font-extrabold text-brand-green tracking-tight">
                  {total}
                </strong>
                <span
                  aria-hidden
                  className="block text-[10px] sm:text-xs lg:text-sm text-foreground/75 font-medium"
                >
                  {label}
                </span>
              </span>
            </dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
