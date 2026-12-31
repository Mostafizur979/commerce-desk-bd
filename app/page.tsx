import Image from "next/image";
import Link from "next/link";
import { ContactForm } from "./components/ContactForm";
import { Features } from "./components/Features";
import { Footer } from "./components/Footer";
import { Header } from "./components/Header";
import { Screen, Window } from "./components/Screen";
import { Steps, Switcher } from "./components/Switcher";
import { ThemeSwitcher } from "./components/ThemeSwitcher";
import { clients, contact, developer, faqs, modules, orderSteps, posNotes, reports, templates } from "./content";
import technology from "./technology.json";
import groups from "./tour/screens.json";

const wrap = "mx-auto max-w-7xl px-5 lg:px-8";
const h2 = "text-[clamp(2.1rem,4.4vw,3.4rem)]";
const total = groups.reduce((n, g) => n + g.shots.length, 0);

const facts = [[templates.length, "store templates"], [total, "screens to look through"], [4, "admin languages"], [clients.length, "businesses using it"]];

const parts = [
  ["Your online store", "Where customers buy", ["Home, category and product pages", "Cart, checkout and cash on delivery", "Order tracking with the invoice code"], "bg-deep text-white"],
  ["Your desk", "Where your team works", ["POS, invoices and online orders", "Products, stock and purchases", "Couriers, customers and staff"], "border border-line bg-white"],
  ["Your books", "Where the money settles", ["Cash, bank and mobile accounts", "What each courier still owes", "Journal vouchers and reports"], "bg-sun/30"],
] as const;

/** Heading on the left, short text on the right. */
function Intro({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="mb-12 grid items-end gap-5 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:gap-16">
      <h2 className={h2}>{title}</h2>
      <p className="text-xl text-muted">{children}</p>
    </div>
  );
}

