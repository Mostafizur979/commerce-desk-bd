"use client";
import Link from "next/link";
import { useState } from "react";
import { Logo } from "./Logo";

const links = [["Stores", "/#templates"], ["Features", "/#features"], ["POS", "/#pos"], ["How it works", "/#order"], ["Themes", "/#themes"], ["FAQ", "/#faq"]];

export function Header() {
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-20 border-b border-line bg-paper/95 backdrop-blur">
      <div className="mx-auto flex h-18 max-w-7xl items-center justify-between gap-6 px-5 lg:px-8">
        <Link href="/" aria-label="CommerceDeskBD, home"><Logo /></Link>
        <nav aria-label="Main" className="hidden items-center gap-7 text-base lg:flex">
          {links.map(([label, href]) => <Link key={href} href={href} className="hover:text-brand">{label}</Link>)}
        </nav>
        <div className="hidden gap-2.5 text-base font-semibold lg:flex">
          <Link href="/tour" className="rounded-lg border border-line bg-white px-4 py-2.5 hover:border-brand">All screens</Link>
          <Link href="/#contact" className="rounded-lg bg-sun px-5 py-2.5 hover:bg-deep hover:text-white">Get a price</Link>
        </div>
        <button type="button" aria-expanded={open} aria-controls="menu" onClick={() => setOpen(!open)} className="h-11 rounded-lg border border-line bg-white px-4 font-semibold lg:hidden">
          {open ? "Close" : "Menu"}
        </button>
      </div>
      {open && (
        <nav id="menu" aria-label="Main" className="grid border-t border-line px-5 pb-6 pt-2 lg:hidden">
          {[...links, ["All screens", "/tour"], ["Get a price", "/#contact"]].map(([label, href]) => (
            <Link key={href} href={href} onClick={() => setOpen(false)} className="border-b border-line py-3 text-xl">{label}</Link>
          ))}
        </nav>
      )}
    </header>
  );
}
