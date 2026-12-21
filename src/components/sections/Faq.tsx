import { faq } from "@/data/site";
import { Reveal } from "@/components/ui/Reveal";

export function Faq() {
  return (
    <section aria-labelledby="faq-titulo" className="grain relative bg-massa pb-[var(--space-section)]">
      <div className="container-b relative z-10 grid gap-10 md:grid-cols-12">
        <Reveal className="md:col-span-4">
          <p className="label text-sm text-caramelo">antes de pedir</p>
          <h2 id="faq-titulo" className="mt-3 font-display text-[clamp(2.2rem,4.6vw,3.8rem)] font-extrabold leading-[0.92] tracking-[-0.04em] text-chocolate">
            Perguntas rápidas.
          </h2>
        </Reveal>
        <div className="md:col-span-8">
          {faq.map((f, i) => (
            <details key={f.q} className="group border-b-2 border-chocolate/15 py-5 first:border-t-2" name="faq">
              <summary className="flex cursor-pointer list-none items-center gap-5 text-chocolate [&::-webkit-details-marker]:hidden">
                <span className="label text-sm text-caramelo">{String(i + 1).padStart(2, "0")}</span>
                <span className="flex-1 font-label text-xl font-semibold uppercase sm:text-2xl">{f.q}</span>
                <span aria-hidden className="grid h-9 w-9 shrink-0 place-items-center rounded-full border-2 border-chocolate text-xl transition-transform duration-300 group-open:rotate-45 group-open:bg-chocolate group-open:text-creme">
                  +
                </span>
              </summary>
              <p className="mt-3 max-w-2xl pl-10 text-tinta/75">{f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
