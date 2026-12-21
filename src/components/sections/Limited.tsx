import Image from "next/image";
import { byLinha, type Product } from "@/data/products";
import { PriceSticker } from "@/components/ui/PriceSticker";
import { AddButton } from "@/components/ui/AddButton";
import { Reveal } from "@/components/ui/Reveal";
import { CookieDoodle } from "@/components/ui/Doodle";

const offsets = ["lg:mt-0", "lg:mt-24", "lg:mt-8", "lg:mt-32"];
const tilts = [-2, 2, -1.5, 2.5];

export function Limited({ products }: { products: Product[] }) {
  const items = byLinha(products, "especial");
  if (!items.length) return null;

  return (
    <section id="limitada" aria-labelledby="limitada-titulo" className="grain relative overflow-hidden bg-chocolate text-creme section-y">
      {/* curved top edge — the cookie's bite */}
      <svg aria-hidden className="absolute inset-x-0 -top-px h-10 w-full text-massa md:h-16" viewBox="0 0 1440 80" preserveAspectRatio="none">
        <path fill="currentColor" d="M0 0h1440v20c-80 0-120 50-200 50s-110-40-190-40-120 45-210 45S700 20 600 20 470 60 380 60 240 25 160 25 40 55 0 50Z" />
      </svg>
      <CookieDoodle className="pointer-events-none absolute -left-20 bottom-10 w-80 -rotate-12 text-creme/5" strokeWidth={2} />

      <div className="container-b relative z-10 pt-6">
        <header className="grid gap-6 md:grid-cols-12 md:items-end">
          <Reveal className="md:col-span-8">
            <p className="label mb-4 text-sm text-creme/60">02 — especiais</p>
            <span className="label inline-block -rotate-3 rounded-full bg-morango px-4 py-1.5 text-sm text-white shadow-soft">edição limitada</span>
            <h2 id="limitada-titulo" className="mt-5 font-display text-[clamp(3rem,8vw,7rem)] font-extrabold leading-[0.88] tracking-[-0.045em]">
              Enquanto <span className="text-[#f6c99a]">durar.</span>
            </h2>
          </Reveal>
          <Reveal delay={0.1} className="md:col-span-4">
            <p className="max-w-xs text-creme/80">Sabores que entram e saem do cardápio. Quando acaba, acabou. Não deixa pra depois.</p>
          </Reveal>
        </header>

        <ul className="-mx-[var(--gutter)] mt-14 flex snap-x snap-mandatory gap-5 overflow-x-auto px-[var(--gutter)] pb-6 [scrollbar-width:none] lg:mx-0 lg:grid lg:grid-cols-4 lg:gap-7 lg:overflow-visible lg:px-0">
          {items.map((p, i) => (
            <Reveal as="li" key={p.id} delay={i * 0.08} className={`group w-[76%] shrink-0 snap-center sm:w-[46%] lg:w-auto ${offsets[i % 4]}`}>
              <article>
                <div className="relative" style={{ rotate: `${tilts[i % 4]}deg` }}>
                  <span aria-hidden className="checker absolute -top-3 left-6 z-10 h-6 w-16 rotate-[-6deg]" style={{ ["--sq" as string]: "8px" }} />
                  <div className="relative aspect-[3/4] overflow-hidden rounded-[var(--radius-card)] border-[6px] border-creme bg-creme shadow-drop">
                    {p.foto && (
                      <Image src={p.foto} alt={p.nome} fill sizes="(min-width: 1024px) 22vw, 75vw" className="object-cover transition-transform duration-700 group-hover:scale-[1.06]" style={{ objectPosition: "50% 45%" }} />
                    )}
                  </div>
                  <PriceSticker preco={p.preco} tone="dark" className="absolute -bottom-5 -right-3 w-20 rotate-[10deg] text-[1.6rem] shadow-soft" />
                </div>
                <h3 className="mt-8 font-label text-2xl font-bold uppercase leading-tight">{p.nome}</h3>
                <p className="mt-2 text-[0.95rem] leading-relaxed text-creme/75">{p.descricao}</p>
                <div className="mt-5">
                  <AddButton id={p.id} nome={p.nome} tone="dark" size="sm" />
                </div>
              </article>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
