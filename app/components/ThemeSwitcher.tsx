"use client";
import { useState } from "react";
import { themes } from "../content";
import { Screen } from "./Screen";

export function ThemeSwitcher() {
  const [active, setActive] = useState(themes[0].id);
  return (
    <div>
      <div role="group" aria-label="Store color" className="mb-5 flex flex-wrap gap-3">
        {themes.map((th) => (
          <button key={th.id} type="button" aria-pressed={th.id === active} onClick={() => setActive(th.id)}
            className={`flex h-12 items-center gap-2.5 rounded-lg border-2 bg-white pl-2.5 pr-4 font-semibold text-ink ${th.id === active ? "border-sun" : "border-transparent"}`}>
            <span className="size-6 rounded-md" style={{ background: th.color }} />{th.title}
          </button>
        ))}
      </div>
      <div className="grid overflow-hidden rounded-xl">
        {themes.map((th) => (
          <div key={th.id} aria-hidden={th.id !== active} className={`[grid-area:1/1] transition-opacity duration-500 ${th.id === active ? "" : "opacity-0"}`}>
            <Screen src={th.img} alt={`The same store in the ${th.title.toLowerCase()} theme`} sizes="(min-width: 1024px) 800px, 100vw" />
          </div>
        ))}
      </div>
    </div>
  );
}
