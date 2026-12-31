"use client";
import Link from "next/link";
import { useState } from "react";
import type { Item } from "../content";
import { Screen } from "./Screen";

/** All screenshots stay mounted, so switching never flashes. */
function Stack({ items, active, sizes }: { items: Item[]; active: string; sizes: string }) {
  return (
    <div className="grid overflow-hidden rounded-xl border border-line bg-white shadow-[0_24px_60px_-28px_rgb(7_56_45/0.45)]">
      {items.map((item) => (
        <div key={item.id} aria-hidden={item.id !== active} className={`[grid-area:1/1] transition-opacity duration-300 ${item.id === active ? "" : "opacity-0"}`}>
          <Screen src={item.img} alt={item.alt} sizes={sizes} />
        </div>
      ))}
    </div>
  );
}

/** Side list with the chosen screenshot, title and text beside it. */
export function Switcher({ items }: { items: Item[] }) {
  const [active, setActive] = useState(items[0].id);
  const now = items.find((x) => x.id === active)!;
  return (
    <div className="grid items-start gap-6 lg:grid-cols-[17rem_minmax(0,1fr)] lg:gap-12">
      <ul className="flex gap-2 overflow-x-auto pb-2 lg:block lg:overflow-visible lg:border-t lg:border-line lg:pb-0">
        {items.map((item) => {
          const on = item.id === active;
          return (
            <li key={item.id} className="shrink-0">
              <button type="button" aria-pressed={on} onClick={() => setActive(item.id)}
                className={`flex w-full items-center gap-3.5 rounded-lg border px-3 py-2.5 text-left font-semibold lg:rounded-none lg:border-x-0 lg:border-t-0 lg:py-4 ${on ? "border-brand bg-paper text-brand lg:border-b-ink" : "border-line hover:text-brand"}`}>
                <span className={`grid size-9 shrink-0 place-items-center rounded-lg ${on ? "bg-brand text-white" : "bg-paper text-brand"}`}>
                  <svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden><path d={item.icon} /></svg>
                </span>
                {item.title}
              </button>
            </li>
          );
        })}
      </ul>
      <div>
        <div className="rounded-2xl bg-gradient-to-br from-mint/70 to-sun/25 p-3 sm:p-7"><Stack items={items} active={active} sizes="(min-width: 1280px) 860px, 100vw" /></div>
        <div className="mt-7 flex flex-col items-start justify-between gap-4 md:flex-row md:gap-12">
          <div><h3 className="text-2xl font-bold">{now.title} store</h3><p className="mt-1.5 max-w-xl text-muted">{now.text}</p></div>
          <Link href={`/tour#${now.tour}`} className="shrink-0 border-b-2 border-sun pb-0.5 font-semibold hover:text-brand">See its 14 screens</Link>
        </div>
      </div>
    </div>
  );
}

/** One large card with a strip of thumbnails under it. */
export function Steps({ items }: { items: Item[] }) {
  const [active, setActive] = useState(items[0].id);
  const n = items.findIndex((x) => x.id === active);
  return (
    <div className="rounded-3xl border border-line bg-white p-3 sm:p-5">
      <div className="grid items-center gap-7 lg:grid-cols-[minmax(0,8fr)_minmax(0,4fr)] lg:gap-10">
        <div className="rounded-2xl bg-gradient-to-br from-mint/70 to-sun/25 p-3 sm:p-6"><Stack items={items} active={active} sizes="(min-width: 1280px) 760px, 100vw" /></div>
        <div aria-live="polite" className="px-2 lg:min-h-64 lg:pr-6">
          <p className="font-semibold text-brand">Step {n + 1} of {items.length}</p>
          <h3 className="mt-2 text-3xl font-bold leading-tight">{items[n].title}</h3>
          <p className="mt-3 text-muted">{items[n].text}</p>
        </div>
      </div>
      <ul className="mt-5 flex gap-4 overflow-x-auto border-t border-line px-1 pb-1 pt-5 lg:grid lg:grid-cols-6">
        {items.map((item, i) => {
          const on = item.id === active;
          return (
            <li key={item.id} className="w-40 shrink-0 lg:w-auto">
              <button type="button" aria-pressed={on} onClick={() => setActive(item.id)} className="block w-full text-left">
                <Screen src={item.img} alt="" sizes="190px" className={`rounded-lg border-2 ${on ? "border-brand" : "border-line"}`} />
                <span className={`mt-2 block text-base font-semibold leading-snug ${on ? "text-brand" : ""}`}>{i + 1}. {item.title}</span>
              </button>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
