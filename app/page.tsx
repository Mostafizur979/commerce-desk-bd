import Image from "next/image";
import Link from "next/link";
import { Fragment } from "react";
import { ContactForm } from "./components/ContactForm";
import { Features } from "./components/Features";
import { Footer } from "./components/Footer";
import { Header } from "./components/Header";
import { Icon } from "./components/Icon";
import { PosTour } from "./components/PosTour";
import { Screen, Window } from "./components/Screen";
import { Steps, Switcher } from "./components/Switcher";
import { ThemeSwitcher } from "./components/ThemeSwitcher";
import { clients, contact, developer, faqs, modules, orderSteps, reports, templates } from "./content";
import technology from "./technology.json";
import groups from "./tour/screens.json";

const wrap = "mx-auto max-w-7xl px-5 lg:px-8";
const h2 = "text-[clamp(2.1rem,4vw,3.2rem)]";
const total = groups.reduce((n, g) => n + g.shots.length, 0);

const facts = [[templates.length, "store templates"], [total, "screens"], [4, "admin languages"]];

const parts = [
  ["Your online store", "Where customers buy", ["Home, category and product pages", "Cart, checkout and cash on delivery", "Order tracking with the invoice code"], "bg-deep text-white shadow-[0_30px_50px_-28px_rgb(7_56_45/0.8)]"],
  ["Your desk", "Where your team works", ["POS, invoices and online orders", "Products, stock and purchases", "Couriers, customers and staff"], "card"],
  ["Your books", "Where the money settles", ["Cash, bank and mobile accounts", "What each courier still owes", "Journal vouchers and reports"], "border border-sun/50 bg-peach"],
] as const;

/** The same demo sale as on the POS screenshot. */
const sale = [["Amazon Echo Plus", "5,850"], ["Apple Airpods", "650"], ["Classic Watch", "7,860"]];

/** Heading on the left, short text on the right. */
function Intro({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="reveal mb-10 grid items-end gap-5 lg:mb-14 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:gap-16">
      <h2 className={h2}>{title}</h2>
      <p className="text-lg text-muted">{children}</p>
    </div>
  );
}

