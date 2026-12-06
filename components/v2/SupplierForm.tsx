'use client';

import { useState } from 'react';
import { CheckCircle2, Send } from 'lucide-react';
import Button from './Button';
import { fmt } from './calc';
import { addRequest } from './requests';
import { EQ_CATEGORIES, EQUIPMENT_TARIFFS } from './equipment';

const EMPTY = { company: '', name: '', contact: '', country: '', category: EQ_CATEGORIES[0].slug as string, title: '', price: '', link: '', tariff: 'base', message: '' };

/** Заявка производителя на размещение оборудования в каталоге. */
export default function SupplierForm() {
  const [f, setF] = useState(EMPTY);
  const [state, setState] = useState<'idle' | 'sending' | 'ok' | 'fail'>('idle');
  const set = (k: keyof typeof EMPTY) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => setF({ ...f, [k]: e.target.value });

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!f.contact.trim() || !f.title.trim()) return;
    setState('sending');
    const category = EQ_CATEGORIES.find(c => c.slug === f.category)?.name;
    const tariff = EQUIPMENT_TARIFFS.find(t => t.id === f.tariff)?.name;
    const message = [
      `Компания: ${f.company || '—'}`, `Страна: ${f.country || '—'}`, `Категория: ${category}`, `Оборудование: ${f.title}`,
      `Цена: ${f.price || 'по запросу'}`, `Ссылка: ${f.link || '—'}`, `Тариф: ${tariff}`, f.message && `Комментарий: ${f.message}`,
    ].filter(Boolean).join('\n');
    const name = [f.name, f.company].filter(Boolean).join(', ');
    try {
      const res = await fetch('/api/leads', { method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ kind: 'property', role: 'partner', source: 'equipment-supplier', name, contact: f.contact, listing_title: f.title, property_price: f.price.replace(/\D/g, '') || null, message }) });
      addRequest({ kind: 'Размещение оборудования', name, contact: f.contact, note: message, sent: res.ok });
      setState(res.ok ? 'ok' : 'fail');
    } catch { addRequest({ kind: 'Размещение оборудования', name, contact: f.contact, note: message, sent: false }); setState('fail'); }
  };

  if (state === 'ok') return (
    <div className="v2-card p-6 flex items-start gap-3 border-brand-light bg-brand-soft">
      <CheckCircle2 className="text-brand shrink-0" size={24} />
      <div><div className="font-bold text-ink">Заявка отправлена</div><div className="text-sm text-ink-2 mt-0.5">Менеджер MD свяжется с вами, запросит фото и спецификации и выставит счёт на размещение.</div></div>
    </div>
  );

  return (
    <form onSubmit={submit} className="v2-card p-6 sm:p-8">
      <h3 className="text-xl font-extrabold tracking-tight text-ink">Разместить оборудование</h3>
      <p className="text-sm text-ink-2 mt-1">Опишите оборудование. Фото, спецификации и прайс-лист пришлёте менеджеру после заявки.</p>
      <div className="mt-5 grid sm:grid-cols-2 gap-3">
        <input className="v2-input" placeholder="Компания-производитель" value={f.company} onChange={set('company')} />
        <input className="v2-input" placeholder="Страна" value={f.country} onChange={set('country')} />
        <input className="v2-input" placeholder="Контактное лицо" value={f.name} onChange={set('name')} />
        <input className="v2-input" placeholder="Телефон, email или WeChat" required value={f.contact} onChange={set('contact')} />
        <select className="v2-input" aria-label="Категория" value={f.category} onChange={set('category')}>
          {EQ_CATEGORIES.map(c => <option key={c.slug} value={c.slug}>{c.name}</option>)}
        </select>
        <input className="v2-input" placeholder="Цена, ₸ (необязательно)" inputMode="numeric" value={f.price} onChange={set('price')} />
      </div>
      <input className="v2-input mt-3" placeholder="Название и модель оборудования" required value={f.title} onChange={set('title')} />
      <input className="v2-input mt-3" placeholder="Ссылка на товар или каталог (необязательно)" value={f.link} onChange={set('link')} />
      <select className="v2-input mt-3" aria-label="Тариф" value={f.tariff} onChange={set('tariff')}>
        {EQUIPMENT_TARIFFS.map(t => <option key={t.id} value={t.id}>{t.name} — {fmt(t.price)} ₸, {t.period}</option>)}
      </select>
      <textarea className="v2-input mt-3 h-auto py-3 min-h-[96px]" placeholder="Комментарий (необязательно)" value={f.message} onChange={set('message')} />
      {state === 'fail' && <div className="mt-3 text-sm text-red-600">Не удалось отправить. Попробуйте ещё раз или напишите нам в WhatsApp.</div>}
      <Button type="submit" size="lg" full className="mt-4" disabled={state === 'sending'}><Send size={16} /> {state === 'sending' ? 'Отправка…' : 'Отправить заявку'}</Button>
      <div className="mt-3 text-[11px] text-ink-3">Нажимая «Отправить заявку», вы соглашаетесь на обработку персональных данных.</div>
    </form>
  );
}
