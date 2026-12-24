'use client';

import Link from 'next/link';
import { useState } from 'react';
import { Stethoscope, Fuel, Factory, ChefHat, Sparkles, Cpu, Satellite, Cog, ArrowRight } from 'lucide-react';
import { fmt } from './calc';
import EquipmentArt, { hasArt } from './EquipmentArt';
import { EQ_CATEGORIES, EQ_TERMS, EQUIPMENT, categoryName, quoteEquipment } from './equipment';

const ICONS: Record<string, React.ReactNode> = {
  medical: <Stethoscope />, oilgas: <Fuel />, metallurgy: <Factory />, restaurant: <ChefHat />,
  cosmetology: <Sparkles />, electronics: <Cpu />, satellite: <Satellite />, other: <Cog />,
};
const PAGE = 12;

export default function EquipmentCatalog() {
  const [cat, setCat] = useState('all');
  const [shown, setShown] = useState(PAGE);

  // Пока карточки не загружены, показываем категории: оборудование поставляется под заказ
  if (EQUIPMENT.length === 0) return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
      {EQ_CATEGORIES.map(c => (
        <a key={c.slug} href="#lead" className="group v2-card p-4 sm:p-5 hover:border-brand transition">
          <span className="w-11 h-11 rounded-xl bg-brand-light text-brand flex items-center justify-center">{ICONS[c.slug]}</span>
          <div className="mt-4 font-bold text-ink">{c.name}</div>
          <div className="mt-1 text-sm text-brand font-semibold inline-flex items-center gap-1">Запросить <ArrowRight size={14} /></div>
        </a>
      ))}
    </div>
  );

  const cats = EQ_CATEGORIES.filter(c => EQUIPMENT.some(e => e.category === c.slug));
  const items = cat === 'all' ? EQUIPMENT : EQUIPMENT.filter(e => e.category === cat);
  const chip = (active: boolean) => `shrink-0 px-3.5 h-9 rounded-full text-sm font-semibold border transition ${active ? 'bg-brand text-white border-brand' : 'border-line text-ink-2 hover:border-ink-3'}`;

  return (
    <>
      <div className="flex gap-2 overflow-x-auto scrollbar-hide -mx-1 px-1">
        <button type="button" onClick={() => { setCat('all'); setShown(PAGE); }} className={chip(cat === 'all')}>Все</button>
        {cats.map(c => <button key={c.slug} type="button" onClick={() => { setCat(c.slug); setShown(PAGE); }} className={chip(cat === c.slug)}>{c.name}</button>)}
      </div>
      <div className="mt-6 grid grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-5">
        {items.slice(0, shown).map(e => {
          const q = quoteEquipment(e.price, EQ_TERMS.downs[0], 120, EQ_TERMS.rateMin);
          return (
            <Link key={e.id} href={`/equipment/${e.id}`} className="group v2-card overflow-hidden hover:shadow-[0_20px_40px_-24px_rgba(15,23,42,0.35)] transition flex flex-col">
              <div className={`relative bg-slate-100 overflow-hidden ${e.images?.[0] ? 'aspect-[4/3]' : 'aspect-[16/9]'}`}>
                {e.images?.[0]
                  ? <img src={e.images[0]} alt="" className="w-full h-full object-cover group-hover:scale-[1.03] transition duration-500" loading="lazy" />
                  : hasArt(e.art) ? <EquipmentArt type={e.art!} />
                  : <div className="w-full h-full flex items-center justify-center bg-brand-soft text-brand [&>svg]:w-12 [&>svg]:h-12 [&>svg]:stroke-[1.5]">{ICONS[e.category] || ICONS.other}</div>}
                {e.price > 0 && <span className="absolute top-2 left-2 px-2 py-1 rounded-lg bg-white/90 backdrop-blur text-[11px] font-semibold text-brand">от {fmt(q.monthly)} ₸/мес</span>}
              </div>
              <div className="p-3 sm:p-4">
                <div className="font-extrabold text-ink tabular-nums">{e.price > 0 ? `${fmt(e.price)} ₸` : 'Цена по запросу'}</div>
                <div className="text-sm text-ink mt-0.5 line-clamp-2">{e.title}</div>
                <div className="text-xs text-ink-3 mt-1 truncate">{categoryName(e.category)}{e.country ? ` · ${e.country}` : ''}</div>
              </div>
            </Link>
          );
        })}
      </div>
      {shown < items.length && (
        <div className="mt-8 flex justify-center">
          <button type="button" onClick={() => setShown(s => s + PAGE)} className="h-12 px-8 rounded-xl border-2 border-brand text-brand font-bold hover:bg-brand-soft transition">Показать ещё</button>
        </div>
      )}
    </>
  );
}
