"use client";
import { useState } from "react";
import { themes } from "../content";
import { Stack } from "./Switcher";

const screens = themes.map((th) => ({ ...th, alt: `The same store in the ${th.title.toLowerCase()} theme` }));

/** The whole section takes the chosen color, darkened so white text stays readable. */
export function ThemeSwitcher({ children }: { children: React.ReactNode }) {
  const [active, setActive] = useState("teal");
  const { color } = themes.find((th) => th.id === active)!;
  return (
    <section id="themes" className="py-20 text-white transition-colors duration-700 lg:py-28" style={{ backgroundColor: `color-mix(in oklab, ${color} 72%, black)` }}>
      <div className="mx-auto grid max-w-7xl items-center gap-10 px-5 lg:grid-cols-[minmax(0,5fr)_minmax(0,8fr)] lg:gap-16 lg:px-8">
        <div>
          {children}
          <div role="group" aria-label="Store color" className="mt-8 grid max-w-sm grid-cols-2 gap-3">
            {themes.map((th) => (
              <button key={th.id} type="button" aria-pressed={th.id === active} onClick={() => setActive(th.id)}
                className={`flex h-13 items-center gap-3 rounded-xl pl-2.5 pr-4 font-semibold transition-colors ${th.id === active ? "bg-white text-ink" : "bg-white/15 hover:bg-white/25"}`}>
                <span className="size-8 rounded-lg border-2 border-white" style={{ background: th.color }} />{th.title}
              </button>
            ))}
          </div>
        </div>
        <Stack items={screens} active={active} effect="animate-pour" sizes="(min-width: 1024px) 800px, 100vw" />
      </div>
    </section>
  );
}
