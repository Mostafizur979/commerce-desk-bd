"use client";
import Image from "next/image";
import { useRef, useState } from "react";

export type Shot = { src: string; title: string };

/** Thumbnails that open a full-size viewer. `from` is where this group starts in `all`, so the arrows run through every screen. */
export function Gallery({ shots, all, from }: { shots: Shot[]; all: Shot[]; from: number }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [i, setI] = useState<number | null>(null);
  const go = (d: number) => setI((n) => ((n ?? 0) + d + all.length) % all.length);
  const button = "h-11 rounded-lg border border-line px-5 font-semibold hover:bg-paper";
  return (
    <>
      <ul className="grid gap-x-6 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
        {shots.map((s, k) => (
          <li key={s.src}>
            <button type="button" onClick={() => { setI(from + k); dialog.current?.showModal(); }} className="block w-full text-left">
              <Image src={s.src} alt="" width={2400} height={1500} quality={90} sizes="(min-width: 1024px) 390px, (min-width: 640px) 50vw, 100vw" className="h-auto w-full rounded-lg border border-line transition-shadow hover:shadow-[0_14px_36px_-16px_rgb(7_56_45/0.45)]" />
              <span className="mt-2.5 block font-semibold">{s.title}</span>
            </button>
          </li>
        ))}
      </ul>
      <dialog
        ref={dialog}
        aria-label="Screen viewer"
        onClose={() => setI(null)}
        onClick={(e) => { if (e.target === dialog.current) dialog.current.close(); }}
        onKeyDown={(e) => { if (e.key === "ArrowRight") go(1); if (e.key === "ArrowLeft") go(-1); }}
        className="m-auto w-[min(1280px,96vw)] rounded-xl bg-white p-0 text-ink backdrop:bg-deep/80"
      >
        {i !== null && (
          <>
            <div className="relative aspect-[16/10] max-h-[calc(100dvh-8rem)] w-full bg-paper">
              <Image src={all[i].src} alt={all[i].title} fill quality={90} sizes="(min-width: 1280px) 1280px, 96vw" className="object-contain" />
            </div>
            <div className="flex flex-wrap items-center justify-between gap-3 px-4 py-3">
              <p className="font-semibold">{all[i].title} <span className="font-normal text-muted">{i + 1} of {all.length}</span></p>
              <div className="flex flex-wrap gap-2">
                <a href={all[i].src} target="_blank" className={`${button} grid place-items-center`}>Full size</a>
                <button type="button" onClick={() => go(-1)} className={button}>Previous</button>
                <button type="button" onClick={() => go(1)} className={button}>Next</button>
                <button type="button" onClick={() => dialog.current?.close()} className={button}>Close</button>
              </div>
            </div>
          </>
        )}
      </dialog>
    </>
  );
}
