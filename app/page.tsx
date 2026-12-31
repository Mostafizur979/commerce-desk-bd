import Image from "next/image";
import Link from "next/link";
import { ContactForm } from "./components/ContactForm";
import { Features } from "./components/Features";
import { Footer } from "./components/Footer";
import { Header } from "./components/Header";
import { arrow, Icon, parcel } from "./components/Icon";
import { PosTour } from "./components/PosTour";
import { Screen, Window } from "./components/Screen";
import { Steps, Switcher } from "./components/Switcher";
import { ThemeSwitcher } from "./components/ThemeSwitcher";
import { clients, contact, developer, faqs, modules, orderSteps, reports, templates } from "./content";
import technology from "./technology.json";
import groups from "./tour/screens.json";

const wrap = "mx-auto max-w-7xl px-5 lg:px-8";
const h2 = "text-[clamp(2.1rem,4.4vw,3.4rem)]";
const total = groups.reduce((n, g) => n + g.shots.length, 0);

const facts = [[templates.length, "store templates"], [total, "screens"], [4, "admin languages"]];

const parts = [
  ["Your online store", "Where customers buy", ["Home, category and product pages", "Cart, checkout and cash on delivery", "Order tracking with the invoice code"], "bg-deep text-white lg:rounded-r-none"],
  ["Your desk", "Where your team works", ["POS, invoices and online orders", "Products, stock and purchases", "Couriers, customers and staff"], "bg-white lg:rounded-none"],
  ["Your books", "Where the money settles", ["Cash, bank and mobile accounts", "What each courier still owes", "Journal vouchers and reports"], "bg-sun lg:rounded-l-none"],
] as const;

/** Section heading with a short text under it. */
function Intro({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="mb-10 max-w-3xl lg:mb-14">
      <h2 className={h2}>{title}</h2>
      <p className="mt-5 max-w-2xl text-xl text-muted">{children}</p>
    </div>
  );
}

