'use client';

import { useMemo, useState } from 'react';
import { fmt, quote } from './calc';

/** Съём жилья против аренды с выкупом: что остаётся у человека через N лет. */
export default function RentVsOwnCalc() {
  const [rent, setRent] = useState(250_000);
  const [price, setPrice] = useState(30_000_000);
  const [horizon, setHorizon] = useState(10);

  const c = useMemo(() => {
    const q = quote(price, 30, 360);
    const months = horizon * 12;
    const rentPaidMd = q.tiers.reduce((a, t) => a + Math.max(0, Math.min(t.to, months) - t.from + 1) * t.rent, 0);
    const principalPaid = Math.min(q.remaining, q.principal * months);
    const own = q.down + principalPaid;
    return { q, landlord: rent * months, rentPaidMd, principalPaid, own, share: own / price * 100, first: q.first };
  }, [rent, price, horizon]);

  return (
    <div className="v2-card p-5 sm:p-7">
      <div className="grid md:grid-cols-3 gap-6">
        <div>
          <div className="flex items-end justify-between"><label className="text-sm text-ink-2">Сейчас плачу за съём</label><div className="text-lg font-extrabold tabular-nums">{fmt(rent)} ₸/мес</div></div>
          <input type="range" min={80_000} max={1_000_000} step={10_000} value={rent} onChange={e => setRent(+e.target.value)} className="v2-range w-full mt-3" style={{ background: `linear-gradient(to right, var(--brand) ${(rent - 8e4) / 9.2e5 * 100}%, #E5E7EB 0)` }} />
        </div>
        <div>
          <div className="flex items-end justify-between"><label className="text-sm text-ink-2">Квартира по программе MD</label><div className="text-lg font-extrabold tabular-nums">{fmt(price)} ₸</div></div>
          <input type="range" min={10_000_000} max={150_000_000} step={1_000_000} value={price} onChange={e => setPrice(+e.target.value)} className="v2-range w-full mt-3" style={{ background: `linear-gradient(to right, var(--brand) ${(price - 1e7) / 1.4e8 * 100}%, #E5E7EB 0)` }} />
        </div>
        <div>
          <div className="text-sm text-ink-2">Смотрим через, лет</div>
          <div className="mt-2 grid grid-cols-4 p-1 rounded-xl bg-slate-100">{[5, 10, 20, 30].map(v => <button key={v} type="button" onClick={() => setHorizon(v)} className={`h-10 rounded-lg text-sm font-bold ${horizon === v ? 'bg-white shadow-sm text-ink' : 'text-ink-2'}`}>{v}</button>)}</div>
        </div>
      </div>
      <div className="mt-6 grid md:grid-cols-2 gap-4">
        <div className="rounded-2xl border border-line p-5">
          <div className="font-bold text-ink">Съём жилья</div>
          <div className="mt-3 text-sm text-ink-2">Отдано арендодателю за {horizon} лет</div>
          <div className="text-2xl font-extrabold tabular-nums text-ink">{fmt(c.landlord)} ₸</div>
          <div className="mt-3 text-sm text-ink-2">Ваша доля в квартире</div>
          <div className="text-2xl font-extrabold text-ink-3">0%</div>
        </div>
        <div className="rounded-2xl border border-brand-light bg-brand-soft p-5">
          <div className="font-bold text-ink">Аренда с выкупом MD</div>
          <div className="mt-3 text-sm text-ink-2">Накоплено в квартире (взнос {fmt(c.q.down)} ₸ + выкуп)</div>
          <div className="text-2xl font-extrabold tabular-nums text-brand">{fmt(c.own)} ₸</div>
          <div className="mt-3 text-sm text-ink-2">Ваша доля в квартире</div>
          <div className="text-2xl font-extrabold text-brand">{c.share.toFixed(0)}%</div>
          <div className="mt-3 h-2.5 rounded-full bg-white overflow-hidden"><div className="h-full bg-brand" style={{ width: `${Math.min(100, c.share)}%` }} /></div>
          <div className="mt-3 text-xs text-ink-2">Аренда в пользу MD за это время: {fmt(c.rentPaidMd)} ₸. Стартовый платёж: {fmt(c.first)} ₸/мес.</div>
        </div>
      </div>
      <div className="mt-4 text-xs text-ink-3">Расчёт для взноса 30% и срока 30 лет. Плата за съём взята без роста, цена квартиры — без изменения. Для программы нужен первоначальный взнос; при съёме он не требуется.</div>
    </div>
  );
}
