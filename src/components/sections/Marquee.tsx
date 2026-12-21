import { marqueeWords } from "@/data/site";
import { CookieDoodle } from "@/components/ui/Doodle";

export function Marquee() {
  const row = (hidden: boolean) => (
    <ul className="flex shrink-0 items-center" aria-hidden={hidden || undefined}>
      {marqueeWords.map((w) => (
        <li key={w} className="flex items-center">
          <span className="label whitespace-nowrap px-6 text-[clamp(1.6rem,3.4vw,2.8rem)] text-creme">{w}</span>
          <CookieDoodle className="w-9 shrink-0 text-creme/60" strokeWidth={4} />
        </li>
      ))}
    </ul>
  );
  return (
    <section aria-label="Sobre os cookies" className="overflow-hidden bg-chocolate py-6">
      <div className="flex w-max animate-marquee motion-reduce:animate-none">
        {row(false)}
        {row(true)}
      </div>
    </section>
  );
}
