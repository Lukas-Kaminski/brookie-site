import Image from "next/image";
import { byLinha, type Product } from "@/data/products";
import { AddButton } from "@/components/ui/AddButton";
import { Reveal } from "@/components/ui/Reveal";
import { BrownieDoodle } from "@/components/ui/Doodle";
import { brl } from "@/lib/format";

export function Brownies({ products }: { products: Product[] }) {
  const items = byLinha(products, "brownie");
  if (!items.length) return null;

  return (
    <section id="brownies" aria-labelledby="brownies-titulo" className="grain relative overflow-hidden bg-creme section-y">
      <div className="container-b relative z-10 grid gap-14 lg:grid-cols-12 lg:gap-10">
        {/* image stack */}
        <div className="relative mx-auto w-[88%] max-w-md min-w-0 sm:w-full lg:col-span-5 lg:max-w-none">
          <Reveal variant="bite" className="relative aspect-[4/5] overflow-hidden rounded-[var(--radius-card)] shadow-drop">
            <Image src="/images/products/brownie-doce-de-leite.webp" alt="Brownies empilhados recheados com doce de leite" fill sizes="(min-width: 1024px) 38vw, 90vw" className="object-cover" />
          </Reveal>
          <Reveal delay={0.3} rotate={7} className="absolute -bottom-10 -right-4 w-[48%] sm:-right-10">
            <div className="relative aspect-[3/4] overflow-hidden rounded-2xl border-[6px] border-massa shadow-drop">
              <Image src="/images/products/bites.webp" alt="Saquinho kraft de Brownie Bites com o adesivo da Brookie" fill sizes="(min-width: 1024px) 18vw, 45vw" className="object-cover" style={{ objectPosition: "60% 70%" }} />
            </div>
          </Reveal>
          <p className="absolute -left-2 -top-8 -rotate-6 font-hand text-3xl text-caramelo">time brownie ✦</p>
        </div>

        {/* menu list with dotted leaders */}
        <div className="min-w-0 lg:col-span-6 lg:col-start-7 lg:pt-10">
          <Reveal>
            <p className="label text-sm text-caramelo">03 — brownies & bites</p>
            <h2 id="brownies-titulo" className="mt-3 font-display text-[clamp(2.6rem,6vw,5.2rem)] font-extrabold leading-[0.9] tracking-[-0.04em] text-chocolate">
              E pra quem é
              <br />
              do brownie.
            </h2>
            <p className="mt-5 max-w-md text-tinta/75">Casquinha crocante, miolo denso. Quadradinhos de 6×6 e o saquinho de Bites, que some rápido.</p>
          </Reveal>

          <ul className="mt-10 divide-y-2 divide-dashed divide-chocolate/20 border-y-2 border-dashed border-chocolate/20">
            {items.map((p, i) => (
              <Reveal as="li" key={p.id} delay={i * 0.06} className="py-5">
                <article className="flex flex-wrap items-center gap-x-4 gap-y-3 sm:flex-nowrap">
                  <div className="relative h-14 w-14 shrink-0 overflow-hidden rounded-full border-2 border-massa bg-[#ead7c2] text-chocolate ring-2 ring-chocolate/70">
                    {p.foto ? <Image src={p.foto} alt="" fill sizes="56px" className="object-cover" /> : <BrownieDoodle className="m-auto mt-2 w-10" />}
                  </div>
                  <div className="min-w-0 flex-1 basis-[calc(100%-5rem)] sm:basis-auto">
                    <div className="flex flex-wrap items-baseline gap-x-2">
                      <h3 className="font-label text-xl font-bold uppercase text-chocolate">{p.nome}</h3>
                      <span aria-hidden className="mb-1 hidden flex-1 border-b-2 border-dotted border-chocolate/40 sm:block" />
                      <span className="font-label text-xl font-bold text-chocolate tabular-nums">{brl(p.preco)}</span>
                    </div>
                    <p className="mt-1 text-sm text-tinta/70">
                      {p.descricao}
                      {p.nota && <span className="ml-2 font-hand text-lg text-caramelo">{p.nota}</span>}
                    </p>
                  </div>
                  <div className="ml-[4.5rem] sm:ml-0">
                    <AddButton id={p.id} nome={p.nome} size="sm" />
                  </div>
                </article>
              </Reveal>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
