"use client";
import Link from "next/link";
import { useRef } from "react";
import { modules } from "../content";
import { Screen } from "./Screen";

export function Features() {
  const list = useRef<HTMLUListElement>(null);
  const go = (d: number) => list.current?.scrollBy({ left: d * (list.current.firstElementChild!.clientWidth + 20), behavior: "smooth" });
  const arrow = "grid size-12 place-items-center rounded-lg border border-line bg-white text-xl hover:border-brand hover:text-brand";
  return (
    <>
      <ul ref={list} tabIndex={0} aria-label="Features" className="flex snap-x snap-mandatory gap-5 overflow-x-auto pb-4">
        {modules.map((m) => (
          <li key={m.id} className="flex w-[85%] shrink-0 snap-start flex-col rounded-2xl border border-line bg-white sm:w-[26rem]">
            <div className="grow p-6"><h3 className="text-xl font-bold">{m.title}</h3><p className="mt-2 text-muted">{m.text}</p></div>
            <Link href={`/tour#${m.tour}`} aria-label={`${m.title}: see the screens`} className="block px-6 pb-6">
              <Screen src={m.img} alt={m.alt} sizes="420px" className="rounded-lg border border-line" />
            </Link>
          </li>
        ))}
      </ul>
      <div className="mt-5 flex justify-end gap-2.5">
        <button type="button" aria-label="Previous features" onClick={() => go(-1)} className={arrow}>←</button>
        <button type="button" aria-label="Next features" onClick={() => go(1)} className={arrow}>→</button>
      </div>
    </>
  );
}
