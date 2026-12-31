/** Same mark, wording and #ffa955 (the "sun" color) as the logo inside the product screenshots. */
export function Logo({ light = false }: { light?: boolean }) {
  return (
    <span className={`flex items-center gap-2 text-[1.05rem] font-bold tracking-tight sm:gap-2.5 sm:text-[1.45rem] ${light ? "text-white" : "text-deep"}`}>
      <svg viewBox="0 0 40 40" className="size-8 sm:size-10" aria-hidden>
        <rect width="40" height="40" rx="10" className="fill-sun" />
        <path d="M13 17v-2.5a7 7 0 0 1 14 0V17M7 20h26M11 20v11M29 20v11" fill="none" className="stroke-deep" strokeWidth="3.3" strokeLinecap="round" />
      </svg>
      <span>Commerce<span className="text-sun">DeskBD</span></span>
    </span>
  );
}