export default function Home() {
  return (
    <>
      <Header />
      <main id="top">
        <section className="relative overflow-hidden bg-deep text-white">
          <div aria-hidden className="awning absolute inset-x-0 top-0 animate-unroll" />
          <div className={`${wrap} grid items-center gap-14 pb-16 pt-24 lg:grid-cols-[minmax(0,6fr)_minmax(0,7fr)] lg:gap-10 lg:pb-24 lg:pt-28`}>
            <div>
              <h1 className="text-[clamp(2.6rem,5.4vw,4.6rem)]">Your shop and website, <span className="text-sun">run from one desk.</span></h1>
              <p className="mt-6 max-w-[34rem] text-xl leading-relaxed text-mint">
                Commerce Desk BD joins your counter, stock, courier cash, accounts and online store in one system, made for shops in Bangladesh.
              </p>
              <div className="mt-9 flex flex-wrap gap-3.5 text-lg">
                <a href="#contact" className="btn btn-sun">Get a price</a>
                <Link href="/tour" className="btn btn-line">See all {total} screens</Link>
              </div>
              <dl className="mt-10 flex flex-wrap gap-x-7 gap-y-2 text-base text-mint">
                {facts.map(([n, label]) => <div key={label} className="flex flex-row-reverse gap-1.5"><dt>{label}</dt><dd className="font-bold text-white">{n}</dd></div>)}
              </dl>
            </div>
            <div className="relative pb-[24%] xl:-mr-20">
              <Window src="/tour/sales/05.webp" alt="Online orders in the admin panel" sizes="(min-width: 1024px) 780px, 100vw" preload className="ml-[12%] animate-arrive">
                <span aria-hidden className="absolute left-[16.6%] right-[1%] top-[19.4%] h-[5.2%] animate-wipe rounded-sm bg-sun/40 mix-blend-multiply [animation-delay:2.2s]" />
              </Window>
              <Window src="/tour/sales/04.webp" alt="POS screen with products, customer and cart" sizes="(min-width: 1024px) 560px, 80vw" preload className="absolute bottom-0 left-0 w-[68%] animate-arrive [animation-delay:0.1s]" />
              <Image src="/screens/phone-gadgets.webp" alt="The gadget store on a phone" width={780} height={1688} quality={90} sizes="200px" className="absolute bottom-[-2%] right-[7%] h-auto w-[21%] animate-arrive rounded-xl border-4 border-ink shadow-2xl [animation-delay:0.2s] sm:rounded-[1.3rem]" />
              <div aria-hidden className="pointer-events-none absolute inset-0 animate-order">
                <span className="absolute right-[73.5%] top-[14.5%] flex items-center gap-1.5 whitespace-nowrap rounded-lg bg-sun px-2 py-1 text-xs font-bold text-deep shadow-lg sm:px-3 sm:py-2 sm:text-base"><Icon d={parcel} className="size-4 sm:size-5" />New order</span>
              </div>
            </div>
          </div>
        </section>

        <section aria-label="Clients">
          <div className={`${wrap} flex flex-col items-center justify-between gap-7 py-8 md:flex-row`}>
            <p className="text-xl font-semibold">Used by businesses in Bangladesh</p>
            <ul className="flex flex-wrap items-center justify-center gap-x-12 gap-y-6">
              {clients.map((c) => <li key={c.name}><Image src={c.logo} alt={c.name} width={c.w} height={c.h} className={`w-auto ${c.w === c.h ? "h-20" : c.h < 100 ? "h-9" : "h-16"}`} /></li>)}
            </ul>
          </div>
        </section>

        <section className="overflow-x-clip bg-paper py-20 lg:py-28">
          <div className={wrap}>
            <Intro title="Three jobs that usually live in three places">A website here, a sales notebook there, and courier cash in a spreadsheet. Commerce Desk BD keeps them on the same products, customers and orders.</Intro>
            <ul className="join grid gap-3 lg:grid-cols-3 lg:gap-0">
              {parts.map(([title, sub, list, look]) => (
                <li key={title} className={`rounded-2xl p-7 lg:p-9 ${look}`}>
                  <h3 className="text-3xl font-bold">{title}</h3>
                  <p className="mt-1">{sub}</p>
                  <ul className="mt-7 grid gap-2.5">{list.map((x) => <li key={x} className="border-t border-current/15 pt-2.5">{x}</li>)}</ul>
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
            <Intro title="Everything behind the counter, up to the accounts">{modules.length} areas cover the day, from the first sale to the closing cash. Select one to see its screens.</Intro>
            <Features />
          </div>
        </section>

        <section id="pos" className="bg-sun py-20 lg:py-28">
          <div className={wrap}>
            <h2 className={`${h2} mx-auto max-w-3xl text-center`}>A billing screen for a busy counter</h2>
            <p className="mx-auto mt-5 max-w-2xl text-center text-xl">Categories, products, customer and cart sit on one screen, so a sale never needs a second page. Select a part to look closer.</p>
            <PosTour />
          </div>
        </section>

        <section id="order" className="overflow-x-clip py-20 lg:py-28">
          <div className={wrap}>
            <Intro title="Follow one order from checkout to cash in hand">With cash on delivery, the sale is not finished when the parcel leaves. Commerce Desk BD stays with it until the courier has paid you.</Intro>
            <Steps items={orderSteps} />
          </div>
        </section>

        <section id="reports" className="bg-paper py-20 lg:py-28">
          <div className={wrap}>
            <Intro title="Reports that answer the usual questions">What is left on the shelf, who still owes you, and which products people look at.</Intro>
            <div className="grid gap-5 lg:grid-cols-[minmax(0,8fr)_minmax(0,5fr)]">
              <div className="overflow-hidden rounded-2xl bg-mint pl-6 pt-7 sm:pl-9">
                <h3 className="text-2xl font-bold">Stock in, out and in hand</h3>
                <p className="mb-7 mt-1.5 pr-6">Every product and variation on one page.</p>
                <Screen src="/tour/products/13.webp" alt="Stock report with stock in, stock out and current stock" sizes="(min-width: 1024px) 740px, 100vw" className="rounded-tl-xl" />
              </div>
              <div className="rounded-2xl bg-deep p-7 text-white sm:p-9">
                <h3 className="text-2xl font-bold">Ready when you open them</h3>
                <ul className="mt-5">
                  {reports.map((r) => <li key={r.title} className="border-t border-white/15"><Link href={r.href} className="group flex items-center justify-between gap-4 py-4"><span><span className="block text-xl font-semibold transition-colors group-hover:text-sun">{r.title}</span><span className="text-mint">{r.text}</span></span><Icon d={arrow} className="size-5 text-sun transition-transform duration-300 ease-out group-hover:translate-x-1" /></Link></li>)}
                </ul>
              </div>
            </div>
          </div>
        </section>

        <ThemeSwitcher>
          <h2 className={h2}>Your brand color, changed in a minute</h2>
          <p className="mt-6 text-xl text-white/90">Try the colors here. In the real system you start from a preset or your own color, watch a live preview, then save.</p>
          <p className="mt-4 text-xl text-white/90">The admin panel has its own theme too, including the font. <Link href="/tour#themes" className="font-semibold text-white underline underline-offset-4 hover:no-underline">See more themes</Link></p>
        </ThemeSwitcher>

        <section id="languages" className="py-20 lg:py-28">
          <div className={`${wrap} grid items-center gap-12 lg:grid-cols-2 lg:gap-16`}>
            <div>
              <h2 className={h2}>Work in the language your team speaks</h2>
              <p className="mt-5 max-w-xl text-xl text-muted">The admin panel comes in four languages, with a right-to-left layout for Arabic. Your customers get the store in English and Bangla.</p>
            </div>
            <ul className="grid grid-cols-2 overflow-hidden rounded-2xl text-center text-[clamp(1.7rem,3.4vw,2.7rem)] font-bold *:grid *:h-36 *:place-items-center sm:*:h-44">
              <li className="bg-deep text-white">English</li><li lang="bn" className="bg-sun">বাংলা</li><li lang="hi" className="bg-mint">हिन्दी</li><li lang="ar" dir="rtl" className="bg-brand text-white">العربية</li>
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
                    <span className="block overflow-hidden rounded-xl border border-line"><Screen src={g.shots[{ business: 5, settings: 9, sales: 1 }[g.id] ?? 0].src} alt="" sizes="(min-width: 1024px) 390px, (min-width: 640px) 50vw, 100vw" className="transition-transform duration-500 ease-out group-hover:scale-[1.04]" /></span>
                    <span className="mt-2.5 block font-semibold group-hover:text-brand">{g.title} <span className="font-normal text-muted">{g.shots.length} screens</span></span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section id="technology" className="py-20 lg:py-28">
          <div className={wrap}>
            <Intro title="The technology behind it">Well-known tools that other developers can read and maintain, so your system does not depend on one person.</Intro>
            <div className="grid gap-9">
              {technology.map((g) => (
                <div key={g.title} className="grid gap-4 border-t border-line pt-7 lg:grid-cols-[15rem_minmax(0,1fr)] lg:gap-8">
                  <div><h3 className="text-2xl font-bold">{g.title}</h3><p className="text-muted">{g.text}</p></div>
                  <ul className="grid grid-cols-2 gap-x-6 gap-y-7 xl:grid-cols-4">
                    {g.items.map((t) => (
                      <li key={t.name} className="flex items-start gap-3.5">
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

        <section id="developer" className="bg-paper py-20 lg:py-28">
          <div className={`${wrap} grid items-center gap-10 lg:grid-cols-[minmax(0,4fr)_minmax(0,8fr)] lg:gap-16`}>
            <div className="max-w-sm overflow-hidden rounded-2xl bg-mint px-4 pt-8">
              <Image src={developer.photo} alt={developer.name} width={553} height={542} sizes="380px" className="h-auto w-full" />
            </div>
            <div>
              <h2 className="text-xl font-semibold tracking-normal text-muted">Designed and developed by</h2>
              <p className={`${h2} mt-1 font-bold leading-tight tracking-tight`}>{developer.name}</p>
              <p className="mt-2 text-xl font-semibold text-brand">{developer.title}, {developer.location}</p>
              <p className="mt-5 max-w-2xl text-xl text-muted">{developer.about}</p>
              <div className="mt-8 flex flex-wrap gap-3">
                <a href={developer.portfolio} className="btn bg-brand text-white hover:bg-deep">View portfolio</a>
                <a href={developer.linkedin} className="btn btn-line">LinkedIn</a>
                <a href={developer.github} className="btn btn-line">GitHub</a>
              </div>
            </div>
          </div>
        </section>

        <section id="faq" className="py-20 lg:py-28">
          <div className={`${wrap} grid gap-10 lg:grid-cols-[minmax(0,4fr)_minmax(0,8fr)]`}>
            <div>
              <h2 className={h2}>Questions shop owners ask</h2>
              <h3 className="mt-8 text-xl font-bold">Still not sure?</h3>
              <p className="mt-1 text-muted">Ask about your own shop before you decide.</p>
              <div className="mt-5 flex flex-wrap gap-3">
                <a href={`https://wa.me/${contact.whatsapp}`} className="btn bg-brand text-white hover:bg-deep">Ask on WhatsApp</a>
                <a href={`mailto:${contact.email}`} className="btn btn-line">Send an email</a>
              </div>
            </div>
            <div>
              {faqs.map(([q, a]) => (
                <details key={q} name="faq" className="group border-t border-line last:border-b">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-5 text-xl font-semibold transition-colors hover:text-brand [&::-webkit-details-marker]:hidden">
                    {q}<Icon d="M12 5v14M5 12h14" className="size-6 text-brand transition-transform duration-300 ease-out group-open:rotate-45" />
                  </summary>
                  <p className="max-w-2xl pb-6 text-muted">{a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        <section id="contact" className="relative bg-deep pb-20 pt-28 text-white lg:pb-28 lg:pt-36">
          <div aria-hidden className="awning absolute inset-x-0 top-0" />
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
