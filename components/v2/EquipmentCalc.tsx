'use client';

import { useMemo, useState } from 'react';
import { ArrowRight, Info } from 'lucide-react';
import Button from './Button';
import { fmt } from './calc';
import { EQ_TERMS, fmtRate, quoteEquipment } from './equipment';

const QUICK = [10, 50, 100, 500, 1000];

// fixedPrice — калькулятор на карточке оборудования: цена задана объявлением
export default function EquipmentCalc({ fixedPrice, cta = '#lead' }: { fixedPrice?: number; cta?: string }) {
  const [priceState, setPrice] = useState(100_000_000);
  const [down, setDown] = useState(35);
  const [years, setYears] = useState(10);
  const [rate, setRate] = useState(EQ_TERMS.rateMin);
  const price = fixedPrice ?? priceState;
  const months = years * 12;
  const q = useMemo(() => quoteEquipment(price, down, months, rate), [price, down, months, rate]);
  const seg = (active: boolean) => `h-11 rounded-lg text-sm font-bold transition ${active ? 'bg-white text-ink shadow-sm' : 'text-ink-2'}`;

  return (
    <div className="v2-card overflow-hidden shadow-[0_30px_80px_-40px_rgba(15,23,42,0.35)]">
      <div className={fixedPrice ? '' : 'grid lg:grid-cols-[1fr_1.15fr]'}>
        <div className={`p-4 xs:p-5 sm:p-7 border-b border-line min-w-0 ${fixedPrice ? '' : 'lg:border-b-0 lg:border-r'}`}>
          {!fixedPrice && (
            <>
              <div className="flex flex-col xs:flex-row xs:items-end xs:justify-between gap-1 xs:gap-3">
                <div className="text-sm font-medium text-ink-2">Стоимость оборудования</div>
                <div className="flex items-baseline gap-1 min-w-0">
                  <input type="text" inputMode="numeric" aria-label="Стоимость оборудования" value={fmt(price)}
                    onChange={e => setPrice(Math.min(1e12, parseInt(e.target.value.replace(/\D/g, ''), 10) || 0))}
                    className="w-full xs:w-[230px] sm:w-[280px] min-w-0 bg-transparent xs:text-right text-[28px] sm:text-4xl font-extrabold text-ink tabular-nums focus:outline-none" />
                  <span className="text-xl font-bold text-ink-3">₸</span>
                </div>
              </div>
              <div className="mt-3 flex gap-2 overflow-x-auto scrollbar-hide -mx-1 px-1">
                {QUICK.map(m => (
                  <button key={m} type="button" onClick={() => setPrice(m * 1_000_000)}
                    className={`shrink-0 px-3 h-8 rounded-full text-xs font-semibold border transition ${price === m * 1_000_000 ? 'bg-brand text-white border-brand' : 'border-line text-ink-2 hover:border-ink-3'}`}>{m >= 1000 ? `${m / 1000} млрд` : `${m} млн`}</button>
                ))}
              </div>
              <div className="mt-2 text-xs text-ink-3">Лимита по стоимости нет, введите любую сумму.</div>
            </>
          )}

          <div className={fixedPrice ? '' : 'mt-7'}>
            <div className="flex items-center justify-between text-sm"><span className="font-medium text-ink-2">Первоначальный взнос</span><span className="text-ink-3">{fmt(q.down)} ₸</span></div>
            <div className="mt-2 grid grid-cols-4 p-1 rounded-xl bg-slate-100">
              {EQ_TERMS.downs.map(v => <button key={v} type="button" onClick={() => setDown(v)} className={seg(down === v)}>{v}%</button>)}
            </div>
          </div>
          <div className="mt-5">
            <div className="flex items-center justify-between text-sm"><span className="font-medium text-ink-2">Срок рассрочки</span><span className="text-ink-3">{months} месяцев</span></div>
            <div className="mt-2 grid grid-cols-5 p-1 rounded-xl bg-slate-100">
              {EQ_TERMS.years.map(v => <button key={v} type="button" onClick={() => setYears(v)} className={seg(years === v)}>{v}<span className="hidden sm:inline text-[11px] font-medium text-ink-3"> лет</span></button>)}
            </div>
          </div>
          <div className="mt-5">
            <div className="flex items-center justify-between text-sm"><span className="font-medium text-ink-2">Арендная плата в год</span><span className="text-ink-3">от остатка после взноса</span></div>
            <div className="mt-2 grid grid-cols-3 p-1 rounded-xl bg-slate-100">
              {EQ_TERMS.rates.map(v => <button key={v} type="button" onClick={() => setRate(v)} className={seg(rate === v)}>{fmtRate(v)}</button>)}
            </div>
          </div>
        </div>

        <div className="p-4 xs:p-5 sm:p-7 bg-brand-soft/60 min-w-0">
          <div className="text-sm font-medium text-ink-2">Платёж в месяц</div>
          <div className="mt-1 flex items-baseline gap-2 flex-wrap">
            <div className={`${fixedPrice ? 'text-4xl' : 'text-4xl xs:text-5xl sm:text-6xl'} font-extrabold text-brand tabular-nums tracking-tight v2-pop`} key={q.monthly}>{fmt(q.monthly)}</div>
            <div className="text-xl font-bold text-brand">₸</div>
          </div>
          <div className="mt-5 grid grid-cols-1 xs:grid-cols-2 gap-2">
            {[
              ['Выкуп в месяц', q.principal], ['Аренда в месяц', q.rent],
              ['Первоначальный взнос', q.down], [`Комиссия ${EQ_TERMS.commission}%, разово`, q.commission],
              ['К выкупу', q.remaining], ['Аренда за срок', q.totalRent],
            ].map(([k, v]) => (
              <div key={k as string} className="rounded-xl bg-white border border-line p-3 min-w-0"><div className="text-[11px] text-ink-3">{k}</div><div className="text-sm font-bold text-ink tabular-nums truncate">{fmt(v as number)} ₸</div></div>
            ))}
          </div>
          <div className="mt-5 flex items-start gap-2 text-xs text-ink-2 leading-relaxed">
            <Info size={14} className="shrink-0 mt-0.5 text-ink-3" />
            <span>Предварительный расчёт. Выкуп {fmt(q.principal)} ₸ каждый месяц идёт в счёт стоимости оборудования, аренда {fmtRate(rate)} годовых считается от остатка {fmt(q.remaining)} ₸. Ставка, страхование и сервисное обслуживание фиксируются в договоре.</span>
          </div>
          <div className="mt-4 rounded-xl bg-white border border-line p-3 flex items-center justify-between gap-3">
            <div className="text-xs text-ink-2 leading-snug">Полная стоимость для вас<br /><span className="text-ink-3">взнос + выкуп + аренда за срок + комиссия</span></div>
            <div className="text-lg font-extrabold text-ink tabular-nums whitespace-nowrap">{fmt(price + q.totalRent + q.commission)} ₸</div>
          </div>
          <Button href={cta} size="lg" full className="mt-6">Оставить заявку с этими условиями <ArrowRight size={16} /></Button>
        </div>
      </div>
    </div>
  );
}
