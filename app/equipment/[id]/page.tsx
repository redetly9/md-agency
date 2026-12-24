import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft } from 'lucide-react';
import EquipmentCalc from '@/components/v2/EquipmentCalc';
import LeadForm from '@/components/v2/LeadForm';
import { fmt } from '@/components/v2/calc';
import EquipmentArt, { hasArt } from '@/components/v2/EquipmentArt';
import { EQUIPMENT, EQ_CONDITIONS, categoryName } from '@/components/v2/equipment';

export function generateStaticParams() { return EQUIPMENT.map(e => ({ id: e.id })); }

export function generateMetadata({ params }: { params: { id: string } }) {
  const e = EQUIPMENT.find(x => x.id === params.id);
  return e ? { title: `${e.title} в аренду с выкупом — MD`, description: `${e.title}: аренда с выкупом, взнос от 35%, срок от 5 до 30 лет.` } : {};
}

export default function EquipmentItemPage({ params }: { params: { id: string } }) {
  const e = EQUIPMENT.find(x => x.id === params.id);
  if (!e) notFound();
  const images = e.images || [];

  return (
    <div className="v2-container py-4 sm:py-8">
      <Link href="/equipment#catalog" className="inline-flex items-center gap-1 text-sm text-ink-2 hover:text-ink"><ArrowLeft size={16} /> В каталог оборудования</Link>

      <div className="mt-4 grid lg:grid-cols-[1fr_400px] gap-8 items-start">
        <div className="min-w-0">
          {images.length === 0 && hasArt(e.art) && (
            <div className="rounded-3xl overflow-hidden aspect-[16/9] relative"><EquipmentArt type={e.art!} /><span className="absolute bottom-3 right-3 px-2.5 py-1.5 rounded-lg bg-white/90 text-[11px] text-ink-2">Иллюстрация, не фото товара</span></div>
          )}
          {images.length > 0 && (
            <>
              <div className="rounded-3xl overflow-hidden bg-slate-100 aspect-[4/3] sm:aspect-[16/10]"><img src={images[0]} alt={e.title} className="w-full h-full object-contain" /></div>
              {images.length > 1 && (
                <div className="mt-3 grid grid-cols-3 sm:grid-cols-4 gap-2">
                  {images.slice(1).map((src, i) => <div key={i} className="rounded-xl overflow-hidden bg-slate-100 aspect-[4/3]"><img src={src} alt="" loading="lazy" className="w-full h-full object-cover" /></div>)}
                </div>
              )}
            </>
          )}

          <div className="mt-6 text-sm text-brand font-semibold">{categoryName(e.category)}</div>
          <h1 className="mt-1 text-2xl sm:text-3xl font-extrabold tracking-tight text-ink">{e.title}</h1>
          {(e.manufacturer || e.country) && <div className="mt-1 text-ink-2">{[e.manufacturer, e.country].filter(Boolean).join(' · ')}</div>}
          <div className="mt-3 text-2xl xs:text-3xl font-extrabold text-ink tabular-nums">{e.price > 0 ? `${fmt(e.price)} ₸` : 'Цена по запросу'}</div>

          {e.description && (
            <div className="mt-8">
              <h2 className="text-lg font-bold text-ink">Описание</h2>
              <p className="mt-2 text-[15px] text-ink-2 leading-relaxed whitespace-pre-line">{e.description}</p>
            </div>
          )}
          {e.specs && e.specs.length > 0 && (
            <div className="mt-8">
              <h2 className="text-lg font-bold text-ink">Характеристики</h2>
              <dl className="mt-2 divide-y divide-line border-y border-line">
                {e.specs.map(([k, v]) => <div key={k} className="py-3 grid grid-cols-2 gap-4 text-[15px]"><dt className="text-ink-2">{k}</dt><dd className="font-semibold text-ink">{v}</dd></div>)}
              </dl>
            </div>
          )}

          <div className="mt-8">
            <h2 className="text-lg font-bold text-ink">Условия аренды с выкупом</h2>
            <ul className="mt-2 divide-y divide-line border-y border-line">
              {EQ_CONDITIONS.map(([t, d]) => <li key={t} className="py-3 text-[15px]"><span className="font-semibold text-ink">{t}.</span> <span className="text-ink-2">{d}</span></li>)}
            </ul>
          </div>
        </div>

        <aside className="lg:sticky lg:top-24 space-y-4">
          {e.sourceUrl && <a href={e.sourceUrl} target="_blank" rel="noopener noreferrer nofollow" className="mt-4 inline-block text-sm text-brand font-semibold">Источник цены: AliExpress</a>}
          {e.price > 0 && <EquipmentCalc fixedPrice={e.price} cta="#item-lead" />}
          <div id="item-lead" className="scroll-mt-24">
            <LeadForm title="Заявка на это оборудование" subtitle={`${e.title}${e.price > 0 ? `, ${fmt(e.price)} ₸` : ''}.`} context="equipment" kind="lead"
              extra={{ listing_id: `eq-${e.id}`, listing_title: e.title, property_price: e.price || null }} />
          </div>
        </aside>
      </div>
    </div>
  );
}
