import { Mail, Phone, MessageCircle } from 'lucide-react';
import Faq from '@/components/v2/Faq';
import LeadForm from '@/components/v2/LeadForm';
import { CONTACT } from '@/components/v2/contacts';

export const metadata = { title: 'Вопросы и ответы — MD' };

const FAQ = [
  { q: 'Как получить квартиру в «Аренду с выкупом»?', a: `Чтобы получить квартиру в аренду с выкупом, нужно:

• Выбрать квартиру из доступных предложений MD.
• Зарегистрироваться и подать заявку.
• Внести первоначальный взнос согласно условиям программы.
• Заключить договор аренды с последующим выкупом.
• Заселиться в квартиру и ежемесячно оплачивать аренду и платежи в счёт выкупа.
• После выполнения условий договора стать полноправным собственником квартиры.

MD — возможность жить в собственной будущей квартире уже сегодня, оплачивая её стоимость постепенно.` },
  { q: 'Нужно ли подтверждать доход?', a: 'Нет. Мы не запрашиваем справки о доходах. Решение принимается по первоначальному взносу и выбранной квартире.' },
  { q: 'Из чего состоит ежемесячный платёж?', a: 'Из выкупа, который равными долями идёт в вашу собственность, и аренды от остатка. Аренда снижается ступенями: первая треть срока 0,8% в месяц, вторая 0,4%, третья 0,168%.' },
  { q: 'Какой первоначальный взнос?', a: 'От 30% до 50% стоимости квартиры. Чем больше взнос, тем ниже ежемесячный платёж.' },
  { q: 'На какой срок можно оформить?', a: 'От 5 до 30 лет. Досрочный выкуп возможен в любой момент.' },
  { q: 'Что будет, если я захочу выйти из договора?', a: 'Накопленные платежи в счёт выкупа остаются вашими. Взаиморасчёты производятся по условиям договора.' },
  { q: 'Можно ли предложить свою квартиру?', a: 'Да. Мы проверим объект, договоримся с собственником и оформим сделку по той же схеме.' },
  { q: 'Какие расходы оплачиваются отдельно?', a: 'Консультация 35 000 ₸, комиссия за оформление 10% от стоимости объекта, оценка, страховка и нотариальные услуги оплачиваются арендатором.' },
  { q: 'Чем это лучше ипотеки?', a: 'Без подтверждения дохода, без депозита и очередей, срок до 30 лет, платёж снижается со временем. Квартира фиксируется по сегодняшней цене.' },
];

export default function MessagesPage() {
  return (
    <div className="v2-container py-8 sm:py-14">
      <div className="inline-flex items-center gap-2 rounded-full border border-brand-light bg-brand-soft px-3 py-1.5 text-xs font-semibold text-brand"><MessageCircle size={14} /> Сообщения</div>
      <h1 className="v2-h1 mt-4">Вопросы и ответы</h1>
      <p className="mt-3 text-ink-2 max-w-2xl">Для клиентов, инвесторов и партнёров. Если не нашли ответ, напишите нам, отвечаем в рабочее время.</p>

      <div className="mt-10 grid lg:grid-cols-[1.2fr_0.8fr] gap-8 items-start">
        <Faq items={FAQ} />
        <div className="space-y-4 lg:sticky lg:top-24">
          <LeadForm title="Задать вопрос" subtitle="Клиентам, инвесторам и партнёрам. Ответим по указанному контакту." context="messages" kind="question" />
          <div className="v2-card p-5 space-y-3 text-sm">
            <a href={CONTACT.phoneHref} className="flex items-center gap-3 text-ink-2 hover:text-brand"><Phone size={18} className="text-brand" /> {CONTACT.phone}</a>
            <a href={`mailto:${CONTACT.email}`} className="flex items-center gap-3 text-ink-2 hover:text-brand"><Mail size={18} className="text-brand" /> {CONTACT.email}</a>
            <a href={`https://api.whatsapp.com/send?phone=${CONTACT.whatsapp}`} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 text-ink-2 hover:text-brand"><MessageCircle size={18} className="text-brand" /> Написать в WhatsApp</a>
          </div>
        </div>
      </div>
    </div>
  );
}