export default function Home() {
  return (
    <>
      <Header />
      <main id="top">
        <section className="ruled overflow-hidden">
          <div className={`${wrap} grid items-center gap-14 pb-20 pt-12 lg:grid-cols-[minmax(0,6fr)_minmax(0,7fr)] lg:gap-10 lg:pb-28 lg:pt-20`}>
            <div>
              <h1 className="text-[clamp(2.7rem,5.2vw,4.4rem)]">Your shop and website, <span className="text-[#b9560c]">run from one desk.</span></h1>
              <p className="mt-6 max-w-[34rem] text-xl leading-relaxed text-muted">
                Commerce Desk BD joins your counter, stock, courier cash, accounts and online store in one system, made for shops in Bangladesh.
              </p>
              <div className="mt-9 flex flex-wrap gap-3">
                <a href="#contact" className="btn btn-sun">Get a price<Icon name="next" /></a>
                <Link href="/tour" className="btn btn-line">See all {total} screens</Link>
              </div>
              <dl className="mt-9 flex flex-wrap gap-x-7 gap-y-2 text-base text-muted">
                {facts.map(([n, label]) => <div key={label} className="flex flex-row-reverse gap-1.5"><dt>{label}</dt><dd className="font-semibold text-ink">{n}</dd></div>)}
              </dl>
            </div>
            <div className="relative pb-[20%] pt-[9%] [transform:perspective(1800px)_rotateX(4deg)_rotateY(-9deg)_rotateZ(1deg)] xl:-mr-16">
              <Window src="/tour/sales/05.webp" alt="Online orders in the admin panel" sizes="(min-width: 1024px) 780px, 100vw" preload className="ml-[12%] animate-arrive">
                <span aria-hidden className="absolute left-[16.6%] right-[1%] top-[19.4%] h-[5.2%] animate-wipe rounded-sm bg-sun/40 mix-blend-multiply [animation-delay:1.1s]" />
              </Window>
              <Window src="/tour/sales/04.webp" alt="POS screen with products, customer and cart" sizes="(min-width: 1024px) 480px, 70vw" preload className="absolute bottom-0 left-0 w-[60%] animate-arrive [animation-delay:0.1s]" />
              <div aria-hidden className="card absolute left-[2%] top-0 flex animate-pop items-center gap-3 p-2.5 shadow-[0_18px_36px_-16px_rgb(15_42_36/0.45)] [animation-delay:0.7s] sm:p-4">
                <span className="grid size-9 place-items-center rounded-lg bg-peach text-[#b9560c] sm:size-11"><Icon name="parcel" /></span>
                <span className="text-xs leading-snug text-muted sm:text-sm">New order from Rahim Uddin<b className="block text-base font-semibold text-ink sm:text-xl">BDT 31,080</b></span>
              </div>
              <div aria-hidden className="card absolute right-[2%] top-[2%] hidden animate-pop items-center gap-3 px-4 py-3 shadow-[0_18px_36px_-16px_rgb(15_42_36/0.45)] [animation-delay:0.9s] sm:flex lg:hidden xl:flex">
                <span className="flex -space-x-2 text-brand">{templates.slice(0, 4).map((t) => <span key={t.id} className="grid size-8 place-items-center rounded-full border border-line bg-white"><Icon name={t.icon!} className="size-4" /></span>)}</span>
                <span className="text-sm leading-tight text-muted"><b className="block font-semibold text-ink">{templates.length} store templates</b>one system</span>
              </div>
              <div aria-hidden className="absolute bottom-[-4%] right-[3%] w-[34%] animate-print drop-shadow-[0_16px_20px_rgb(15_42_36/0.3)]">
                <div className="receipt px-2 pt-2 font-mono text-[0.5rem] leading-relaxed sm:px-4 sm:pt-4 sm:text-xs sm:leading-loose">
                  <p className="mb-1 flex justify-between border-b border-dashed border-line text-muted"><span>New order</span><span>Items 3</span></p>
                  {sale.map(([name, price]) => <p key={name} className="flex justify-between gap-2 whitespace-nowrap"><span className="truncate">{name}</span><span>{price}</span></p>)}
                  <p className="mt-1 flex justify-between border-t border-dashed border-line text-brand"><span>Discount</span><span>-1,700</span></p>
                  <p className="flex justify-between font-bold"><span>Total</span><span>12,660</span></p>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section aria-label="Clients" className="border-y border-line bg-white">
          <div className={`${wrap} flex flex-col items-center justify-between gap-7 py-8 md:flex-row`}>
            <p className="text-lg font-medium text-muted">Used by businesses in Bangladesh</p>
            <ul className="flex flex-wrap items-center justify-center gap-x-12 gap-y-6">
              {clients.map((c) => <li key={c.name}><Image src={c.logo} alt={c.name} width={c.w} height={c.h} className={`w-auto ${c.w === c.h ? "h-20" : c.h < 100 ? "h-9" : "h-16"}`} /></li>)}
            </ul>
          </div>
        </section>

        <section className="py-20 lg:py-28">
          <div className={wrap}>
            <Intro title="Three jobs that usually live in three places">A website here, a sales notebook there, and courier cash in a spreadsheet. Commerce Desk BD keeps them on the same products, customers and orders.</Intro>
            <ul className="grid lg:grid-cols-[1fr_5rem_1fr_5rem_1fr]">
              {parts.map(([title, sub, list, look], i) => (
                <Fragment key={title}>
                  {i > 0 && <li aria-hidden className="flow h-12 max-lg:mx-auto max-lg:w-20 max-lg:rotate-90 lg:h-auto"><span className="relative grid size-9 place-items-center rounded-lg border border-line bg-white"><Icon name="next" className="size-4" /></span></li>}
                  <li className={`rounded-2xl p-7 ${look}`}>
                    <h3 className="text-2xl font-semibold tracking-tight">{title}</h3>
                    <p className="mt-1 opacity-80">{sub}</p>
                    <ul className="mt-6 grid gap-3">{list.map((x) => <li key={x} className="flex gap-2.5"><Icon name="check" className={`mt-1 size-5 ${i ? "text-[#b9560c]" : "text-sun"}`} />{x}</li>)}</ul>
                  </li>
                </Fragment>
              ))}
            </ul>
          </div>
        </section>

        <section id="templates" className="border-y border-line bg-white py-20 lg:py-28">
          <div className={wrap}>
            <Intro title="Store templates for five kinds of shop">Each one is a full store, from the home page to order tracking. Change your mind later and your products stay where they are.</Intro>
            <Switcher items={templates} />
          </div>
        </section>

        <section id="features" className="overflow-x-clip py-20 lg:py-28">
          <div className={wrap}>
            <Intro title="Everything behind the counter, up to the accounts">{modules.length} areas cover the day, from the first sale to the closing cash. Select one to see its screens.</Intro>
            <Features />
          </div>
        </section>

        <section id="pos" className="bg-stone py-20 lg:py-28">
          <div className={wrap}>
            <h2 className={`${h2} mx-auto max-w-3xl text-center`}>A billing screen for a busy counter</h2>
            <p className="mx-auto mt-5 max-w-2xl text-center text-lg text-muted">Categories, products, customer and cart sit on one screen, so a sale never needs a second page. Select a part to look closer.</p>
            <PosTour />
          </div>
        </section>

        <section id="order" className="overflow-x-clip py-20 lg:py-28">
          <div className={wrap}>
            <Intro title="Follow one order from checkout to cash in hand">With cash on delivery, the sale is not finished when the parcel leaves. Commerce Desk BD stays with it until the courier has paid you.</Intro>
            <Steps items={orderSteps} />
          </div>
        </section>

        <section id="reports" className="border-t border-line bg-[#edf3f0] py-20 lg:py-28">
          <div className={wrap}>
            <Intro title="Reports that answer the usual questions">What is left on the shelf, who still owes you, and which products people look at.</Intro>
            <div className="grid gap-5 lg:grid-cols-[minmax(0,8fr)_minmax(0,5fr)]">
              <div className="card overflow-hidden pl-6 pt-7 sm:pl-9">
                <h3 className="text-2xl font-semibold tracking-tight">Stock in, out and in hand</h3>
                <p className="mb-7 mt-1.5 pr-6 text-muted">Every product and variation on one page.</p>
                <Screen src="/tour/products/13.webp" alt="Stock report with stock in, stock out and current stock" sizes="(min-width: 1024px) 740px, 100vw" className="rounded-tl-xl border-l border-t border-line" />
              </div>
              <div className="rounded-2xl bg-deep p-7 text-white sm:p-9">
                <h3 className="text-2xl font-semibold tracking-tight">Ready when you open them</h3>
                <ul className="mt-5">
                  {reports.map((r) => <li key={r.title} className="border-t border-white/15"><Link href={r.href} className="group flex items-center justify-between gap-4 py-4"><span><span className="block text-lg font-semibold transition-colors group-hover:text-sun">{r.title}</span><span className="text-mint">{r.text}</span></span><Icon name="next" className="size-5 text-sun transition-transform duration-300 ease-out group-hover:translate-x-1" /></Link></li>)}
                </ul>
              </div>
            </div>
          </div>
        </section>

        <ThemeSwitcher>
          <h2 className={h2}>Your brand color, changed in a minute</h2>
          <p className="mt-6 text-lg text-white/90">Try the colors here. In the real system you start from a preset or your own color, watch a live preview, then save.</p>
          <p className="mt-4 text-lg text-white/90">The admin panel has its own theme too, including the font. <Link href="/tour#themes" className="font-semibold text-white underline underline-offset-4 hover:no-underline">See more themes</Link></p>
        </ThemeSwitcher>

        <section id="languages" className="pb-20 pt-6 lg:pb-28 lg:pt-8">
          <div className={`${wrap} grid items-center gap-12 lg:grid-cols-2 lg:gap-16`}>
            <div>
              <h2 className={h2}>Work in the language your team speaks</h2>
              <p className="mt-5 max-w-xl text-lg text-muted">The admin panel comes in four languages, with a right-to-left layout for Arabic. Your customers get the store in English and Bangla.</p>
            </div>
            <ul className="grid grid-cols-2 gap-4 text-center text-[clamp(1.7rem,3.2vw,2.5rem)] font-semibold *:grid *:h-32 *:place-items-center *:rounded-2xl sm:*:h-40">
              <li className="bg-deep text-white">English</li><li lang="bn" className="card">বাংলা</li><li lang="hi" className="card">हिन्दी</li><li lang="ar" dir="rtl" className="border border-sun/50 bg-peach">العربية</li>
            </ul>
          </div>
        </section>

        <section id="tour" className="border-y border-line bg-white py-20 lg:py-28">
          <div className={wrap}>
            <Intro title="Look around the whole system">All {total} screens are here, in {groups.length} groups, with demo products. Select a group to see every page in it full size.</Intro>
            <ul className="grid gap-x-6 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
              {groups.slice(1).map((g) => (
                <li key={g.id}>
                  <Link href={`/tour#${g.id}`} className="group block">
                    <span className="block overflow-hidden rounded-xl border border-line"><Screen src={g.shots[{ business: 5, settings: 9, sales: 1 }[g.id] ?? 0].src} alt="" sizes="(min-width: 1024px) 390px, (min-width: 640px) 50vw, 100vw" className="transition-transform duration-500 ease-out group-hover:scale-[1.04]" /></span>
                    <span className="mt-2.5 block font-semibold group-hover:text-brand">{g.title} <span className="font-normal text-muted">{g.shots.length} screens</span></span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section id="technology" className="bg-stone py-20 lg:py-28">
          <div className={wrap}>
            <Intro title="The technology behind it">Well-known tools that other developers can read and maintain, so your system does not depend on one person.</Intro>
            <div className="grid gap-x-10 gap-y-9 lg:grid-cols-2">
              {technology.map((g) => (
                <div key={g.title}>
                  <h3 className="text-xl font-semibold tracking-tight">{g.title}</h3><p className="text-base text-muted">{g.text}</p>
                  <ul className="mt-4 grid grid-cols-2 gap-3">
                    {g.items.map((t) => (
                      <li key={t.name} className="card flex items-center gap-3 p-3">
                        <svg viewBox={t.viewBox} fill={t.color} className="size-7 shrink-0" aria-hidden><path d={t.d} /></svg>
                        <span className="min-w-0 text-base leading-snug"><b className="block font-semibold">{t.name}</b><span className="text-sm text-muted">{t.use}</span></span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="developer" className="py-20 lg:py-28">
          <div className={`${wrap} grid items-center gap-10 lg:grid-cols-[minmax(0,4fr)_minmax(0,8fr)] lg:gap-16`}>
            <div className="max-w-sm overflow-hidden rounded-2xl border border-line bg-linear-to-bl from-peach to-stone px-4 pt-8">
              <Image src={developer.photo} alt={developer.name} width={553} height={542} sizes="380px" className="h-auto w-full" />
            </div>
            <div>
              <h2 className="text-xl font-semibold tracking-normal text-muted">Designed and developed by</h2>
              <p className={`${h2} mt-1 font-semibold leading-tight tracking-tighter`}>{developer.name}</p>
              <p className="mt-2 text-xl font-semibold text-brand">{developer.title}, {developer.location}</p>
              <p className="mt-5 max-w-2xl text-xl text-muted">{developer.about}</p>
              <div className="mt-8 flex flex-wrap gap-3">
                <a href={developer.portfolio} className="btn btn-sun"><Icon name="portfolio" />View portfolio</a>
                <a href={developer.linkedin} className="btn btn-line"><Icon name="linkedin" />LinkedIn</a>
                <a href={developer.github} className="btn btn-line"><Icon name="github" />GitHub</a>
              </div>
            </div>
          </div>
        </section>

        <section id="faq" className="border-t border-line bg-white py-20 lg:py-28">
          <div className={`${wrap} grid gap-10 lg:grid-cols-[minmax(0,4fr)_minmax(0,8fr)]`}>
            <div>
              <h2 className={h2}>Questions shop owners ask</h2>
              <div className="mt-8 rounded-2xl border border-line bg-paper p-5">
                <h3 className="text-lg font-semibold">Still not sure?</h3>
                <p className="text-base text-muted">Ask about your own shop before you decide.</p>
                {([["whatsapp", "Ask on WhatsApp", contact.phone, `https://wa.me/${contact.whatsapp}`], ["mail", "Send an email", contact.email, `mailto:${contact.email}`]] as const).map(([icon, label, value, href]) => (
                  <a key={href} href={href} className="card mt-3 flex items-center gap-3 p-3 transition-colors hover:border-ink">
                    <span className="grid size-10 shrink-0 place-items-center rounded-lg bg-peach text-[#b9560c]"><Icon name={icon} /></span>
                    <span className="min-w-0 text-sm text-muted"><b className="block text-base font-semibold text-ink">{label}</b><span className="break-all">{value}</span></span>
                  </a>
                ))}
              </div>
            </div>
            <div>
              {faqs.map(([q, a]) => (
                <details key={q} name="faq" className="group border-t border-line last:border-b">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-5 text-lg font-semibold transition-colors hover:text-brand [&::-webkit-details-marker]:hidden">
                    {q}<span className="grid size-9 shrink-0 place-items-center rounded-lg border border-line bg-paper transition-colors group-open:bg-deep group-open:text-white"><Icon name="plus" className="size-5 transition-transform duration-300 ease-out group-open:rotate-45" /></span>
                  </summary>
                  <p className="max-w-2xl pb-6 text-muted">{a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        <section id="contact" className="ruled border-t border-line py-20 lg:py-28">
          <div className={`${wrap} grid items-start gap-12 lg:grid-cols-2`}>
            <div>
              <h2 className={h2}>Tell us what you sell</h2>
              <p className="mt-6 max-w-lg text-lg text-muted">We will show you the template that fits, walk you through the admin panel, and send a price.</p>
              <p className="mt-9 grid gap-2 text-xl font-semibold">
                <a href={`tel:${contact.tel}`} className="flex w-fit items-center gap-3 underline decoration-sun decoration-2 underline-offset-6 hover:text-brand"><Icon name="call" className="size-5 text-[#b9560c]" />{contact.phone}</a>
                <a href={`mailto:${contact.email}`} className="flex w-fit items-center gap-3 break-all underline decoration-sun decoration-2 underline-offset-6 hover:text-brand"><Icon name="mail" className="size-5 text-[#b9560c]" />{contact.email}</a>
              </p>
            </div>
            <ContactForm />
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
