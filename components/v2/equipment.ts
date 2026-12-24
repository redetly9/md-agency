// Рубрика «Промышленное оборудование» по модели «Аренда с выкупом».
// Условия, категории и тарифы меняются здесь. Карточки оборудования лежат в data/equipment.json.
import raw from '@/data/equipment.json';
import type { Tariff } from './tariffs';

export const EQ_TERMS = {
  rateMin: 9.6, rateMax: 12,        // годовая арендная плата, %
  rates: [9.6, 10.8, 12],
  downs: [35, 40, 45, 50],          // первоначальный взнос, %
  years: [5, 10, 15, 20, 30],       // срок рассрочки
  commission: 10,                   // единовременная комиссия, %
};

export const EQ_CONDITIONS: [string, string][] = [
  ['Арендная плата 9,6–12% годовых', 'Годовая арендная плата от 9,6% до 12%. Ставка фиксируется в договоре.'],
  ['Срок рассрочки 5–30 лет', 'Срок выбираете вы: от 5 до 30 лет.'],
  ['Первоначальный взнос 35–50%', 'От 35% до 50% стоимости оборудования.'],
  ['Единовременная комиссия 10%', 'Оплачивается один раз при оформлении.'],
  ['Без лимита по стоимости', 'Лимита по стоимости оборудования нет.'],
  ['Возврат средств', 'Возврат средств при расторжении контракта после 15 лет.'],
  ['Залог или банковская гарантия', 'Дополнительный залог или банковская гарантия от остаточной стоимости.'],
  ['Страхование оборудования', 'Оборудование страхуется на срок договора.'],
  ['Сервисное обслуживание', 'По каждому оборудованию обсуждается отдельно.'],
  ['Equipment Upgrade', 'Модернизация через замену: через определённый срок вы можете обменять оборудование на новое поколение с пересмотром условий финансирования.'],
];

export const EQ_CATEGORIES = [
  { slug: 'medical', name: 'Медицинское' },
  { slug: 'oilgas', name: 'Нефтегазовое' },
  { slug: 'metallurgy', name: 'Металлургическое' },
  { slug: 'restaurant', name: 'Ресторанное' },
  { slug: 'cosmetology', name: 'Косметологическое' },
  { slug: 'electronics', name: 'Электронное' },
  { slug: 'satellite', name: 'Спутниковое' },
  { slug: 'other', name: 'Другое оборудование' },
] as const;

export const categoryName = (slug: string) => EQ_CATEGORIES.find(c => c.slug === slug)?.name || 'Оборудование';

export type Equipment = {
  id: string;
  title: string;
  category: string;            // slug из EQ_CATEGORIES
  price: number;               // в тенге, 0 — цена по запросу
  images: string[];
  manufacturer?: string;
  art?: string;                // ключ собственной иллюстрации (EquipmentArt), если нет фото
  sourceUrl?: string;          // откуда взята позиция и ориентировочная цена
  country?: string;
  description?: string;
  specs?: [string, string][];  // характеристики: [название, значение]
};

export const EQUIPMENT = raw as unknown as Equipment[];

/** Тарифы для производителей. Размещение платное, бесплатного объявления нет. Цены меняются здесь. */
export const EQUIPMENT_TARIFFS: Tariff[] = [
  { id: 'base', name: 'Размещение', desc: 'Карточка оборудования в каталоге MD на 30 дней: фото, характеристики, расчёт аренды с выкупом для покупателя.', price: 7000, period: '30 дней за объявление' },
  { id: 'urgent', name: 'Метка на карточке', desc: 'Метка «В наличии» или «Скидка» на карточке на всё время размещения.', price: 190, period: 'разово' },
  { id: 'top', name: 'ТОП', desc: 'Поднятие объявления в начало списка в своей категории.', price: 1490, period: '24 часа' },
  { id: 'hot', name: 'Горячее предложение', desc: 'Объявление попадает в блок «Горячие предложения» в рубрике оборудования.', price: 1490, period: '24 часа' },
  { id: 'top8', name: 'ТОП на сутки ×8', desc: '8 поднятий каждые 2 часа с 8:00 до 23:45.', price: 2990, period: '24 часа' },
  { id: 'week5', name: 'Пакет на неделю ×5', desc: 'Ежедневное поднятие в ТОП и в «Горячие», зелёная подсветка карточки.', price: 7990, period: '7 дней', badge: 'Популярно', highlight: true },
  { id: 'month15', name: 'Пакет на месяц ×15', desc: 'Ежедневный ТОП, 12 выходов в «Горячие», красная подсветка, менеджер MD.', price: 19990, period: '28 дней', badge: 'Максимум' },
];

/** Платёж = выкуп равными частями + аренда: годовая ставка от остатка после взноса. */
export function quoteEquipment(price: number, downPercent: number, months: number, annualRate: number) {
  const down = price * downPercent / 100;
  const remaining = Math.max(0, price - down);
  const principal = months > 0 ? Math.ceil(remaining / months / 1000) * 1000 : 0;
  const rent = Math.round(remaining * annualRate / 100 / 12);
  const commission = price * EQ_TERMS.commission / 100;
  return { down, remaining, principal, rent, monthly: principal + rent, commission, totalRent: rent * months };
}

export const fmtRate = (r: number) => `${String(r).replace('.', ',')}%`;
