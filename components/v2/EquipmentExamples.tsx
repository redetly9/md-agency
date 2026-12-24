import { fmt } from './calc';
import { quoteEquipment, fmtRate } from './equipment';

const PRICES = [50_000_000, 200_000_000, 1_000_000_000];
const DOWN = 35;
const YEARS = 10;
const RATE = 9.6;

/** Готовые примеры по оборудованию — та же формула, что в калькуляторе. */
export default function EquipmentExamples() {
  const rows = PRICES.map(price => ({ price, q: quoteEquipment(price, DOWN, YEARS * 12, RATE) }));
  const cols: [string, (r: typeof rows[number]) => string][] = [
    [`Первоначальный взнос ${DOWN}%`, r => `${fmt(r.q.down)} ₸`],
    ['Единовременная комиссия 10%', r => `${fmt(r.q.commission)} ₸`],
    ['Выкуп в месяц', r => `${fmt(r.q.principal)} ₸`],
    ['Аренда в месяц', r => `${fmt(r.q.rent)} ₸`],
    ['Ежемесячный платёж', r => `${fmt(r.q.monthly)} ₸`],
    ['Аренда за весь срок', r => `${fmt(r.q.totalRent)} ₸`],
    ['Полная стоимость для вас', r => `${fmt(r.price + r.q.totalRent + r.q.commission)} ₸`],
  ];
  return (
    <div>
      <div className="v2-card overflow-x-auto">
        <table className="w-full text-sm min-w-[600px]">
          <thead><tr className="text-left text-ink-3"><th className="p-4 font-medium">Оборудование стоимостью</th>{rows.map(r => <th key={r.price} className="p-4 font-extrabold text-ink text-base tabular-nums">{fmt(r.price)} ₸</th>)}</tr></thead>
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
      <div className="mt-3 text-xs text-ink-3">Взнос {DOWN}%, срок {YEARS} лет, арендная плата {fmtRate(RATE)} годовых. Страхование и сервисное обслуживание считаются отдельно по каждому оборудованию.</div>
    </div>
  );
}
