import Link from "next/link";
import { contact, developer, templates } from "../content";
import { Icon } from "./Icon";
import { Logo } from "./Logo";

const columns: [string, [string, string][]][] = [
  ["Product", [["Features", "/#features"], ["POS billing", "/#pos"], ["How it works", "/#order"], ["Themes", "/#themes"], ["Technology", "/#technology"], ["FAQ", "/#faq"]]],
  ["Stores", templates.map((t) => [t.title, `/tour#${t.tour}`])],
  ["Admin panel", [["Sales and orders", "/tour#sales"], ["Products and stock", "/tour#products"], ["People and accounts", "/tour#business"], ["Settings", "/tour#settings"]]],
];

export function Footer() {
  return (
    <footer className="border-t border-line bg-white pt-16">
      <a href={`https://wa.me/${contact.whatsapp}`} aria-label="Chat on WhatsApp" className="btn fixed bottom-5 right-5 z-20 size-14 rounded-full bg-brand p-0 text-white shadow-[0_12px_26px_-8px_rgb(7_56_45/0.7)] hover:bg-deep"><Icon name="whatsapp" className="size-6" /></a>
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <div className="grid grid-cols-2 gap-10 pb-14 lg:grid-cols-[minmax(0,2fr)_1fr_1fr_1.2fr_1.6fr]">
          <div className="col-span-2 lg:col-span-1">
            <Logo />
            <p className="mt-4 max-w-xs text-base text-muted">ERP, POS and online store in one system, made for shops in Bangladesh.</p>
          </div>
          {columns.map(([title, links]) => (
            <div key={title}>
              <p className="font-semibold">{title}</p>
              <ul className="mt-3 grid gap-2 text-base text-muted">
                {links.map(([label, href]) => <li key={href + label}><Link href={href} className="hover:text-brand">{label}</Link></li>)}
              </ul>
            </div>
          ))}
          <div>
            <p className="font-semibold">Contact</p>
            <ul className="mt-3 grid gap-2 text-base text-muted">
              <li><a href={`tel:${contact.tel}`} className="hover:text-brand">{contact.phone}</a></li>
              <li><a href={`mailto:${contact.email}`} className="break-all hover:text-brand">{contact.email}</a></li>
              <li>{developer.location}</li>
            </ul>
            <ul className="mt-4 flex gap-2">
              {([["github", "GitHub", developer.github], ["linkedin", "LinkedIn", developer.linkedin], ["portfolio", "Portfolio", developer.portfolio]] as const).map(([icon, label, href]) => (
                <li key={icon}><a href={href} aria-label={label} className="btn btn-line size-11 p-0"><Icon name={icon} /></a></li>
              ))}
            </ul>
          </div>
        </div>
        <div className="flex flex-col gap-2 border-t border-line py-6 pr-16 text-base text-muted md:flex-row md:justify-between">
          <p>Designed and developed by <a href={developer.portfolio} className="font-semibold text-brand underline underline-offset-4">{developer.name}</a></p>
          <p>Screens show demo data. <a href="/photo-credits.txt" className="underline underline-offset-4 hover:text-brand">Photo credits</a></p>
        </div>
      </div>
    </footer>
  );
}
