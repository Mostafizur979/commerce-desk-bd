import type { Metadata } from "next";
import Link from "next/link";
import { Footer } from "../components/Footer";
import { Gallery } from "../components/Gallery";
import { Header } from "../components/Header";
import groups from "./screens.json";

const all = groups.flatMap((g) => g.shots);

export const metadata: Metadata = {
  title: "Product tour: every screen of Commerce Desk BD",
  description: `See all ${all.length} screens: five online stores, themes, POS, stock, courier, accounts and settings.`,
};

export default function Tour() {
  return (
    <>
      <Header />
      <main id="top">
        <section className="relative overflow-hidden bg-deep pb-14 pt-24 text-white lg:pb-20 lg:pt-28">
          <div aria-hidden className="awning absolute inset-x-0 top-0 animate-unroll" />
          <div className="mx-auto max-w-7xl px-5 lg:px-8">
            <h1 className="max-w-4xl text-[clamp(2.4rem,5.4vw,4.4rem)]">See every screen before you decide</h1>
            <p className="mt-5 max-w-2xl text-xl text-mint">All {all.length} screens of the store and the admin panel, with demo products. Select one to see it full size.</p>
            <nav aria-label="Screen groups" className="mt-9 flex flex-wrap gap-2.5">
              {groups.map((g) => <a key={g.id} href={`#${g.id}`} className="rounded-lg bg-white/10 px-4 py-2 transition-colors hover:bg-sun hover:text-deep">{g.title} <span className="opacity-75">{g.shots.length}</span></a>)}
            </nav>
          </div>
        </section>
        {groups.map((g, n) => (
          <section key={g.id} id={g.id} className={`py-14 lg:py-20 ${n % 2 ? "bg-paper" : ""}`}>
            <div className="mx-auto max-w-7xl px-5 lg:px-8">
              <h2 className="text-[clamp(1.8rem,3.4vw,2.7rem)]">{g.title}</h2>
              <p className="mb-9 mt-2.5 text-xl text-muted">{g.text}</p>
              <Gallery shots={g.shots} all={all} from={all.indexOf(g.shots[0])} />
            </div>
          </section>
        ))}
        <section className="bg-deep py-16 text-white">
          <div className="mx-auto flex max-w-7xl flex-col items-start gap-6 px-5 md:flex-row md:items-center md:justify-between lg:px-8">
            <h2 className="text-[clamp(1.8rem,3.4vw,2.7rem)]">Want to see it with your products?</h2>
            <Link href="/#contact" className="btn btn-sun shrink-0 text-lg">Get a price</Link>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
