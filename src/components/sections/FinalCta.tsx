import Image from "next/image";
import { CheckerStrip } from "@/components/ui/CheckerStrip";
import { CookieDoodle } from "@/components/ui/Doodle";
import { InstaIcon, WhatsIcon } from "@/components/ui/Icons";
import { Reveal } from "@/components/ui/Reveal";
import { site } from "@/data/site";
import { whatsappLink } from "@/lib/whatsapp";

export function FinalCta() {
  return (
    <footer className="grain relative overflow-hidden bg-chocolate text-creme">
      <CheckerStrip className="h-6" />
      <CookieDoodle className="pointer-events-none absolute -right-24 top-20 w-[28rem] rotate-12 text-creme/5" strokeWidth={1.5} />

      <div className="container-b relative z-10 pb-10 pt-[var(--space-section)]">
        <Reveal>
          <p className="font-hand text-3xl text-[#f6c99a]">e aí…</p>
          <h2 className="font-display text-[clamp(3.6rem,13vw,12rem)] font-extrabold leading-[0.84] tracking-[-0.05em]">
            Bateu
            <br />
            <span className="md:pl-[18%]">vontade?</span>
          </h2>
        </Reveal>

        <Reveal delay={0.15} className="mt-12 flex flex-wrap items-center gap-4">
          <a href="#cardapio" className="label inline-flex h-16 items-center rounded-full bg-creme px-8 text-xl text-chocolate transition hover:-translate-y-0.5 hover:bg-white hover:shadow-drop">
            Montar meu pedido →
          </a>
          <a href={whatsappLink("Oi, Brookie! Quero fazer um pedido 🍪")} target="_blank" rel="noopener noreferrer" className="label inline-flex h-16 items-center gap-2 rounded-full border-2 border-creme px-7 text-xl transition hover:-translate-y-0.5 hover:bg-creme hover:text-chocolate">
            <WhatsIcon className="h-6 w-6" /> {site.whatsappDisplay}
          </a>
        </Reveal>

        <div className="mt-24 flex flex-col gap-8 border-t border-creme/20 pt-10 md:flex-row md:items-end md:justify-between">
          <div>
            <Image src="/images/brand/wordmark-creme.png" alt="Brookie" width={614} height={109} className="h-8 w-auto" />
            <p className="mt-3 text-sm text-creme/60">Cookies artesanais feitos à mão no {site.city}.</p>
          </div>
          <ul className="label flex flex-wrap gap-x-8 gap-y-3 text-sm">
            <li>
              <a href={site.instagramUrl} target="_blank" rel="noopener noreferrer" className="link-u inline-flex items-center gap-2"><InstaIcon className="h-4 w-4" /> @{site.instagram}</a>
            </li>
            <li>
              <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="link-u inline-flex items-center gap-2"><WhatsIcon className="h-4 w-4" /> WhatsApp</a>
            </li>
            <li><a href="#topo" className="link-u">voltar ao topo ↑</a></li>
          </ul>
          <p className="text-xs text-creme/50">© {2026} Brookie</p>
        </div>
      </div>
    </footer>
  );
}
