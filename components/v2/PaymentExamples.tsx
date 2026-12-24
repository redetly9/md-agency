import { fmt, quote } from './calc';

const PRICES = [20_000_000, 30_000_000, 50_000_000];
const DOWN = 30;
const YEARS = 30;

/** Готовые примеры расчёта по той же формуле, что и калькулятор. */
export default function PaymentExamples() {
  const rows = PRICES.map(price => {
    const q = quote(price, DOWN, YEARS * 12);
    const rent = q.tiers.reduce((a, t) => a + t.rent * (t.to - t.from + 1), 0);
    return { price, q, rent, full: price + rent };
  });
  const third = YEARS / 3;
  const cols: [string, (r: typeof rows[number]) => string][] = [
    ['Первоначальный взнос 30%', r => `${fmt(r.q.down)} ₸`],
    [`Платёж, годы 1–${third}`, r => `${fmt(r.q.principal + (r.q.tiers[0]?.rent ?? 0))} ₸/мес`],
    [`Платёж, годы ${third + 1}–${third * 2}`, r => `${fmt(r.q.principal + (r.q.tiers[1]?.rent ?? 0))} ₸/мес`],
    [`Платёж, годы ${third * 2 + 1}–${YEARS}`, r => `${fmt(r.q.principal + (r.q.tiers[2]?.rent ?? 0))} ₸/мес`],
    ['Аренда за весь срок', r => `${fmt(r.rent)} ₸`],
    ['Полная стоимость для вас', r => `${fmt(r.full)} ₸`],
  ];
  return (
    <div>
      <div className="v2-card overflow-x-auto">
        <table className="w-full text-sm min-w-[560px]">
          <thead>
            <tr className="text-left text-ink-3">
              <th className="p-4 font-medium">Квартира стоимостью</th>
              {rows.map(r => <th key={r.price} className="p-4 font-extrabold text-ink text-base tabular-nums">{fmt(r.price)} ₸</th>)}
            </tr>
          </thead>
          <tbody>
            {cols.map(([name, get], i) => (
              <tr key={name} className={`border-t border-line ${i === cols.length - 1 ? 'bg-brand-soft font-bold text-ink' : ''}`}>
                <td className="p-4 text-ink-2">{name}</td>
                {rows.map(r => <td key={r.price} className="p-4 tabular-nums">{get(r)}</td>)}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="mt-3 text-xs text-ink-3">Взнос 30%, срок 30 лет. Полная стоимость — взнос, выкуп и аренда за весь срок. При досрочном выкупе аренда за оставшиеся месяцы не платится, и итог меньше.</div>
    </div>
  );
}
