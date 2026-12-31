"use client";
import { useState } from "react";
import { posNotes } from "../content";
import { Screen } from "./Screen";

/** The counter screen. Choosing a note zooms in on that area; choosing it again zooms back out. */
export function PosTour() {
  const [on, setOn] = useState<number | null>(null);
  const at = on === null ? null : posNotes[on];
  // The order panel sits on the right edge, so zoom from there to show all of it.
  const x = at && at.x > 60 ? 100 : at?.x;
  return (
    <>
      <div className="stand mx-auto mt-12 max-w-5xl">
        <div className="rounded-2xl bg-ink p-2 shadow-[0_40px_60px_-30px_rgb(7_56_45/0.7)] sm:p-3.5">
          <div className="overflow-hidden rounded-lg">
            <div className="relative transition-[transform,transform-origin] duration-700 ease-out" style={{ transform: at ? "scale(2)" : "none", transformOrigin: at ? `${x}% ${at.y}%` : "50% 50%" }}>
              <Screen src="/tour/sales/04.webp" alt="POS screen with five numbered areas, explained below" sizes="(min-width: 1024px) 1600px, 200vw" />
              {posNotes.map((n, i) => <span key={n.title} aria-hidden style={{ left: `${n.x}%`, top: `${n.y}%` }} className={`absolute grid size-6 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-sun text-sm font-bold text-deep ring-4 ring-sun/35 transition-[scale] duration-700 ease-out sm:size-9 sm:text-lg ${at ? "scale-50" : ""}`}>{i + 1}</span>)}
            </div>
          </div>
        </div>
        <div aria-hidden className="mx-auto h-8 w-[18%] bg-ink sm:h-12" />
        <div aria-hidden className="mx-auto h-2.5 w-[34%] rounded-full bg-ink" />
      </div>
      <ol className="mt-10 flex snap-x gap-3 overflow-x-auto p-1 [scrollbar-width:none] max-lg:-mx-5 max-lg:scroll-px-5 max-lg:px-5 lg:grid lg:grid-cols-5">
        {posNotes.map((n, i) => (
          <li key={n.title} className="w-64 shrink-0 snap-start lg:w-auto">
            <button type="button" aria-pressed={i === on} onClick={() => setOn(i === on ? null : i)} className={`flex h-full w-full flex-col rounded-xl p-4 text-left transition-colors ${i === on ? "bg-white shadow-[0_14px_30px_-18px_rgb(15_42_36/0.5)]" : "hover:bg-white/70"}`}>
              <span className="flex items-center gap-2.5 text-lg font-semibold"><span className={`grid size-8 shrink-0 place-items-center rounded-full text-base transition-colors ${i === on ? "bg-sun text-deep" : "bg-deep text-white"}`}>{i + 1}</span>{n.title}</span>
              <span className="mt-2 block text-base text-muted">{n.text}</span>
            </button>
          </li>
        ))}
      </ol>
    </>
  );
}
