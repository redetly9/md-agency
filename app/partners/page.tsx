import { ArrowRight, Users, Building2, Factory, Umbrella, Scale, Check } from 'lucide-react';
import Button from '@/components/v2/Button';
import LeadForm from '@/components/v2/LeadForm';
import Faq from '@/components/v2/Faq';

export const metadata = { title: 'Партнёрам — MD', description: 'Партнёрская программа MD для риэлторов, агентств недвижимости, застройщиков, производителей оборудования, оценщиков и страховых компаний.' };

const TYPES: [JSX.Element, string, string, string[], string][] = [
  [<Users key="1" />, 'Риэлторам и агентствам', 'Приводите клиентов, которым банк отказал в ипотеке, и продавайте им квартиры по аренде с выкупом.', ['Клиент без справок о доходах и кредитной истории', 'Сделка не зависит от одобрения банка', 'Объекты агентства в каталоге MD'], '/sellers'],
  [<Building2 key="2" />, 'Застройщикам', 'Продавайте готовые квартиры покупателям, которым не подходит ипотека: MD выкупает объект под клиента.', ['Дополнительный канал продаж', 'Расчёт с MD как с юридическим лицом', 'Размещение объектов в каталоге'], '/sellers'],
  [<Factory key="3" />, 'Производителям оборудования', 'Размещайте оборудование в каталоге: покупатели получают его в аренду с выкупом на срок до 30 лет.', ['Платное размещение, как на классифайдах', 'Продвижение карточек в выдаче', 'Заявки покупателей через MD'], '/equipment#suppliers'],
  [<Scale key="4" />, 'Оценщикам и юристам', 'Каждая сделка проходит независимую оценку и юридическую проверку — нам нужны партнёры в городах присутствия.', ['Стабильный поток однотипных заказов', 'Понятные требования к отчёту', 'Работа по договору'], '#partner'],
  [<Umbrella key="5" />, 'Страховым компаниям', 'Объекты и оборудование по программе страхуются. Ищем партнёров по страхованию имущества.', ['Квартиры и промышленное оборудование', 'Долгие сроки договоров', 'Единый стандарт сделки'], '#partner'],
];

const FAQ = [
  { q: 'Как стать партнёром?', a: 'Оставьте заявку внизу страницы и укажите, чем занимаетесь. Менеджер свяжется, расскажет условия и пришлёт партнёрский договор.' },
  { q: 'Какое вознаграждение у риэлтора?', a: 'Размер и порядок выплаты фиксируются в партнёрском договоре до начала работы и зависят от формата сотрудничества.' },
  { q: 'В каких городах вы работаете?', a: 'Астана, Алматы, Шымкент, Караганда, Актобе.' },
  { q: 'Можно ли передать клиента онлайн?', a: 'Да. Клиент проходит предварительное одобрение на сайте за пару минут, а вы указываете себя в комментарии к заявке.' },
];

export default function PartnersPage() {
  return (
    <>
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(50%_60%_at_100%_0%,#E6F4EC_0%,rgba(230,244,236,0)_70%)]" />
        <div className="v2-container pt-10 pb-10 sm:pt-16">
          <div className="inline-flex items-center gap-2 rounded-full border border-brand-light bg-brand-soft px-3 py-1.5 text-xs font-semibold text-brand">Партнёрам</div>
          <h1 className="v2-h1 mt-5 max-w-3xl">Зарабатывайте вместе с MD <span className="text-brand">на сделках аренды с выкупом</span></h1>
          <p className="mt-5 text-lg text-ink-2 max-w-2xl leading-relaxed">MD покупает квартиры и оборудование для клиентов, которым не подходит банк. Нам нужны те, кто приводит клиентов, продаёт объекты и сопровождает сделки.</p>
          <div className="mt-8 flex flex-col sm:flex-row gap-3">
            <Button size="lg" href="#partner">Стать партнёром <ArrowRight size={18} /></Button>
            <Button size="lg" variant="secondary" href="/arenda-s-vykupom">Условия программы</Button>
          </div>
        </div>
      </section>

      <section className="bg-slate-50 border-y border-line">
        <div className="v2-container py-14 sm:py-20">
          <h2 className="v2-h2">Кому подходит</h2>
          <div className="mt-8 grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {TYPES.map(([icon, t, d, points, href]) => (
              <div key={t} className="v2-card p-5 flex flex-col">
                <span className="w-11 h-11 rounded-xl bg-brand-light text-brand flex items-center justify-center">{icon}</span>
                <div className="mt-4 font-bold text-ink text-lg">{t}</div>
                <div className="mt-1.5 text-sm text-ink-2 leading-relaxed">{d}</div>
                <ul className="mt-4 space-y-2 text-sm text-ink-2 flex-1">{points.map(p => <li key={p} className="flex gap-2"><Check size={16} className="text-brand shrink-0 mt-0.5" />{p}</li>)}</ul>
                <Button href={href} variant="secondary" className="mt-5" full>Подробнее</Button>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="v2-container py-14 sm:py-20">
        <h2 className="v2-h2">Как начать</h2>
        <div className="mt-8 grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {[['Заявка', 'Оставляете контакт и пишете, чем занимаетесь.'], ['Условия', 'Менеджер рассказывает формат работы и присылает партнёрский договор.'], ['Клиент или объект', 'Передаёте клиента, квартиру или оборудование. MD проверяет и оценивает.'], ['Сделка', 'MD проводит сделку и рассчитывается с вами по договору.']].map(([t, d], i) => (
            <div key={t} className="v2-card p-5"><div className="text-xs font-bold text-ink-3">0{i + 1}</div><div className="mt-2 font-bold text-ink">{t}</div><div className="mt-1.5 text-sm text-ink-2 leading-relaxed">{d}</div></div>
          ))}
        </div>
      </section>

      <section id="partner" className="bg-slate-50 border-t border-line scroll-mt-20">
        <div className="v2-container py-14 grid lg:grid-cols-[0.8fr_1.2fr] gap-8 items-start">
          <div><h2 className="v2-h2">Стать партнёром</h2><p className="mt-3 text-ink-2">Напишите, кто вы: риэлтор, агентство, застройщик, производитель, оценщик или страховая компания.</p><div className="mt-8"><Faq items={FAQ} /></div></div>
          <LeadForm title="Заявка партнёра" subtitle="Ответим в рабочее время и пришлём условия." context="partners" kind="lead" role="partner" />
        </div>
      </section>
    </>
  );
}
