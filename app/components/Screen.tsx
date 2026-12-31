import Image from "next/image";

/** A product screenshot (16:10). Quality 90 keeps small interface text sharp. */
export function Screen({ src, alt, sizes, className = "", preload }: { src: string; alt: string; sizes: string; className?: string; preload?: boolean }) {
  return <Image src={src} alt={alt} width={2400} height={1500} sizes={sizes} quality={90} preload={preload} className={`h-auto w-full ${className}`} />;
}

/** The screenshot inside a browser window. Children are placed over the screenshot. */
export function Window({ className = "", children, ...screen }: Parameters<typeof Screen>[0] & { children?: React.ReactNode }) {
  return (
    <div className={`overflow-hidden rounded-xl bg-white shadow-[0_30px_60px_-20px_rgb(0_0_0/0.55)] ${className}`}>
      <div aria-hidden className="flex gap-1.5 border-b border-line px-3 py-2"><i className="size-2 rounded-full bg-line" /><i className="size-2 rounded-full bg-line" /><i className="size-2 rounded-full bg-line" /></div>
      <div className="relative"><Screen {...screen} />{children}</div>
    </div>
  );
}
