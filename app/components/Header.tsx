"use client";
import Link from "next/link";
import { useState } from "react";
import { Icon } from "./Icon";
import { Logo } from "./Logo";

const links = [["Stores", "/#templates"], ["Features", "/#features"], ["POS", "/#pos"], ["How it works", "/#order"], ["Themes", "/#themes"], ["FAQ", "/#faq"]];

export function Header() {
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-20 bg-deep text-white">
      <div className="mx-auto flex h-18 max-w-7xl items-center justify-between gap-2 px-5 lg:gap-6 lg:px-8">
        <Link href="/" aria-label="CommerceDeskBD, home"><Logo light /></Link>
        <nav aria-label="Main" className="hidden items-center text-base lg:flex">
          {links.map(([label, href]) => <Link key={href} href={href} className="rounded-lg px-2.5 py-2 transition-colors hover:bg-white/10 xl:px-3.5">{label}</Link>)}
        </nav>
        <div className="flex gap-2 text-sm lg:gap-2.5 lg:text-base">
          <Link href="/tour" className="btn btn-line max-lg:hidden lg:px-4 lg:py-2">All screens</Link>
          <Link href="/#contact" className="btn btn-sun px-3 py-2 max-[359px]:hidden lg:px-5">Get a price</Link>
          <button type="button" aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open} aria-controls="menu" onClick={() => setOpen(!open)} className="btn btn-line size-11 p-0 lg:hidden">
            <Icon d={open ? "M6 6l12 12M18 6L6 18" : "M4 7h16M4 12h16M4 17h16"} className="size-6" />
          </button>
        </div>
      </div>
      {open && (
        <nav id="menu" aria-label="Main" className="grid animate-settle border-t border-white/15 px-5 pb-6 pt-2 lg:hidden">
          {[...links, ["All screens", "/tour"]].map(([label, href]) => (
            <Link key={href} href={href} onClick={() => setOpen(false)} className="border-b border-white/15 py-3 text-xl">{label}</Link>
          ))}
          <Link href="/#contact" onClick={() => setOpen(false)} className="btn btn-sun mt-5 min-[360px]:hidden">Get a price</Link>
        </nav>
      )}
    </header>
  );
}
