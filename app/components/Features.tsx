"use client";
import Link from "next/link";
import { useRef, useState } from "react";
import { modules } from "../content";
import { Icon } from "./Icon";
import { Screen } from "./Screen";

/** Cards that slide sideways, with arrows and a line showing how far along you are. */
export function Features() {
  const list = useRef<HTMLUListElement>(null);
  const [at, setAt] = useState(0);
  const go = (d: number) => list.current?.scrollBy({ left: d * (list.current.firstElementChild!.clientWidth + 16), behavior: "smooth" });
  const button = "btn btn-line size-12 p-0 disabled:opacity-40";
  return (
    <>
      <ul ref={list} tabIndex={0} aria-label="Features" onScroll={({ currentTarget: e }) => setAt(e.scrollLeft / (e.scrollWidth - e.clientWidth))}
        className="-mx-5 flex snap-x scroll-px-5 gap-4 overflow-x-auto px-5 pb-6 pt-1 [scrollbar-width:none] lg:-mx-8 lg:scroll-px-8 lg:px-8">
        {modules.map((m) => (
          <li key={m.id} className="w-[85%] shrink-0 snap-start sm:w-[25rem]">
            <Link href={`/tour#${m.tour}`} className="card group flex h-full flex-col p-6 transition-[border-color,box-shadow] duration-300 hover:border-sun hover:shadow-[0_24px_40px_-28px_rgb(15_42_36/0.5)]">
              <Icon name={m.icon!} className="size-7 text-[#b9560c]" />
              <h3 className="mt-4 text-xl font-semibold tracking-tight">{m.title}</h3>
              <p className="mb-5 mt-2 text-base text-muted">{m.text}</p>
              <span className="mt-auto block overflow-hidden rounded-lg border border-line"><Screen src={m.img} alt={m.alt} sizes="400px" className="transition-transform duration-500 ease-out group-hover:scale-[1.04]" /></span>
              <span className="mt-5 flex items-center gap-2 text-base font-semibold">See the screens<Icon name="next" className="size-4 transition-transform duration-300 ease-out group-hover:translate-x-1" /></span>
            </Link>
          </li>
        ))}
      </ul>
      <div className="mt-4 flex items-center justify-between">
        <div aria-hidden className="h-0.5 w-40 overflow-hidden bg-line sm:w-72"><div className="h-full w-1/4 bg-ink" style={{ transform: `translateX(${at * 300}%)` }} /></div>
        <div className="flex gap-2.5">
          <button type="button" aria-label="Previous features" disabled={at < 0.01} onClick={() => go(-1)} className={button}><Icon name="previous" /></button>
          <button type="button" aria-label="Next features" disabled={at > 0.99} onClick={() => go(1)} className={button}><Icon name="next" /></button>
        </div>
      </div>
    </>
  );
}
