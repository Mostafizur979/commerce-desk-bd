"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { Icon } from "./Icon";
import { Logo } from "./Logo";

const links = [["Stores", "/#templates"], ["Features", "/#features"], ["POS", "/#pos"], ["How it works", "/#order"], ["Themes", "/#themes"], ["FAQ", "/#faq"]];

export function Header() {
  const [open, setOpen] = useState(false);
  const [here, setHere] = useState("");

  // Mark the link of the section crossing the middle of the window.
  useEffect(() => {
    const seen = new IntersectionObserver((entries) => entries.forEach((e) => {
      const href = `/#${e.target.id}`;
      setHere((now) => (e.isIntersecting ? href : now === href ? "" : now));
    }), { rootMargin: "-50% 0px -50% 0px" });
    links.forEach(([, href]) => { const el = document.getElementById(href.slice(2)); if (el) seen.observe(el); });
    return () => seen.disconnect();
  }, []);

  return (
    <header className="sticky top-0 z-30 border-b border-line bg-paper">
      <div className="mx-auto flex h-18 max-w-7xl items-center justify-between gap-2 px-5 lg:gap-6 lg:px-8">
        <Link href="/" aria-label="CommerceDeskBD, home"><Logo /></Link>
        <nav aria-label="Main" className="hidden items-center text-base lg:flex">
          {links.map(([label, href]) => (
            <Link key={href} href={href} aria-current={here === href ? "location" : undefined} className="group relative whitespace-nowrap px-2.5 py-2 transition-colors hover:text-brand aria-[current]:font-medium xl:px-3.5">
              {label}<span aria-hidden className="absolute bottom-0 left-1/2 size-1.5 -translate-x-1/2 scale-0 rounded-full bg-sun transition-[scale] duration-300 ease-out group-aria-[current]:scale-100" />
            </Link>
          ))}
        </nav>
        <div className="flex gap-2 text-sm lg:gap-2.5 lg:text-base">
          <Link href="/tour" className="btn btn-line max-xl:hidden lg:px-4 lg:py-2">All screens</Link>
          <Link href="/#contact" className="btn btn-sun px-3 py-2 max-[359px]:hidden lg:px-5">Get a price</Link>
          <button type="button" aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open} aria-controls="menu" onClick={() => setOpen(!open)} className="btn btn-line size-11 p-0 lg:hidden">
            <Icon name={open ? "close" : "menu"} className="size-6" />
          </button>
        </div>
      </div>
      {open && (
        <nav id="menu" aria-label="Main" className="grid animate-settle border-t border-line px-5 pb-6 pt-2 lg:hidden">
          {[...links, ["All screens", "/tour"]].map(([label, href]) => (
            <Link key={href} href={href} onClick={() => setOpen(false)} className="border-b border-line py-3 text-xl">{label}</Link>
          ))}
          <Link href="/#contact" onClick={() => setOpen(false)} className="btn btn-sun mt-5 min-[360px]:hidden">Get a price</Link>
        </nav>
      )}
    </header>
  );
}
