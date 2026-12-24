import Link from 'next/link';
import { ArrowRight, ShieldCheck, Percent, CalendarDays, UserCheck, Search, FileSignature, KeyRound, Home, Check, X, Factory, Phone, Mail } from 'lucide-react';
import Button from '@/components/v2/Button';
import MiniCalc from '@/components/v2/MiniCalc';
import ListingsPreview from '@/components/v2/ListingsPreview';
import Faq from '@/components/v2/Faq';
import T from '@/components/v2/T';
import { CONTACT } from '@/components/v2/contacts';
import RefundExplainer from '@/components/v2/RefundExplainer';

const FAQ = [
  { q: 'Как получить квартиру в аренду с выкупом?', a: 'Выберите квартиру из предложений MD, пройдите предварительное одобрение, внесите первоначальный взнос от 30% и заключите договор аренды с последующим выкупом. Вы заселяетесь сразу и ежемесячно платите аренду и часть выкупа. После полной оплаты квартира переходит в вашу собственность.' },
  { q: 'Нужно ли подтверждать доход?', a: 'Нет. Мы не запрашиваем справки о доходах и не проверяем кредитную историю так, как это делает банк. Решение принимается по первоначальному взносу и выбранной квартире.' },
  { q: 'Из чего состоит платёж?', a: 'Из двух частей: выкуп, который равными долями идёт в вашу собственность, и аренда от остатка. Аренда снижается ступенями: первая треть срока 0,8% в месяц, вторая 0,4%, третья 0,168%.' },
  { q: 'Что будет, если я захочу выйти из договора?', a: 'Накопленные платежи в счёт выкупа остаются вашими. Взаиморасчёты производятся по условиям договора, вы вправе вернуть накопленные средства.' },
  { q: 'Чем это лучше ипотеки?', a: 'Без подтверждения дохода, без депозита и очередей, срок до 30 лет, платёж снижается со временем. Квартира фиксируется по сегодняшней цене.' },
];

const LD = [
  { '@context': 'https://schema.org', '@type': 'Organization', name: 'MD', alternateName: 'md.kz', url: 'https://marketplacedeposit.com', logo: 'https://marketplacedeposit.com/opengraph-image', areaServed: 'KZ', telephone: '+77077004114', email: 'capital61@gmail.com' },
  { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: FAQ.map(f => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })) },
];

