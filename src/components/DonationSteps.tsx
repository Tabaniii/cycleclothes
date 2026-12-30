import { ArrowRight, HandHeart, Package, ClipboardCheck } from 'lucide-react';

const steps = [
  { icon: Package, label: 'Kirim / Drop-off' },
  { icon: ClipboardCheck, label: 'Kurasi & Sortir' },
  { icon: HandHeart, label: 'Disalurkan / Terjual' },
];

export function DonationSteps() {
  return (
    <section className="rounded-3xl bg-[#e6ede2] px-6 py-8 md:p-10 text-brand-green">
      <h2 className="section-title text-center">Cara Donasi Pakaian</h2>
      <ol className="mt-7 flex flex-col md:flex-row items-center justify-center gap-4 lg:gap-9">
        {steps.map(({ icon: Icon, label }, index) => (
          <li key={label} className="flex flex-col md:flex-row items-center gap-4 lg:gap-9">
            {index > 0 && <ArrowRight className="opacity-45 max-md:rotate-90" />}
            <span className="flex gap-3 items-center font-bold text-sm lg:text-base">
              <Icon size={30} strokeWidth={1.6} />
              {label}
            </span>
          </li>
        ))}
      </ol>
    </section>
  );
}
