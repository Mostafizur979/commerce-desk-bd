"use client";
import Link from "next/link";
import { useState } from "react";
import type { Item } from "../content";
import { Icon } from "./Icon";
import { Screen } from "./Screen";

/** All screenshots stay mounted, and the old one stays visible until the new one has covered it. */
export function Stack({ items, active, sizes, effect = "animate-wipe" }: { items: Pick<Item, "id" | "img" | "alt">[]; active: string; sizes: string; effect?: string }) {
  return (
    <div className="isolate grid overflow-hidden rounded-xl bg-white ring-1 ring-ink/10 shadow-[0_24px_50px_-24px_rgb(7_56_45/0.55)]">
      {items.map((item) => (
        <div key={item.id} aria-hidden={item.id !== active} className={`[grid-area:1/1] ${item.id === active ? `z-10 ${effect}` : "opacity-0 transition-opacity delay-700 duration-0"}`}>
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
    <div className="grid items-start gap-6 lg:grid-cols-[17rem_minmax(0,1fr)] lg:gap-10">
      <ul className="flex gap-2 overflow-x-auto p-1 [scrollbar-width:none] max-lg:-mx-5 max-lg:px-5 lg:block lg:border-t lg:border-line lg:p-0">
        {items.map((item) => {
          const on = item.id === active;
          return (
            <li key={item.id} className="shrink-0">
              <button type="button" aria-pressed={on} onClick={() => setActive(item.id)}
                className={`relative flex w-full items-center gap-3 rounded-xl border p-2 pr-4 text-left font-medium transition-colors lg:gap-4 lg:rounded-none lg:border-x-0 lg:border-t-0 lg:px-3 lg:py-4 lg:text-lg ${on ? "border-ink bg-paper" : "border-line hover:bg-paper"}`}>
                <span className={`grid size-10 shrink-0 place-items-center rounded-lg border transition-colors ${on ? "border-sun bg-sun text-deep" : "border-line bg-white text-muted"}`}><Icon name={item.icon!} /></span>
                {item.title}
              </button>
            </li>
          );
        })}
      </ul>
      <div>
        <div className="rounded-2xl border border-line bg-linear-to-bl from-peach to-stone p-3 sm:p-8"><Stack items={items} active={active} sizes="(min-width: 1280px) 860px, 100vw" /></div>
        <div key={now.id} className="mt-6 flex animate-settle flex-col items-start justify-between gap-5 md:flex-row md:items-center md:gap-12">
          <div><h3 className="text-2xl font-semibold tracking-tight">{now.title} store</h3><p className="mt-1 max-w-xl text-muted">{now.text}</p></div>
          <Link href={`/tour#${now.tour}`} className="btn btn-line shrink-0">See its 14 screens<Icon name="next" /></Link>
        </div>
      </div>
    </div>
  );
}

/** The order moves along a line of steps; the chosen step shows its screenshot. */
export function Steps({ items }: { items: Item[] }) {
  const [n, setN] = useState(0);
  const done = n / (items.length - 1);
  const last = done === 1;
  return (
    <div>
      <div className="relative">
        <div aria-hidden className="absolute inset-x-[8.333%] top-[1.375rem] h-1 -translate-y-1/2 rounded-full bg-line">
          <div className="h-full origin-left rounded-full bg-brand transition-transform duration-700 ease-out" style={{ transform: `scaleX(${done})` }} />
        </div>
        <ol className="relative grid grid-cols-6">
          {items.map((item, i) => (
            <li key={item.id}>
              <button type="button" aria-current={i === n ? "step" : undefined} onClick={() => setN(i)} className="group flex w-full flex-col items-center gap-4 text-center text-base font-semibold leading-snug">
                <span className={`grid size-11 place-items-center rounded-full border-2 transition-colors duration-300 ${i <= n ? "border-brand bg-brand text-white" : "border-line bg-white group-hover:border-brand"}`}>{i + 1}</span>
                <span className={`px-2 transition-colors max-lg:sr-only ${i === n ? "text-brand" : "text-muted group-hover:text-ink"}`}>{item.title}</span>
              </button>
            </li>
          ))}
        </ol>
        <div aria-hidden className="pointer-events-none absolute inset-x-[8.333%] top-[1.375rem] transition-transform duration-700 ease-out" style={{ transform: `translateX(${done * 100}%)` }}>
          <span className="absolute grid size-14 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-sun text-deep shadow-[0_8px_18px_-6px_rgb(7_56_45/0.5)]"><Icon name="parcel" className="size-7" /></span>
        </div>
      </div>
      <div className="card mt-10 grid items-center gap-6 p-3 shadow-[0_30px_60px_-40px_rgb(15_42_36/0.45)] sm:p-5 lg:mt-14 lg:grid-cols-[minmax(0,8fr)_minmax(0,5fr)] lg:gap-10">
        <div className="rounded-xl bg-linear-to-bl from-peach to-stone p-3 sm:p-8"><Stack items={items} active={items[n].id} sizes="(min-width: 1280px) 700px, 100vw" /></div>
        <div className="p-2 pb-4 lg:pr-8">
          <div aria-live="polite" className="min-h-52 lg:min-h-56">
            <div key={n} className="animate-settle">
              <p className="font-semibold text-brand">Step {n + 1} of {items.length}</p>
              <h3 className="mt-2 text-3xl font-semibold leading-tight tracking-tight">{items[n].title}</h3>
              <p className="mt-3 text-muted">{items[n].text}</p>
            </div>
          </div>
          <button type="button" onClick={() => setN(last ? 0 : n + 1)} className="btn btn-sun">{last ? "Start again" : "Next step"}<Icon name="next" /></button>
        </div>
      </div>
    </div>
  );
}
