import Link from "next/link";
import { modules } from "../content";
import { arrow, Icon } from "./Icon";
import { Screen } from "./Screen";

const looks: Record<string, string> = {
  pos: "bg-deep text-white sm:col-span-2 lg:row-span-2",
  website: "bg-mint sm:col-span-2",
};

/** Eight areas at a glance; the first and last are larger and show their screen. */
export function Features() {
  return (
    <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {modules.map((m) => (
        <li key={m.id} className={`rounded-2xl ${looks[m.id] ?? "bg-white"}`}>
          <Link href={`/tour#${m.tour}`} className="group flex h-full flex-col overflow-hidden rounded-2xl p-6">
            <span className="flex items-center justify-between">
              <Icon d={m.icon!} className={`size-8 ${m.id === "pos" ? "text-sun" : "text-brand"}`} />
              <Icon d={arrow} className="size-5 opacity-50 transition duration-300 ease-out group-hover:translate-x-1 group-hover:opacity-100" />
            </span>
            <h3 className={`mt-5 font-bold ${m.id === "pos" ? "text-3xl" : "text-xl"}`}>{m.title}</h3>
            <p className={`mt-1.5 max-w-md ${m.id === "pos" ? "text-mint" : "text-base text-muted"}`}>{m.text}</p>
            {m.img && (
              <div className={`-mb-6 -mr-6 mt-6 overflow-hidden rounded-tl-xl ${m.id === "pos" ? "grow" : "h-36"}`}>
                <Screen src={m.img} alt={m.alt!} sizes="(min-width: 1024px) 620px, 100vw" className="transition-transform duration-500 ease-out group-hover:scale-[1.03]" />
              </div>
            )}
          </Link>
        </li>
      ))}
    </ul>
  );
}
