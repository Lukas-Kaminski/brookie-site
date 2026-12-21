import Image from "next/image";
import { Reveal } from "@/components/ui/Reveal";
import { CookieDoodle } from "@/components/ui/Doodle";

const cuts = [
  { src: "/images/editorial/ovomaltine-rocks.webp", alt: "Cookie de Ovomaltine partido, com recheio cremoso e Rocks por cima", note: "ovomaltine + rocks", cls: "md:col-start-1 md:row-start-1 md:mt-24", rot: -4, pos: "50% 75%" },
  { src: "/images/editorial/ninho-nutella-corte.webp", alt: "Cookie de Ninho com Nutella aberto, cheio de recheio", note: "ninho + nutella", cls: "md:col-start-2 md:row-start-1", rot: 3, pos: "50% 55%" },
  { src: "/images/editorial/morango-corte.webp", alt: "Cookie de chocolate com morango partido, recheio rosa de brigadeiro de morango", note: "morango + stikadinho", cls: "md:col-start-3 md:row-start-1 md:mt-40", rot: -2, pos: "45% 50%" },
];

export function CutManifesto() {
  return (
    <section className="grain relative overflow-hidden bg-caramelo text-creme section-y">
      <CookieDoodle className="pointer-events-none absolute -right-16 -top-10 w-72 rotate-12 text-creme/10" strokeWidth={2} />
      <div className="container-b relative z-10">
        <div className="grid gap-10 md:grid-cols-12 md:items-end">
          <Reveal className="md:col-span-8">
            <p className="label mb-5 text-sm text-creme/70">o corte não mente</p>
            <h2 className="font-display text-[clamp(2.8rem,7.2vw,6.4rem)] font-extrabold leading-[0.9] tracking-[-0.04em]">
              A gente não
              <br />
              economiza <span className="italic text-[#f6c99a]">recheio.</span>
            </h2>
          </Reveal>
          <Reveal className="md:col-span-4" delay={0.15}>
            <p className="max-w-sm text-lg leading-relaxed text-creme/85">
              Cada cookie sai do forno com mais de 100g. Por fora, casquinha crocante. Por dentro, massa macia e recheio de sobra. Parte ao meio e você vai entender.
            </p>
          </Reveal>
        </div>

        <ul className="mt-16 grid grid-cols-2 gap-5 md:mt-20 md:grid-cols-3 md:gap-8">
          {cuts.map((c, i) => (
            <li key={c.src} className={`${c.cls} ${i === 2 ? "col-span-2 mx-auto w-2/3 md:col-span-1 md:w-full" : ""}`}>
              <figure className="group">
                <div className="relative" style={{ rotate: `${c.rot}deg` }}>
                  {/* checker tape */}
                  <span aria-hidden className="checker absolute -top-3 left-1/2 z-10 h-6 w-20 -translate-x-1/2 rotate-[-4deg] opacity-90" style={{ ["--sq" as string]: "8px" }} />
                  <Reveal variant="bite" delay={i * 0.12} className="relative aspect-[4/5] overflow-hidden rounded-[var(--radius-card)] border-[6px] border-creme shadow-drop">
                    <Image src={c.src} alt={c.alt} fill sizes="(min-width: 768px) 30vw, 50vw" className="object-cover transition-transform duration-700 group-hover:scale-[1.05]" style={{ objectPosition: c.pos }} />
                  </Reveal>
                </div>
                <figcaption className="mt-4 text-center font-hand text-2xl text-[#f6c99a] md:text-3xl">{c.note}</figcaption>
              </figure>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
