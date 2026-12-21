import { byLinha, type Product } from "@/data/products";
import { ProductArt } from "@/components/ui/ProductArt";
import { PriceSticker } from "@/components/ui/PriceSticker";
import { AddButton } from "@/components/ui/AddButton";
import { Reveal } from "@/components/ui/Reveal";
import { HandArrow } from "@/components/ui/Doodle";

export function MenuFixo({ products }: { products: Product[] }) {
  const items = byLinha(products, "fixo");
  if (!items.length) return null;
  const [hero, ...rest] = items;

  return (
    <section id="cardapio" aria-labelledby="fixo-titulo" className="grain relative bg-massa section-y">
      <div className="container-b relative z-10">
        <header className="mb-14 flex flex-wrap items-end justify-between gap-6 md:mb-20">
          <Reveal>
            <p className="label text-sm text-caramelo">01 — cardápio fixo</p>
            <h2 id="fixo-titulo" className="mt-3 font-display text-[clamp(3rem,8vw,7rem)] font-extrabold leading-[0.88] tracking-[-0.045em] text-chocolate">
              Os de sempre.
            </h2>
          </Reveal>
          <Reveal delay={0.1} className="max-w-xs">
            <p className="text-tinta/75">Todo dia no forno. Todos com mais de 100g e massa amanteigada crocante por fora, macia por dentro.</p>
          </Reveal>
        </header>

        {/* featured */}
        <Reveal className="group relative mb-20 grid items-center gap-8 md:mb-28 md:grid-cols-12">
          <div className="relative md:col-span-6 lg:col-span-5">
            <ProductArt foto={hero.foto} formato={hero.formato} alt={hero.nome} sizes="(min-width: 768px) 40vw, 90vw" className="mx-auto w-[86%] md:w-full" />
            <PriceSticker preco={hero.preco} className="absolute -right-2 top-2 w-24 rotate-12 text-[2rem] shadow-soft md:w-28 md:text-[2.3rem]" />
          </div>
          <div className="md:col-span-6 md:col-start-7 lg:col-start-7">
            <p className="font-hand text-3xl text-caramelo">{hero.nota ?? "o favorito"}</p>
            <h3 className="mt-1 font-label text-[clamp(2.6rem,5.5vw,4.6rem)] font-bold uppercase leading-[0.95] text-chocolate">{hero.nome}</h3>
            <p className="mt-5 max-w-md text-lg text-tinta/80">{hero.descricao}</p>
            <div className="mt-8">
              <AddButton id={hero.id} nome={hero.nome} />
            </div>
          </div>
        </Reveal>

        {/* staggered editorial list */}
        <ul className="grid gap-x-16 gap-y-14 md:grid-cols-2">
          {rest.map((p, i) => (
            <Reveal as="li" key={p.id} delay={(i % 2) * 0.1} className={`group ${i % 2 === 1 ? "md:mt-28" : ""}`}>
              <article className="flex items-start gap-5 sm:gap-7">
                <div className="relative w-32 shrink-0 sm:w-44">
                  <ProductArt foto={p.foto} formato={p.formato} alt={p.nome} sizes="180px" className="w-full transition-transform duration-500 group-hover:-rotate-6" />
                  <span className="label absolute -left-2 -top-2 grid h-9 w-9 place-items-center rounded-full bg-massa text-sm text-caramelo ring-2 ring-caramelo">{String(i + 2).padStart(2, "0")}</span>
                </div>
                <div className="pt-2">
                  {p.nota && <p className="font-hand text-2xl leading-none text-caramelo">{p.nota}</p>}
                  <h3 className="mt-1 font-label text-2xl font-bold uppercase leading-tight text-chocolate sm:text-3xl">{p.nome}</h3>
                  <p className="mt-2 text-[0.97rem] leading-relaxed text-tinta/75">{p.descricao}</p>
                  <div className="mt-5 flex items-center gap-4">
                    <PriceSticker preco={p.preco} className="w-16 text-[1.35rem]" />
                    <AddButton id={p.id} nome={p.nome} size="sm" />
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </ul>

        <div className="mt-20 flex items-center justify-center gap-3 text-caramelo">
          <p className="font-hand text-2xl">tem mais coisa boa aqui embaixo</p>
          <HandArrow className="w-10 rotate-90" />
        </div>
      </div>
    </section>
  );
}
