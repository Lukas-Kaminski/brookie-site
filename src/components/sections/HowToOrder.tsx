import { steps, site } from "@/data/site";
import { Reveal } from "@/components/ui/Reveal";
import { WhatsIcon } from "@/components/ui/Icons";
import { whatsappLink } from "@/lib/whatsapp";

/** Formato "comanda" — papel com bordas serrilhadas */
export function HowToOrder() {
  return (
    <section id="como-pedir" aria-labelledby="pedir-titulo" className="grain relative bg-caramelo section-y">
      <div className="container-b relative z-10">
        <Reveal className="relative mx-auto max-w-5xl" rotate={-1}>
          <div
            className="bg-massa px-6 py-14 text-chocolate shadow-drop sm:px-12 md:px-16"
            style={{
              WebkitMask:
                "radial-gradient(12px at 50% 0, #0000 98%, #000) 50% 0 / 30px 51% repeat-x, radial-gradient(12px at 50% 100%, #0000 98%, #000) 50% 100% / 30px 51% repeat-x",
              mask: "radial-gradient(12px at 50% 0, #0000 98%, #000) 50% 0 / 30px 51% repeat-x, radial-gradient(12px at 50% 100%, #0000 98%, #000) 50% 100% / 30px 51% repeat-x",
            }}
          >
            <div className="flex flex-wrap items-end justify-between gap-4 border-b-2 border-dashed border-chocolate/30 pb-8">
              <div>
                <p className="label text-sm text-caramelo">comanda nº 001 · como pedir</p>
                <h2 id="pedir-titulo" className="mt-2 font-display text-[clamp(2.4rem,5.5vw,4.6rem)] font-extrabold leading-[0.92] tracking-[-0.04em]">
                  Pedir é fácil. Esperar é que é difícil.
                </h2>
              </div>
            </div>

            <ol className="mt-10 grid gap-10 md:grid-cols-3 md:gap-8">
              {steps.map((s, i) => (
                <Reveal as="li" key={s.n} delay={i * 0.1} className={i === 1 ? "md:mt-10" : i === 2 ? "md:mt-20" : ""}>
                  <span className="font-display text-6xl font-extrabold text-caramelo/35">{s.n}</span>
                  <h3 className="mt-1 font-label text-2xl font-bold uppercase">{s.title}</h3>
                  <p className="mt-2 text-tinta/75">{s.text}</p>
                </Reveal>
              ))}
            </ol>

            <div className="mt-12 flex flex-wrap items-center gap-x-6 gap-y-4 border-t-2 border-dashed border-chocolate/30 pt-8">
              <a href="#cardapio" className="label inline-flex h-14 items-center rounded-full bg-chocolate px-7 text-lg text-creme transition hover:-translate-y-0.5 hover:bg-tinta hover:shadow-soft">
                Montar meu pedido →
              </a>
              <a href={whatsappLink("Oi, Brookie! Quero fazer um pedido 🍪")} target="_blank" rel="noopener noreferrer" className="label link-u inline-flex items-center gap-2 text-lg">
                <WhatsIcon /> {site.whatsappDisplay}
              </a>
              <p className="font-hand text-2xl text-caramelo sm:ml-auto">entrega a combinar ✦</p>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
