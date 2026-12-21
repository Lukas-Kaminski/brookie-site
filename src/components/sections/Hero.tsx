"use client";

import Image from "next/image";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { CheckerStrip } from "@/components/ui/CheckerStrip";
import { HandArrow, CookieDoodle } from "@/components/ui/Doodle";
import { WhatsIcon } from "@/components/ui/Icons";
import { whatsappLink } from "@/lib/whatsapp";

const lines = [
  { t: "Cookie", c: "" },
  { t: "de verdade", c: "pl-[8%] md:pl-[10%]" },
  { t: "pesa +100g.", c: "text-caramelo" },
];

export function Hero() {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const spin = useTransform(scrollYProgress, [0, 1], [-6, 18]);
  const lift = useTransform(scrollYProgress, [0, 1], [0, -60]);
  const walk = useTransform(scrollYProgress, [0, 1], [0, 90]);

  return (
    <section ref={ref} id="topo" className="grain relative overflow-hidden bg-massa pt-28 md:pt-32">
      {/* floating doodles */}
      <CookieDoodle className="pointer-events-none absolute -left-10 top-40 hidden w-40 rotate-12 text-chocolate/10 md:block" />
      <CookieDoodle className="pointer-events-none absolute right-[38%] top-24 hidden w-16 -rotate-12 text-caramelo/25 lg:block" />

      <div className="container-b relative grid grid-cols-1 gap-y-6 pb-16 md:grid-cols-12 md:pb-20">
        {/* copy */}
        <div className="relative z-10 md:col-span-7 md:pt-10">
          <motion.p
            className="label mb-6 inline-flex items-center gap-3 text-sm text-caramelo"
            initial={reduce ? false : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <span className="h-px w-10 bg-caramelo" /> cookies artesanais · Rio de Janeiro
          </motion.p>

          <h1 className="font-display whitespace-nowrap text-[13.4vw] md:text-[clamp(3.4rem,8.2vw,7.4rem)] font-extrabold leading-[0.86] tracking-[-0.045em] text-chocolate">
            {lines.map((l, i) => (
              <span key={l.t} className="block overflow-hidden pb-[0.06em]">
                <motion.span
                  className={`block ${l.c}`}
                  initial={reduce ? false : { y: "105%" }}
                  animate={{ y: 0 }}
                  transition={{ duration: 0.8, delay: 0.1 + i * 0.12, ease: [0.22, 1, 0.36, 1] }}
                >
                  {l.t}
                </motion.span>
              </span>
            ))}
          </h1>

          <motion.div
            initial={reduce ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.55 }}
            className="mt-8 max-w-md"
          >
            <p className="text-lg leading-relaxed text-tinta/80">
              Massa amanteigada, crocante por fora, macia por dentro, e recheio que não cabe dentro. Feito à mão, em pequenas fornadas.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a href="#cardapio" className="label inline-flex h-14 items-center gap-2 rounded-full bg-chocolate px-7 text-lg text-creme transition hover:-translate-y-0.5 hover:bg-tinta hover:shadow-soft">
                Montar meu pedido <span aria-hidden>→</span>
              </a>
              <a href={whatsappLink("Oi, Brookie! Quero fazer um pedido 🍪")} target="_blank" rel="noopener noreferrer" className="label inline-flex h-14 items-center gap-2 rounded-full border-2 border-chocolate px-6 text-lg text-chocolate transition hover:-translate-y-0.5 hover:bg-chocolate hover:text-creme">
                <WhatsIcon /> Chamar no Whats
              </a>
            </div>
          </motion.div>
        </div>

        {/* visual: sticker photo + walking girl */}
        <div className="relative mx-auto h-[440px] w-full max-w-[420px] sm:h-[520px] md:col-span-5 md:h-[640px] md:max-w-none">
          <motion.div
            style={reduce ? undefined : { rotate: spin, y: lift }}
            initial={reduce ? false : { scale: 0.85, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.9, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="absolute right-0 top-2 w-[78%] md:right-[-6%] md:top-4 md:w-[92%]"
          >
            <div className="relative aspect-square overflow-hidden rounded-full border-[10px] border-creme shadow-drop ring-2 ring-chocolate">
              <Image src="/images/hero/grade.webp" alt="Sete cookies da Brookie lado a lado numa grade de resfriamento" fill priority sizes="(min-width: 768px) 40vw, 80vw" className="object-cover" style={{ objectPosition: "45% 50%" }} />
            </div>
          </motion.div>

          <motion.div
            initial={reduce ? false : { rotate: 14, scale: 0, opacity: 0 }}
            animate={{ rotate: 8, scale: 1, opacity: 1 }}
            transition={{ type: "spring", stiffness: 220, damping: 16, delay: 0.9 }}
            className="absolute right-[2%] top-[58%] z-20 w-[34%] md:right-[-2%] md:top-[60%] md:w-[30%]"
          >
            <div className="relative aspect-square overflow-hidden rounded-full border-[6px] border-creme shadow-soft ring-2 ring-chocolate">
              <Image src="/images/products/kinder.webp" alt="Cookie de Kinder com um pedaço de Kinder Bueno White por cima" fill sizes="(min-width: 768px) 14vw, 30vw" className="object-cover" style={{ objectPosition: "50% 60%" }} />
            </div>
          </motion.div>

          <div className="absolute left-[38%] top-[-2%] z-20 hidden -rotate-6 text-caramelo sm:block md:left-[-8%] md:top-[8%]">
            <p className="font-hand text-2xl leading-none md:text-3xl">todos com +100g</p>
            <HandArrow className="ml-16 mt-1 w-16" />
          </div>

          <motion.div
            style={reduce ? undefined : { x: walk }}
            className="absolute bottom-[-6%] left-[-4%] z-30 w-[40%] md:bottom-[-10%] md:left-[-14%] md:w-[42%]"
          >
            <motion.div
              initial={reduce ? false : { x: -160, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ duration: 1.1, delay: 0.5, ease: [0.22, 1, 0.36, 1] }}
            >
              <Image src="/images/brand/menina-solid.webp" alt="" width={532} height={1052} priority className="h-auto w-full drop-shadow-[0_14px_18px_rgb(42_29_23/0.25)]" />
            </motion.div>
          </motion.div>
        </div>
      </div>

      <CheckerStrip className="relative z-10 h-6" />
    </section>
  );
}