export default function Home() {
  return (
    <>
      <Header />
      <main id="top">
        <section className="overflow-hidden bg-[radial-gradient(60rem_40rem_at_85%_20%,rgb(255_169_85/0.22),transparent)] bg-paper">
          <div className={`${wrap} grid items-center gap-14 pb-14 pt-12 lg:grid-cols-[minmax(0,6fr)_minmax(0,7fr)] lg:pb-20 lg:pt-20`}>
            <div>
              <h1 className="text-[clamp(2.7rem,5.6vw,4.6rem)]">Your shop and website, <span className="text-brand">run from one desk.</span></h1>
              <p className="mt-6 max-w-[34rem] text-xl leading-relaxed text-muted">
                Commerce Desk BD joins your counter, stock, courier cash, accounts and online store in one system, made for shops in Bangladesh.
              </p>
              <div className="mt-9 flex flex-wrap gap-3.5">
                <a href="#contact" className="rounded-lg bg-sun px-7 py-3.5 text-lg font-semibold hover:bg-deep hover:text-white">Get a price</a>
                <Link href="/tour" className="rounded-lg border border-line bg-white px-7 py-3.5 text-lg font-semibold hover:border-brand">See all {total} screens</Link>
              </div>
            </div>
            <div className="relative pb-[24%] lg:-mr-24">
              <Window src="/tour/sales/05.webp" alt="Online orders in the admin panel" sizes="(min-width: 1024px) 780px, 100vw" preload className="ml-[12%]" />
              <Window src="/tour/sales/04.webp" alt="POS screen with products, customer and cart" sizes="(min-width: 1024px) 560px, 80vw" preload className="absolute bottom-0 left-0 w-[68%]" />
              <Image src="/screens/phone-gadgets.webp" alt="The gadget store on a phone" width={780} height={1688} quality={90} sizes="200px" className="absolute bottom-[-2%] right-[10%] h-auto w-[19%] rounded-xl border-4 border-ink shadow-2xl sm:rounded-[1.3rem]" />
            </div>
          </div>
          <div className={wrap}>
            <dl className="grid grid-cols-2 gap-y-7 border-t border-line py-9 lg:grid-cols-4">
              {facts.map(([n, label]) => <div key={label} className="flex flex-col-reverse"><dt className="text-muted">{label}</dt><dd className="text-4xl font-bold">{n}</dd></div>)}
            </dl>
          </div>
        </section>

        <section aria-label="Clients" className="border-y border-line">
          <div className={`${wrap} flex flex-col items-center justify-between gap-7 py-8 md:flex-row`}>
            <p className="text-xl font-semibold">Used by businesses in Bangladesh</p>
            <ul className="flex flex-wrap items-center justify-center gap-x-12 gap-y-6">
              {clients.map((c) => <li key={c.name}><Image src={c.logo} alt={c.name} width={c.w} height={c.h} className={`w-auto ${c.w === c.h ? "h-20" : c.h < 100 ? "h-9" : "h-16"}`} /></li>)}
            </ul>
          </div>
        </section>

        <section className="bg-paper py-20 lg:py-28">
          <div className={wrap}>
            <Intro title="Three jobs that usually live in three places">A website here, a sales notebook there, and courier cash in a spreadsheet. Commerce Desk BD keeps them on the same products, customers and orders.</Intro>
            <ul className="grid gap-5 lg:grid-cols-3">
              {parts.map(([title, sub, list, look]) => (
                <li key={title} className={`rounded-2xl p-7 ${look}`}>
                  <p className="opacity-75">{sub}</p>
                  <h3 className="mt-1 text-2xl font-bold">{title}</h3>
                  <ul className="mt-5 grid gap-2.5">{list.map((x) => <li key={x} className="border-t border-current/15 pt-2.5">{x}</li>)}</ul>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section id="templates" className="py-20 lg:py-28">
          <div className={wrap}>
            <Intro title="Store templates for five kinds of shop">Each one is a full store, from the home page to order tracking. Change your mind later and your products stay where they are.</Intro>
            <Switcher items={templates} />
          </div>
        </section>

        <section id="features" className="bg-paper py-20 lg:py-28">
          <div className={wrap}>
            <Intro title="Everything behind the counter, up to the accounts">{modules.length} areas cover the day, from the first sale to the closing cash. Open any of them to see its screens.</Intro>
            <Features />
          </div>
        </section>

        <section id="pos" className="py-20 lg:py-28">
          <div className={wrap}>
            <h2 className={`${h2} mx-auto max-w-3xl text-center`}>A billing screen for a busy counter</h2>
            <p className="mx-auto mt-5 max-w-2xl text-center text-xl text-muted">Categories, products, customer and cart sit on one screen, so a sale never needs a second page.</p>
            <div className="mx-auto mt-12 max-w-5xl">
              <div className="rounded-2xl bg-ink p-2 sm:p-3.5">
                <div className="relative">
                  <Screen src="/tour/sales/04.webp" alt="POS screen with five numbered areas, explained below" sizes="(min-width: 1024px) 1000px, 100vw" className="rounded-lg" />
                  {posNotes.map((n, i) => <span key={n.title} aria-hidden style={{ left: `${n.x}%`, top: `${n.y}%` }} className="absolute grid size-6 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-deep text-sm font-bold text-white ring-4 ring-sun sm:size-9 sm:text-lg">{i + 1}</span>)}
                </div>
              </div>
              <div aria-hidden className="mx-auto h-10 w-[22%] bg-line [clip-path:polygon(14%_0,86%_0,100%_100%,0_100%)] sm:h-16" />
              <div aria-hidden className="mx-auto h-2 w-[34%] rounded-full bg-line" />
            </div>
            <ol className="mt-12 grid gap-x-8 gap-y-6 border-t border-line pt-8 sm:grid-cols-2 lg:grid-cols-5">
              {posNotes.map((n, i) => (
                <li key={n.title}>
                  <span className="grid size-8 place-items-center rounded-full bg-deep font-bold text-white">{i + 1}</span>
                  <h3 className="mt-3 text-xl font-bold">{n.title}</h3><p className="mt-1 text-base text-muted">{n.text}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section id="order" className="bg-paper py-20 lg:py-28">
          <div className={wrap}>
            <Intro title="Follow one order from checkout to cash in hand">With cash on delivery, the sale is not finished when the parcel leaves. Commerce Desk BD stays with it until the courier has paid you.</Intro>
            <Steps items={orderSteps} />
          </div>
        </section>

        <section id="reports" className="py-20 lg:py-28">
          <div className={wrap}>
            <Intro title="Reports that answer the usual questions">What is left on the shelf, who still owes you, and which products people look at.</Intro>
            <div className="grid gap-5 lg:grid-cols-[minmax(0,8fr)_minmax(0,5fr)]">
              <div className="overflow-hidden rounded-2xl border border-line bg-paper pl-6 pt-7 sm:pl-9">
                <h3 className="text-2xl font-bold">Stock in, out and in hand</h3>
                <p className="mb-7 mt-1.5 pr-6 text-muted">Every product and variation on one page.</p>
                <Screen src="/tour/products/13.webp" alt="Stock report with stock in, stock out and current stock" sizes="(min-width: 1024px) 740px, 100vw" className="rounded-tl-xl border-l border-t border-line" />
              </div>
              <div className="rounded-2xl bg-deep p-7 text-white sm:p-9">
                <h3 className="text-2xl font-bold">Ready when you open them</h3>
                <ul className="mt-5">
                  {reports.map((r) => <li key={r.title} className="border-t border-white/15"><Link href={r.href} className="group block py-4"><span className="block text-xl font-semibold group-hover:text-sun">{r.title}</span><span className="text-mint">{r.text}</span></Link></li>)}
                </ul>
              </div>
            </div>
          </div>
        </section>

        <section id="themes" className="bg-brand py-20 text-white lg:py-28">
          <div className={`${wrap} grid items-center gap-12 lg:grid-cols-[minmax(0,8fr)_minmax(0,5fr)] lg:gap-16`}>
            <ThemeSwitcher />
            <div className="order-first lg:order-none">
              <h2 className={h2}>Your brand color, changed in a minute</h2>
              <p className="mt-6 text-xl text-mint">Try the colors here. In the real system you start from a preset or your own color, watch a live preview, then save.</p>
              <p className="mt-4 text-xl text-mint">The admin panel has its own theme too, including the font.</p>
              <Link href="/tour#themes" className="mt-7 inline-block border-b-2 border-sun pb-0.5 text-lg font-semibold hover:text-sun">See more themes</Link>
            </div>
          </div>
        </section>

        <section id="languages" className="py-20 lg:py-28">
          <div className={`${wrap} grid items-center gap-12 lg:grid-cols-2 lg:gap-16`}>
            <div>
              <h2 className={h2}>Work in the language your team speaks</h2>
              <p className="mt-5 max-w-xl text-xl text-muted">The admin panel comes in four languages, with a right-to-left layout for Arabic. Your customers get the store in English and Bangla.</p>
            </div>
            <ul className="grid grid-cols-2 gap-4 text-center text-[clamp(1.7rem,3.4vw,2.7rem)] font-bold text-brand">
              <li className="rounded-2xl border border-line py-8">English</li><li lang="bn" className="rounded-2xl border border-line py-8">বাংলা</li><li lang="hi" className="rounded-2xl border border-line py-8">हिन्दी</li><li lang="ar" dir="rtl" className="rounded-2xl border border-line py-8">العربية</li>
            </ul>
          </div>
        </section>

        <section id="tour" className="bg-paper py-20 lg:py-28">
          <div className={wrap}>
            <Intro title="Look around the whole system">All {total} screens are here, in {groups.length} groups, with demo products. Select a group to see every page in it full size.</Intro>
            <ul className="grid gap-x-6 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
              {groups.slice(1).map((g) => (
                <li key={g.id}>
                  <Link href={`/tour#${g.id}`} className="group block">
                    <Screen src={g.shots[{ business: 5, settings: 9, sales: 1 }[g.id] ?? 0].src} alt="" sizes="(min-width: 1024px) 390px, (min-width: 640px) 50vw, 100vw" className="rounded-lg border border-line" />
                    <span className="mt-2.5 block font-semibold group-hover:text-brand">{g.title} <span className="font-normal text-muted">{g.shots.length} screens</span></span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section id="technology" className="border-b border-line py-20 lg:py-28">
          <div className={wrap}>
            <Intro title="The technology behind it">Well-known tools that other developers can read and maintain, so your system does not depend on one person.</Intro>
            <div className="grid gap-9">
              {technology.map((g) => (
                <div key={g.title} className="grid gap-4 border-t border-line pt-7 lg:grid-cols-[15rem_minmax(0,1fr)] lg:gap-8">
                  <div><h3 className="text-2xl font-bold">{g.title}</h3><p className="text-muted">{g.text}</p></div>
                  <ul className="grid grid-cols-2 gap-3 xl:grid-cols-4">
                    {g.items.map((t) => (
                      <li key={t.name} className="flex flex-col gap-2.5 rounded-xl sm:flex-row sm:items-center sm:gap-3.5 border border-line px-4 py-3.5">
                        <svg viewBox={t.viewBox} fill={t.color} className="size-8 shrink-0" aria-hidden><path d={t.d} /></svg>
                        <span className="leading-snug"><b className="block font-semibold">{t.name}</b><span className="text-base text-muted">{t.use}</span></span>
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
            <div className="max-w-sm overflow-hidden rounded-2xl bg-gradient-to-b from-mint/60 to-sun/40 px-4 pt-8">
              <Image src={developer.photo} alt={developer.name} width={553} height={542} sizes="380px" className="h-auto w-full" />
            </div>
            <div>
              <h2 className="text-xl font-semibold tracking-normal text-muted">Designed and developed by</h2>
              <p className={`${h2} mt-1 font-bold leading-tight tracking-tight`}>{developer.name}</p>
              <p className="mt-2 text-xl font-semibold text-brand">{developer.title}, {developer.location}</p>
              <p className="mt-5 max-w-2xl text-xl text-muted">{developer.about}</p>
              <div className="mt-8 flex flex-wrap gap-3 font-semibold">
                <a href={developer.portfolio} className="rounded-lg bg-brand px-6 py-3 text-white hover:bg-deep">View portfolio</a>
                <a href={developer.linkedin} className="rounded-lg border border-line px-6 py-3 hover:border-brand">LinkedIn</a>
                <a href={developer.github} className="rounded-lg border border-line px-6 py-3 hover:border-brand">GitHub</a>
              </div>
            </div>
          </div>
        </section>

        <section id="faq" className="border-t border-line py-20 lg:py-28">
          <div className={`${wrap} grid gap-10 lg:grid-cols-[minmax(0,4fr)_minmax(0,8fr)]`}>
            <div>
              <h2 className={h2}>Questions shop owners ask</h2>
              <div className="mt-8 rounded-2xl border border-line bg-paper p-6">
                <h3 className="text-xl font-bold">Still not sure?</h3>
                <p className="mt-1 text-base text-muted">Ask about your own shop before you decide.</p>
                <a href={`mailto:${contact.email}`} className="mt-4 block break-words rounded-lg border border-line bg-white px-4 py-3 text-base hover:border-brand"><b className="block">Email</b>{contact.email}</a>
                <a href={`https://wa.me/${contact.whatsapp}`} className="mt-2.5 block rounded-lg border border-line bg-white px-4 py-3 text-base hover:border-brand"><b className="block">WhatsApp</b>{contact.phone}</a>
              </div>
            </div>
            <div>
              {faqs.map(([q, a]) => (
                <details key={q} name="faq" className="group border-t border-line last:border-b">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-5 text-xl font-semibold [&::-webkit-details-marker]:hidden">
                    {q}<span aria-hidden className="text-2xl leading-none text-brand transition-transform group-open:rotate-45">+</span>
                  </summary>
                  <p className="max-w-2xl pb-6 text-muted">{a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        <section id="contact" className="bg-deep py-20 text-white lg:py-28">
          <div className={`${wrap} grid items-start gap-12 lg:grid-cols-2`}>
            <div>
              <h2 className={h2}>Tell us what you sell</h2>
              <p className="mt-6 max-w-lg text-xl text-mint">We will show you the template that fits, walk you through the admin panel, and send a price.</p>
              <p className="mt-9 grid gap-2 text-xl font-semibold">
                <a href={`tel:${contact.tel}`} className="w-fit underline decoration-sun decoration-2 underline-offset-6 hover:text-sun">{contact.phone}</a>
                <a href={`mailto:${contact.email}`} className="w-fit break-all underline decoration-sun decoration-2 underline-offset-6 hover:text-sun">{contact.email}</a>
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
