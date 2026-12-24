import { ArrowRight, Percent, CalendarDays, PiggyBank, Infinity as InfinityIcon, Search, FileSignature, Truck, KeyRound, Check, RefreshCw } from 'lucide-react';
import Button from '@/components/v2/Button';
import LeadForm from '@/components/v2/LeadForm';
import Faq from '@/components/v2/Faq';
import EquipmentCalc from '@/components/v2/EquipmentCalc';
import EquipmentExamples from '@/components/v2/EquipmentExamples';
import EquipmentCatalog from '@/components/v2/EquipmentCatalog';
import SupplierForm from '@/components/v2/SupplierForm';
import { EQ_CONDITIONS, EQUIPMENT_TARIFFS } from '@/components/v2/equipment';
import { fmt } from '@/components/v2/calc';

export const metadata = {
  title: 'Промышленное оборудование в аренду с выкупом — MD',
  description: 'Оборудование по модели «Аренда с выкупом»: арендная плата 9,6–12% годовых, срок 5–30 лет, взнос 35–50%, без лимита по стоимости. Производителям — размещение в каталоге.',
};

const FAQ = [
  { q: 'Какое оборудование можно взять в аренду с выкупом?', a: 'Любое: медицинское, нефтегазовое, металлургическое, ресторанное, косметологическое, электронное, спутниковое и другое. Лимита по стоимости нет.' },
  { q: 'Из чего состоит платёж?', a: 'Из двух частей: выкуп, который равными долями идёт в счёт стоимости оборудования, и арендная плата от 9,6% до 12% годовых. Отдельно оплачивается единовременная комиссия 10%.' },
  { q: 'Что такое Equipment Upgrade?', a: 'Модернизация через замену: через определённый срок вы можете обменять оборудование на новое поколение, условия финансирования при этом пересматриваются.' },
  { q: 'Кто обслуживает оборудование?', a: 'Сервисное обслуживание по каждому оборудованию обсуждается отдельно и закрепляется в договоре. Оборудование страхуется.' },
  { q: 'Как производителю разместить оборудование?', a: 'Оставьте заявку в разделе «Производителям»: менеджер запросит фото и спецификации и выставит счёт. Карточка публикуется после оплаты размещения, продвижение подключается по тарифам.' },
];

