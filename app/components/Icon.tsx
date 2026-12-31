/** One stroke style for every interface icon. */
export function Icon({ d, className = "size-5" }: { d: string; className?: string }) {
  return <svg viewBox="0 0 24 24" className={`shrink-0 ${className}`} fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden><path d={d} /></svg>;
}

export const arrow = "M5 12h14M13 6l6 6-6 6";
export const parcel = "M4 8l8-4 8 4v8l-8 4-8-4V8ZM4 8l8 4 8-4M12 12v8";
