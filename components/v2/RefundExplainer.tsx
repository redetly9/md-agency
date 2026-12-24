import { Check, X } from 'lucide-react';
import { fmt, quote } from './calc';

/** Что возвращается при выходе из договора: состав сумм и пример по модели калькулятора. */
export default function RefundExplainer() {
  const price = 30_000_000;
  const years = 5;
  const q = quote(price, 30, 30 * 12);
  const months = years * 12;
  const principalPaid = q.principal * months;
  const rentPaid = (q.tiers[0]?.rent ?? 0) * months;
  return (
    <div className="grid lg:grid-cols-2 gap-4">
      <div className="rounded-2xl bg-white border border-line p-5">
        <div className="font-bold text-ink">Из чего складывается возврат</div>
        <ul className="mt-3 space-y-2.5 text-sm text-ink-2 leading-relaxed">
          <li className="flex gap-2"><Check size={16} className="text-brand shrink-0 mt-0.5" /><span><b className="text-ink">Первоначальный взнос</b> — учитывается в счёт стоимости квартиры и входит в сумму возврата.</span></li>
          <li className="flex gap-2"><Check size={16} className="text-brand shrink-0 mt-0.5" /><span><b className="text-ink">Платежи в счёт выкупа</b> — часть «выкуп» каждого ежемесячного платежа накапливается и тоже возвращается.</span></li>
          <li className="flex gap-2"><X size={16} className="text-ink-3 shrink-0 mt-0.5" /><span><b className="text-ink">Аренда не возвращается</b> — это плата за время, которое вы прожили в квартире.</span></li>
        </ul>
        <div className="mt-4 text-xs text-ink-3">Сроки выплаты и возможные удержания (например, за ущерб квартире или задолженность) зафиксированы в договоре. Менеджер показывает этот раздел до подписания и до оплаты.</div>
      </div>
      <div className="rounded-2xl bg-white border border-line p-5">
        <div className="font-bold text-ink">Пример: выход через {years} лет</div>
        <div className="text-xs text-ink-3 mt-0.5">Квартира {fmt(price)} ₸, взнос 30%, срок 30 лет</div>
        <dl className="mt-3 text-sm divide-y divide-line">
          <div className="py-2 flex justify-between gap-4"><dt className="text-ink-2">Внесён первоначальный взнос</dt><dd className="font-semibold tabular-nums">{fmt(q.down)} ₸</dd></div>
          <div className="py-2 flex justify-between gap-4"><dt className="text-ink-2">Внесено в счёт выкупа за {months} мес.</dt><dd className="font-semibold tabular-nums">{fmt(principalPaid)} ₸</dd></div>
          <div className="py-2 flex justify-between gap-4"><dt className="text-ink-2">Уплачено аренды (не возвращается)</dt><dd className="font-semibold tabular-nums text-ink-3">{fmt(rentPaid)} ₸</dd></div>
          <div className="py-2.5 flex justify-between gap-4"><dt className="font-bold text-ink">База для возврата</dt><dd className="font-extrabold text-brand tabular-nums">{fmt(q.down + principalPaid)} ₸</dd></div>
        </dl>
        <div className="mt-2 text-xs text-ink-3">Расчёт по модели калькулятора. Итоговая сумма определяется договором.</div>
      </div>
    </div>
  );
}
