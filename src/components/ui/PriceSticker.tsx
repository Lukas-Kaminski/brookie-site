import { brl } from "@/lib/format";

/** Preço como o adesivo redondo da embalagem kraft */
export function PriceSticker({ preco, className = "", tone = "light" }: { preco: number; className?: string; tone?: "light" | "dark" }) {
  const [int, cents] = brl(preco).replace("R$", "").trim().split(",");
  const c = tone === "light" ? "bg-chocolate text-creme" : "bg-creme text-chocolate";
  return (
    <span className={`inline-grid aspect-square place-items-center rounded-full ${c} font-label leading-none ${className}`}>
      <span className="flex items-start">
        <span className="mt-[0.2em] text-[0.38em] font-semibold">R$</span>
        <span className="text-[1em] font-bold tracking-tight">{int}</span>
        <span className="mt-[0.2em] text-[0.42em] font-semibold">,{cents}</span>
      </span>
    </span>
  );
}