export default function HomePage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(LD) }} />
      {/* HERO */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(60%_50%_at_80%_0%,#E6F4EC_0%,rgba(230,244,236,0)_70%)]" />
        <div className="v2-container pt-10 pb-12 sm:pt-16 sm:pb-20 grid lg:grid-cols-[1.1fr_0.9fr] gap-10 items-center">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-brand-light bg-brand-soft px-3 py-1.5 text-xs font-semibold text-brand">
              <span className="w-1.5 h-1.5 rounded-full bg-brand" /> <T k="hero.badge" />
            </div>
            <h1 className="v2-h1 mt-5"><T k="hero.h1a" /> <span className="text-brand"><T k="hero.h1b" /></span></h1>
            <p className="mt-5 text-lg text-ink-2 max-w-xl leading-relaxed">
              <T k="hero.p" />
            </p>
            <div className="mt-8 grid grid-cols-1 sm:grid-cols-3 gap-3 max-w-2xl">
              <Button size="lg" href="/catalog"><T k="hero.choose" /> <ArrowRight size={18} className="shrink-0" /></Button>
              <Button size="lg" variant="secondary" href="/sellers"><T k="hero.sell" /></Button>
              <Button size="lg" variant="secondary" href="/investors"><T k="hero.invest" /></Button>
              <div className="sm:col-span-3 grid grid-cols-1 sm:grid-cols-2 gap-3">
                <Button size="lg" variant="secondary" href="/equipment#conditions"><T k="hero.eqChoose" /></Button>
                <Button size="lg" variant="secondary" href="/equipment#suppliers"><T k="hero.eqSell" /></Button>
              </div>
            </div>
            <Link href="/start" className="mt-4 inline-flex items-center gap-1 text-brand font-semibold"><T k="hero.cta" /> <ArrowRight size={16} /></Link>
            <div className="mt-8 grid grid-cols-1 xs:grid-cols-3 gap-2 max-w-lg">
              {[
                [<UserCheck key="1" size={18} />, <T key="t1" k="hero.f1" />],
                [<Percent key="2" size={18} />, <T key="t2" k="hero.f2" />],
                [<CalendarDays key="3" size={18} />, <T key="t3" k="hero.f3" />],
              ].map(([icon, t], i) => (
                <div key={i} className="flex items-center gap-2 text-sm text-ink-2"><span className="text-brand">{icon}</span>{t}</div>
              ))}
            </div>
          </div>

          {/* approval card */}
          <div className="relative">
            <div className="absolute -inset-3 sm:-inset-6 -z-10 rounded-[2rem] bg-brand-light/60 blur-2xl" />
            <div className="v2-card p-6 shadow-[0_30px_80px_-40px_rgba(11,122,75,0.45)]">
              <div className="flex items-center justify-between">
                <div className="text-sm text-ink-2"><T k="hero.card" /></div>
                <span className="text-[11px] font-semibold px-2 py-1 rounded-full bg-brand-light text-brand"><T k="hero.min" /></span>
              </div>
              <div className="mt-3 text-sm text-ink-3"><T k="hero.upto" /></div>
              <div className="text-3xl xs:text-4xl font-extrabold text-ink tabular-nums">42 000 000 ₸</div>
              <div className="mt-4 grid grid-cols-2 gap-3">
                <div className="rounded-xl bg-slate-50 p-3"><div className="text-[11px] text-ink-3"><T k="hero.monthly" /></div><div className="font-bold text-ink">от 317 200 ₸</div></div>
                <div className="rounded-xl bg-slate-50 p-3"><div className="text-[11px] text-ink-3"><T k="hero.down" /></div><div className="font-bold text-ink">12 600 000 ₸</div></div>
              </div>
              <div className="mt-4 space-y-2">
                {['Город: Астана', 'Срок: 30 лет', 'Без подтверждения дохода'].map(t => (
                  <div key={t} className="flex items-center gap-2 text-sm text-ink-2"><span className="w-5 h-5 rounded-full bg-brand-light text-brand flex items-center justify-center"><Check size={12} /></span>{t}</div>
                ))}
              </div>
              <Button href="/start" full className="mt-5"><T k="hero.calc" /></Button>
              <div className="mt-3 text-[11px] text-ink-3 text-center"><T k="hero.example" /></div>
            </div>
          </div>
        </div>
      </section>

      {/* STATS */}
      <section className="v2-container pb-4">
        <div className="grid grid-cols-1 xs:grid-cols-2 lg:grid-cols-4 gap-3">
          {[
            ['0,8% → 0,4% → 0,168%', 'stats.rent'],
            ['5–30 лет', 'stats.term'],
            ['−37%', 'stats.after'],
            ['30–50%', 'stats.down'],
          ].map(([v, k]) => (
            <div key={k} className="v2-card p-5"><div className="text-2xl sm:text-3xl font-extrabold text-brand tabular-nums leading-tight">{v}</div><div className="mt-2 text-sm text-ink-2"><T k={k} /></div></div>
          ))}
        </div>
      </section>

      {/* CONDITIONS */}
      <section id="conditions" className="v2-container py-14 sm:py-20 scroll-mt-20">
        <div className="flex items-end justify-between gap-4 flex-wrap">
          <div><h2 className="v2-h2"><T k="cond.h" /></h2><p className="mt-2 text-ink-2 max-w-2xl"><T k="cond.p" /></p></div>
          <Link href="/arenda-s-vykupom" className="text-brand font-semibold inline-flex items-center gap-1"><T k="cond.all" /> <ArrowRight size={16} /></Link>
        </div>
        <div className="mt-8 divide-y divide-line border-y border-line">
          {[
            ['Выкуп 5–30 лет', 'Вы заезжаете сразу и выкупаете квартиру ежемесячными платежами. Досрочный выкуп в любой момент по остатку.'],
            ['Взнос 30–50%', 'От стоимости квартиры. Без справок о доходах и проверки кредитной истории.'],
            ['Аренда снижается ступенями', 'Считается от остатка после взноса: 0,8% в месяц первую треть срока, 0,4% вторую, 0,168% третью. Выкуп идёт равными частями в вашу долю.'],
            ['Собственность после оплаты', 'Цена и условия фиксируются в договоре. После последнего платежа квартира переоформляется на вас.'],
          ].map(([t, d]) => (
            <div key={t} className="py-5 grid sm:grid-cols-[260px_1fr] gap-2 sm:gap-6"><div className="text-lg font-bold text-ink">{t}</div><div className="text-ink-2 leading-relaxed">{d}</div></div>
          ))}
        </div>
      </section>

      {/* HOW */}
      <section id="how" className="v2-container py-14 sm:py-20 scroll-mt-20">
        <h2 className="v2-h2"><T k="how.h" /></h2>
        <p className="mt-2 text-ink-2 max-w-2xl"><T k="how.p" /></p>
        <div className="mt-8 grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            [<Search key="1" />, 'Выберите квартиру', 'Из каталога MD или предложите свою. Мы проверим объект и зафиксируем цену.'],
            [<ShieldCheck key="2" />, 'Получите одобрение', 'Пять вопросов и персональный лимит. Без справок и визита в банк.'],
            [<FileSignature key="3" />, 'Подпишите договор и внесите взнос', 'Сначала договор, затем первоначальный взнос от 30% стоимости. Условия и ставка фиксируются на весь срок.'],
            [<KeyRound key="4" />, 'Заселяйтесь и выкупайте', 'Платите ежемесячно, доля в квартире растёт. После последнего платежа квартира ваша.'],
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
      </section>

      {/* REFUND */}
      <section id="refund" className="v2-container pb-14 sm:pb-20 scroll-mt-20">
        <div className="v2-card p-6 sm:p-8 border-brand-light bg-brand-soft">
          <div className="flex items-center gap-3">
            <span className="w-11 h-11 shrink-0 rounded-xl bg-white text-brand flex items-center justify-center"><ShieldCheck /></span>
            <h2 className="text-xl sm:text-2xl font-extrabold tracking-tight text-ink">Возврат средств</h2>
          </div>
          <p className="mt-4 text-ink-2 leading-relaxed max-w-3xl">Ваши деньги защищены договором. Первоначальный взнос вносится только после подписания договора аренды с выкупом, а порядок возврата прописан в нём заранее, ещё до оплаты.</p>
          <p className="mt-3 text-ink-2 leading-relaxed max-w-3xl">Если вы решите выйти из сделки, первоначальный взнос и платежи, внесённые в счёт выкупа, возвращаются в порядке и в сроки, указанные в договоре. Перед подписанием менеджер покажет этот раздел и ответит на все вопросы.</p>
          <div className="mt-6"><RefundExplainer /></div>
          <Link href="/legal" className="mt-5 inline-flex items-center gap-1 text-brand font-semibold">Как устроена сделка <ArrowRight size={16} /></Link>
        </div>
      </section>

      {/* CALC */}
      <section id="calc" className="bg-slate-50 border-y border-line scroll-mt-20">
        <div className="v2-container py-14 sm:py-20">
          <div className="flex items-end justify-between gap-4 flex-wrap">
            <div>
              <h2 className="v2-h2"><T k="calc.h" /></h2>
              <p className="mt-2 text-ink-2"><T k="calc.p" /></p>
            </div>
            <Link href="/arenda-s-vykupom#calculator" className="text-brand font-semibold inline-flex items-center gap-1"><T k="calc.full" /> <ArrowRight size={16} /></Link>
          </div>
          <div className="mt-8"><MiniCalc /></div>
          <div className="mt-6 grid sm:grid-cols-3 gap-3">
            {[['/arenda-s-vykupom#examples', 'Готовые примеры', 'Три квартиры с полной стоимостью'], ['/arenda-s-vykupom#early', 'Досрочный выкуп', 'Сколько останется доплатить'], ['/arenda-s-vykupom#rent-vs-own', 'Съём или выкуп', 'Что останется у вас через 10 лет']].map(([href, t, d]) => (
              <Link key={href} href={href} className="v2-card p-4 flex items-center justify-between gap-3 hover:border-brand transition"><div><div className="font-bold text-ink">{t}</div><div className="text-sm text-ink-2">{d}</div></div><ArrowRight size={18} className="text-brand shrink-0" /></Link>
            ))}
          </div>
        </div>
      </section>

      {/* CATALOG */}
      <section id="catalog" className="v2-container py-14 sm:py-20 scroll-mt-20">
        <div className="flex items-end justify-between gap-4 flex-wrap">
          <div>
            <h2 className="v2-h2"><T k="catalog.h" /></h2>
            <p className="mt-2 text-ink-2"><T k="catalog.p" /></p>
          </div>
          <Link href="/catalog" className="text-brand font-semibold inline-flex items-center gap-1"><T k="catalog.all" /> <ArrowRight size={16} /></Link>
        </div>
        <div className="mt-8"><ListingsPreview limit={9} all /></div>
      </section>

      {/* EQUIPMENT */}
      <section className="v2-container pb-14 sm:pb-20">
        <div className="v2-card p-6 sm:p-8 border-brand-light bg-brand-soft flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="flex items-start gap-4">
            <span className="w-11 h-11 shrink-0 rounded-xl bg-white text-brand flex items-center justify-center"><Factory /></span>
            <div>
              <h2 className="text-xl sm:text-2xl font-extrabold tracking-tight text-ink">Промышленное оборудование в аренду с выкупом</h2>
              <p className="mt-2 text-ink-2 leading-relaxed max-w-2xl">Новая рубрика: MD выкупает для вас оборудование у производителя. Срок от 5 до 30 лет, взнос от 35%, лимита по стоимости нет. Производителям — размещение в каталоге.</p>
            </div>
          </div>
          <div className="flex flex-col sm:flex-row gap-3 shrink-0">
            <Button size="lg" href="/equipment">Смотреть оборудование <ArrowRight size={18} /></Button>
            <Button size="lg" variant="secondary" href="/equipment#suppliers">Производителям</Button>
          </div>
        </div>
      </section>

      {/* COMPARE */}
      <section className="bg-ink text-ink">
        <div className="v2-container py-14 sm:py-20 grid lg:grid-cols-2 gap-10 items-center">
          <div>
            <h2 className="text-2xl sm:text-4xl font-bold tracking-tight">Честно про ипотеку</h2>
            <p className="mt-3 text-slate-300 leading-relaxed">Мы не обещаем «дешевле банка». Мы даём квартиру тем, кому банк отказал, и делаем платёж предсказуемым: он известен на 30 лет вперёд и только снижается.</p>
            <Button href="/start" variant="primary" size="lg" className="mt-7">Проверить, подхожу ли я</Button>
          </div>
          <div className="rounded-2xl border border-line overflow-hidden">
            <div className="grid grid-cols-[1.2fr_1fr_1fr] text-[11px] xs:text-xs sm:text-sm">
              <div className="p-2.5 sm:p-4 text-slate-400">Условие</div><div className="p-2.5 sm:p-4 font-bold text-brand-ring">MD</div><div className="p-2.5 sm:p-4 text-slate-400">Банк</div>
              {[
                ['Подтверждение дохода', true, false],
                ['Кредитная история', true, false],
                ['Срок', '30 лет', '19–25 лет'],
                ['Взнос', '30–50%', '20–50%'],
                ['Платёж', 'снижается', 'фиксированный'],
                ['Решение', '2 минуты', 'до 2 недель'],
              ].map(([k, a, b], i) => (
                <div key={i} className="contents">
                  <div className="p-4 border-t border-line text-slate-300">{k as string}</div>
                  <div className="p-4 border-t border-line font-semibold">{a === true ? <span className="inline-flex items-center gap-1 text-brand-ring"><Check size={16} /> не нужно</span> : (a as string)}</div>
                  <div className="p-4 border-t border-line text-slate-300">{b === false ? <span className="inline-flex items-center gap-1"><X size={16} /> требуется</span> : (b as string)}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="v2-container py-14 sm:py-20">
        <div className="grid lg:grid-cols-[0.8fr_1.2fr] gap-8">
          <div>
            <h2 className="v2-h2"><T k="faq.h" /></h2>
            <p className="mt-2 text-ink-2"><T k="faq.p" /></p>
            <Button href="/messages" variant="secondary" className="mt-5"><T k="faq.ask" /></Button>
          </div>
          <Faq items={FAQ} />
        </div>
      </section>

      {/* CTA */}
      <section className="v2-container pb-16">
        <div className="rounded-3xl bg-brand text-ink p-8 sm:p-12 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 overflow-hidden relative">
          <div className="absolute -right-20 -top-20 w-72 h-72 rounded-full bg-slate-100" />
          <div className="relative">
            <div className="text-xl xs:text-2xl sm:text-3xl font-extrabold tracking-tight"><T k="cta.h" /></div>
            <div className="mt-2 text-white/80"><T k="cta.p" /></div>
          </div>
          <Button href="/start" variant="dark" size="lg" className="relative bg-white !text-brand hover:bg-white/90"><T k="cta.btn" /> <ArrowRight size={18} /></Button>
        </div>
      </section>

      <footer className="border-t border-line">
        <div className="v2-container pt-8 text-sm text-ink-3 flex flex-wrap gap-x-4 gap-y-1">
          <span>Аренда с выкупом:</span>
          {[['astana', 'Астана'], ['almaty', 'Алматы'], ['shymkent', 'Шымкент'], ['karaganda', 'Караганда'], ['aktobe', 'Актобе']].map(([s, n]) => <Link key={s} href={`/gorod/${s}`} className="hover:text-ink">{n}</Link>)}
        </div>
        <div className="v2-container pt-4 text-sm text-ink-2 flex flex-wrap gap-x-5 gap-y-1">
          <a href={CONTACT.phoneHref} className="inline-flex items-center gap-1.5 font-semibold text-ink hover:text-brand"><Phone size={15} className="text-brand" />{CONTACT.phone}</a>
          <a href={`mailto:${CONTACT.email}`} className="inline-flex items-center gap-1.5 font-semibold text-ink hover:text-brand"><Mail size={15} className="text-brand" />{CONTACT.email}</a>
        </div>
        <div className="v2-container py-8 flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between text-sm text-ink-3">
          <div className="flex items-center gap-2"><span className="w-7 h-7 rounded-lg bg-brand text-ink text-[10px] font-extrabold flex items-center justify-center">MD</span>© {new Date().getFullYear()} md.kz · Rent · Live · Own</div>
          <div className="flex flex-wrap gap-x-5 gap-y-2">
            <Link href="/equipment" className="hover:text-ink">Оборудование</Link>
            <Link href="/sellers" className="hover:text-ink">Продавцам</Link>
            <Link href="/partners" className="hover:text-ink">Партнёрам</Link>
            <Link href="/about" className="hover:text-ink">О компании</Link>
            <Link href="/legal" className="hover:text-ink">Юридическая схема</Link>
            <Link href="/reviews" className="hover:text-ink">Отзывы</Link>
            <Link href="/investors" className="hover:text-ink">Инвесторам</Link>
            <Link href="/messages" className="hover:text-ink">Контакты</Link>
          </div>
        </div>
      </footer>
    </>
  );
}
