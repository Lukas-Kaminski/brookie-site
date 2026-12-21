import Image from "next/image";
import { Reveal } from "@/components/ui/Reveal";
import { site } from "@/data/site";

// ⚠️ Texto provisório — substituir pela história real da marca
export function Story() {
  return (
    <section aria-labelledby="quem-titulo" className="grain relative overflow-hidden bg-massa section-y">
      <div className="container-b relative z-10 grid items-center gap-12 md:grid-cols-12">
        <div className="relative mx-auto w-[62%] max-w-[300px] md:order-2 md:col-span-4 md:col-start-9 md:w-full md:max-w-none">
          <Reveal y={40}>
            <Image src="/images/brand/menina-solid.webp" alt="Ilustração da Brookie: uma menina de cabelo longo, calça pantalona e tênis xadrez, segurando um cookie" width={532} height={1052} className="h-auto w-full" />
          </Reveal>
          <p className="absolute -left-10 top-6 -rotate-12 font-hand text-2xl text-caramelo md:-left-20">prazer!</p>
        </div>

        <div className="md:order-1 md:col-span-7">
          <Reveal>
            <p className="label text-sm text-caramelo">quem faz</p>
            <h2 id="quem-titulo" className="mt-3 font-display text-[clamp(2.6rem,6.4vw,5.6rem)] font-extrabold leading-[0.9] tracking-[-0.045em] text-chocolate">
              Uma cozinha,
              <br />
              um forno e manteiga
              <br />
              <span className="text-caramelo">sem dó.</span>
            </h2>
          </Reveal>
          <Reveal delay={0.12} className="mt-8 grid max-w-2xl gap-5 text-lg leading-relaxed text-tinta/80 sm:grid-cols-2">
            <p>A Brookie nasceu do jeito mais simples: vontade de fazer o cookie que a gente queria comer. Grande, pesado, com recheio de verdade.</p>
            <p>Tudo é feito à mão, em fornadas pequenas, aqui no {site.city}. O nome vem do brownie com cookie, o melhor dos dois mundos.</p>
          </Reveal>
          <Reveal delay={0.2} className="mt-10">
            <a href={site.instagramUrl} target="_blank" rel="noopener noreferrer" className="label link-u text-lg text-chocolate">
              acompanha as fornadas no @{site.instagram} →
            </a>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