export default function EquipmentPage() {
  return (
    <>
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(50%_60%_at_100%_0%,#E6F4EC_0%,rgba(230,244,236,0)_70%)]" />
        <div className="v2-container pt-10 pb-10 sm:pt-16 sm:pb-16">
          <div className="inline-flex items-center gap-2 rounded-full border border-brand-light bg-brand-soft px-3 py-1.5 text-xs font-semibold text-brand"><span className="w-1.5 h-1.5 rounded-full bg-brand" /> Аренда с выкупом · Оборудование</div>
          <h1 className="v2-h1 mt-5 max-w-4xl">Промышленное оборудование <span className="text-brand">в аренду с выкупом</span></h1>
          <p className="mt-5 text-lg text-ink-2 max-w-2xl leading-relaxed">MD приобретёт для вас выбранное оборудование: работайте на нём уже сегодня и выкупайте постепенно. Срок от 5 до 30 лет, взнос от 35%, лимита по стоимости нет.</p>
          <div className="mt-8 grid grid-cols-1 sm:grid-cols-3 gap-3 max-w-2xl">
            <Button size="lg" href="#catalog">Выбрать оборудование <ArrowRight size={18} className="shrink-0" /></Button>
            <Button size="lg" variant="secondary" href="#calculator">Рассчитать платёж</Button>
            <Button size="lg" variant="secondary" href="#suppliers">Производителям</Button>
          </div>
          <div className="mt-10 grid grid-cols-1 xs:grid-cols-2 lg:grid-cols-4 gap-3">
            {[
              [<Percent key="1" />, '9,6–12% годовых', 'арендная плата'],
              [<CalendarDays key="2" />, '5–30 лет', 'срок рассрочки'],
              [<PiggyBank key="3" />, 'Взнос 35–50%', 'от стоимости оборудования'],
              [<InfinityIcon key="4" />, 'Без лимита', 'по стоимости оборудования'],
            ].map(([icon, t, d], i) => (
              <div key={i} className="v2-card p-4 flex items-start gap-3">
                <span className="w-10 h-10 rounded-xl bg-brand-light text-brand flex items-center justify-center shrink-0">{icon}</span>
                <div><div className="font-bold text-ink">{t as string}</div><div className="text-xs text-ink-2 mt-0.5">{d as string}</div></div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="conditions" className="v2-container py-14 sm:py-20 scroll-mt-20">
        <h2 className="v2-h2">Условия</h2>
        <p className="mt-2 text-ink-2 max-w-2xl">Условия продажи оборудования через модель «Аренда с выкупом».</p>
        <div className="mt-8 divide-y divide-line border-y border-line">
          {EQ_CONDITIONS.map(([t, d]) => (
            <div key={t} className="py-5 grid sm:grid-cols-[300px_1fr] gap-2 sm:gap-6"><div className="text-lg font-bold text-ink">{t}</div><div className="text-ink-2 leading-relaxed">{d}</div></div>
          ))}
        </div>
      </section>

      <section id="calculator" className="bg-slate-50 border-y border-line scroll-mt-20">
        <div className="v2-container py-14 sm:py-20">
          <h2 className="v2-h2">Рассчитайте платёж за оборудование</h2>
          <p className="mt-2 text-ink-2">Платёж состоит из выкупа и арендной платы. Выберите стоимость, взнос, срок и ставку.</p>
          <div className="mt-8"><EquipmentCalc /></div>
          <h3 className="mt-12 text-xl sm:text-2xl font-extrabold tracking-tight text-ink">Готовые примеры</h3>
          <p className="mt-2 text-ink-2">Три варианта с полной стоимостью, включая комиссию.</p>
          <div className="mt-6"><EquipmentExamples /></div>
        </div>
      </section>

      <section id="catalog" className="v2-container py-14 sm:py-20 scroll-mt-20">
        <h2 className="v2-h2">Каталог оборудования</h2>
        <p className="mt-2 text-ink-2 max-w-2xl">Оборудование поставляется под заказ: цена и комплектация рассчитываются по запросу. Не нашли нужное — оставьте заявку, подберём под вашу задачу.</p>
        <div className="mt-8"><EquipmentCatalog /></div>
      </section>

      <section className="bg-slate-50 border-y border-line">
        <div className="v2-container py-14 sm:py-20">
          <h2 className="v2-h2">Как это работает</h2>
          <div className="mt-8 grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              [<Search key="1" />, 'Выберите оборудование', 'Из каталога MD или предложите своё: модель, производителя и стоимость.'],
              [<FileSignature key="2" />, 'Договор и взнос', 'Подписываете договор аренды с выкупом и вносите первоначальный взнос от 35%.'],
              [<Truck key="3" />, 'Поставка', 'MD приобретает оборудование у производителя. Страхование и сервис закрепляются в договоре.'],
              [<KeyRound key="4" />, 'Работайте и выкупайте', 'Платите ежемесячно. После последнего платежа оборудование переходит в вашу собственность.'],
            ].map(([icon, t, d], i) => (
              <div key={i} className="v2-card p-5">
                <div className="flex items-center justify-between">
                  <span className="w-11 h-11 rounded-xl bg-brand-light text-brand flex items-center justify-center">{icon}</span>
                  <span className="text-xs font-bold text-ink-3">0{i + 1}</span>
                </div>
                <div className="mt-4 font-bold text-ink">{t as string}</div>
                <div className="mt-1.5 text-sm text-ink-2 leading-relaxed">{d as string}</div>
              </div>
            ))}
          </div>
          <div className="mt-4 v2-card p-5 sm:p-6 border-brand-light bg-brand-soft flex items-start gap-4">
            <span className="w-11 h-11 shrink-0 rounded-xl bg-white text-brand flex items-center justify-center"><RefreshCw /></span>
            <div><div className="font-bold text-ink">Equipment Upgrade — модернизация через замену</div><div className="mt-1 text-sm text-ink-2 leading-relaxed">Через определённый срок вы можете обменять оборудование на новое поколение. Условия финансирования при этом пересматриваются.</div></div>
          </div>
        </div>
      </section>

      <section id="lead" className="v2-container py-14 sm:py-20 scroll-mt-20 grid lg:grid-cols-[0.8fr_1.2fr] gap-8 items-start">
        <div>
          <h2 className="v2-h2">Заявка на оборудование</h2>
          <p className="mt-3 text-ink-2 leading-relaxed">Напишите, какое оборудование вам нужно и на какую сумму. Менеджер рассчитает условия и подберёт производителя.</p>
          <ul className="mt-5 space-y-2 text-sm text-ink-2">{['Любое оборудование, без лимита по стоимости', 'Срок от 5 до 30 лет', 'Взнос от 35% до 50%'].map(t => <li key={t} className="flex gap-2"><Check size={16} className="text-brand shrink-0 mt-0.5" />{t}</li>)}</ul>
        </div>
        <LeadForm title="Заявка на оборудование" subtitle="Укажите оборудование, стоимость и желаемый срок." context="equipment" kind="lead" />
      </section>

      {/* SUPPLIERS */}
      <section id="suppliers" className="bg-slate-50 border-y border-line scroll-mt-20">
        <div className="v2-container py-14 sm:py-20">
          <div className="inline-flex items-center gap-2 rounded-full border border-brand-light bg-white px-3 py-1.5 text-xs font-semibold text-brand">Производителям и поставщикам</div>
          <h2 className="v2-h2 mt-4">Разместите своё оборудование в каталоге MD</h2>
          <p className="mt-2 text-ink-2 max-w-2xl">Покупатель получает оборудование в аренду с выкупом, вы продаёте его без рассрочки со своей стороны: MD выкупает оборудование для клиента. Размещение платное, за каждое объявление.</p>
          <div className="mt-8 grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {EQUIPMENT_TARIFFS.map(t => (
              <div key={t.id} className={`v2-card p-5 flex flex-col ${t.highlight ? 'border-brand ring-4 ring-brand/10' : ''}`}>
                <div className="flex items-center justify-between">
                  <div className="font-bold text-ink">{t.name}</div>
                  {t.badge && <span className="text-[11px] font-semibold px-2 py-1 rounded-full bg-brand-light text-brand">{t.badge}</span>}
                </div>
                <div className="mt-3 text-3xl font-extrabold text-ink tabular-nums">{fmt(t.price)} ₸</div>
                <div className="text-xs text-ink-3">{t.period}</div>
                <p className="mt-3 text-sm text-ink-2 leading-relaxed flex-1">{t.desc}</p>
                <Button href="#supplier-form" variant={t.highlight ? 'primary' : 'secondary'} className="mt-4" full>{t.id === 'base' ? 'Разместить' : 'Подключить'}</Button>
              </div>
            ))}
          </div>
          <div className="mt-6 text-xs text-ink-3">Цены указаны в тенге. Объявление публикуется после оплаты размещения, услуги продвижения активируются после их оплаты.</div>

          <div id="supplier-form" className="mt-12 grid lg:grid-cols-[0.8fr_1.2fr] gap-8 items-start scroll-mt-24">
            <div>
              <h3 className="text-xl sm:text-2xl font-extrabold tracking-tight text-ink">Как разместить оборудование</h3>
              <ol className="mt-5 space-y-4">
                {[['Заявка', 'Заполните форму: компания, оборудование, цена и контакт.'], ['Материалы и счёт', 'Менеджер запросит фото, спецификации и прайс-лист и выставит счёт.'], ['Публикация', 'После оплаты размещения карточка появляется в каталоге. Продвижение подключается отдельно.'], ['Сделка', 'Клиент оформляет аренду с выкупом, MD приобретает оборудование у вас.']].map(([t, d], i) => (
                  <li key={t} className="flex gap-3"><span className="w-7 h-7 shrink-0 rounded-full bg-brand-light text-brand text-xs font-bold flex items-center justify-center">{i + 1}</span><div><div className="font-bold text-ink">{t}</div><div className="text-sm text-ink-2 mt-0.5">{d}</div></div></li>
                ))}
              </ol>
            </div>
            <SupplierForm />
          </div>
        </div>
      </section>

      <section className="v2-container py-14 sm:py-20">
        <div className="grid lg:grid-cols-[0.8fr_1.2fr] gap-8">
          <div><h2 className="v2-h2">Частые вопросы</h2><p className="mt-2 text-ink-2">Не нашли ответ? Напишите нам, отвечаем в рабочее время.</p><Button href="/messages" variant="secondary" className="mt-5">Задать вопрос</Button></div>
          <Faq items={FAQ} />
        </div>
      </section>
    </>
  );
}
