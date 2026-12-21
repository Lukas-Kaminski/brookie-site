import Image from "next/image";
import { CookieDoodle, BrownieDoodle } from "./Doodle";

type Props = {
  foto?: string;
  formato?: "cookie" | "brownie";
  alt: string;
  className?: string; // controls size
  sizes: string;
  objectPosition?: string;
  tone?: "light" | "dark";
  priority?: boolean;
};

/** Foto em "adesivo" redondo (como o cookie na mão da ilustração). Sem foto → desenho em traço. */
export function ProductArt({ foto, formato = "cookie", alt, className = "", sizes, objectPosition = "50% 55%", tone = "light", priority }: Props) {
  const ring = tone === "light" ? "ring-chocolate/90 bg-creme" : "ring-creme/80 bg-caramelo";
  return (
    <div className={`relative aspect-square shrink-0 rounded-full border-[6px] border-creme ring-2 ${ring} shadow-soft overflow-hidden ${className}`}>
      {foto ? (
        <Image src={foto} alt={alt} fill sizes={sizes} priority={priority} className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.06]" style={{ objectPosition }} />
      ) : (
        <div className={`grid h-full w-full place-items-center ${tone === "light" ? "bg-[#ead7c2] text-chocolate" : "bg-chocolate text-creme"}`} role="img" aria-label={alt}>
          {formato === "brownie" ? <BrownieDoodle className="w-[58%]" strokeWidth={2.5} /> : <CookieDoodle className="w-[62%] transition-transform duration-700 group-hover:rotate-12" strokeWidth={2.5} />}
        </div>
      )}
    </div>
  );
}
