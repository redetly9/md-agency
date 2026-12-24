'use client';

import { useMemo, useState } from 'react';
import { fmt, quote } from './calc';

/** Досрочный выкуп: сколько останется доплатить и сколько аренды не придётся платить. */
export default function EarlyBuyoutCalc() {
  const [price, setPrice] = useState(30_000_000);
  const [down, setDown] = useState(30);
  const [years, setYears] = useState(30);
  const [exitYear, setExitYear] = useState(10);
  const at = Math.min(exitYear, years);

  const c = useMemo(() => {
    const months = years * 12;
    const q = quote(price, down, months);
    const paidMonths = at * 12;
    const rentIn = (from: number, to: number) => q.tiers.reduce((a, t) => {
      const n = Math.max(0, Math.min(t.to, to) - Math.max(t.from, from) + 1);
      return a + n * t.rent;
    }, 0);
    const principalPaid = Math.min(q.remaining, q.principal * paidMonths);
    const left = Math.max(0, q.remaining - principalPaid);
    const rentPaid = rentIn(1, paidMonths);
    const rentSaved = rentIn(paidMonths + 1, months);
    const fullEarly = price + rentPaid;
    const fullOnTime = price + rentPaid + rentSaved;
    return { q, left, rentPaid, rentSaved, fullEarly, fullOnTime, share: (q.down + principalPaid) / price * 100 };
  }, [price, down, years, at]);

  const seg = (opts: number[], val: number, set: (v: number) => void, suffix = '') => (
    <div className="mt-2 grid p-1 rounded-xl bg-slate-100" style={{ gridTemplateColumns: `repeat(${opts.length}, minmax(0, 1fr))` }}>
      {opts.map(v => <button key={v} type="button" onClick={() => set(v)} className={`h-10 rounded-lg text-sm font-bold ${val === v ? 'bg-white shadow-sm text-ink' : 'text-ink-2'}`}>{v}{suffix}</button>)}
    </div>
  );

  return (
    <div className="v2-card p-5 sm:p-7 grid lg:grid-cols-2 gap-8">
      <div>
        <div className="flex items-end justify-between"><label className="text-sm text-ink-2">Стоимость квартиры</label><div className="text-2xl font-extrabold tabular-nums">{fmt(price)} ₸</div></div>
        <input type="range" min={10_000_000} max={150_000_000} step={1_000_000} value={price} onChange={e => setPrice(+e.target.value)} className="v2-range w-full mt-3" style={{ background: `linear-gradient(to right, var(--brand) ${(price - 1e7) / 1.4e8 * 100}%, #E5E7EB 0)` }} />
        <div className="mt-5 text-sm text-ink-2">Первоначальный взнос</div>
        {seg([30, 40, 50], down, setDown, '%')}
        <div className="mt-5 text-sm text-ink-2">Срок по договору, лет</div>
        {seg([10, 15, 20, 30], years, v => { setYears(v); if (exitYear > v) setExitYear(v); })}
        <div className="mt-5 flex items-end justify-between"><label className="text-sm text-ink-2">Выкупаю досрочно через</label><div className="text-xl font-extrabold tabular-nums">{at} {at === 1 ? 'год' : at < 5 ? 'года' : 'лет'}</div></div>
        <input type="range" min={1} max={years} step={1} value={at} onChange={e => setExitYear(+e.target.value)} className="v2-range w-full mt-3" style={{ background: `linear-gradient(to right, var(--brand) ${(at - 1) / Math.max(1, years - 1) * 100}%, #E5E7EB 0)` }} />
      </div>
      <div className="rounded-2xl bg-brand-soft border border-brand-light p-5">
        <div className="text-sm text-ink-2">Останется доплатить за квартиру</div>
        <div className="text-4xl font-extrabold text-brand tabular-nums">{fmt(c.left)} ₸</div>
        <div className="mt-3 grid grid-cols-2 gap-2 text-sm">
          <div className="rounded-xl bg-white p-3"><div className="text-[11px] text-ink-3">Ваша доля к этому моменту</div><div className="font-bold">{c.share.toFixed(0)}%</div></div>
          <div className="rounded-xl bg-white p-3"><div className="text-[11px] text-ink-3">Аренды уже уплачено</div><div className="font-bold tabular-nums">{fmt(c.rentPaid)} ₸</div></div>
          <div className="rounded-xl bg-white p-3"><div className="text-[11px] text-ink-3">Аренды не придётся платить</div><div className="font-bold text-brand tabular-nums">{fmt(c.rentSaved)} ₸</div></div>
          <div className="rounded-xl bg-white p-3"><div className="text-[11px] text-ink-3">Полная стоимость при досрочном выкупе</div><div className="font-bold tabular-nums">{fmt(c.fullEarly)} ₸</div></div>
        </div>
        <div className="mt-3 text-xs text-ink-2">Без досрочного выкупа полная стоимость составила бы {fmt(c.fullOnTime)} ₸. Расчёт по модели калькулятора; порядок досрочного выкупа фиксируется в договоре.</div>
      </div>
    </div>
  );
}
