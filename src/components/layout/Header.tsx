"use client";

import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useState } from "react";
import { useBag } from "@/components/bag/BagProvider";
import { BagIcon } from "@/components/ui/Icons";

const nav = [
  { href: "#cardapio", label: "Cardápio" },
  { href: "#limitada", label: "Edição limitada" },
  { href: "#brownies", label: "Brownies" },
  { href: "#como-pedir", label: "Como pedir" },
];

export function Header() {
  const { count, setOpen } = useBag();
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 24);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);

  return (
    <header className={`fixed inset-x-0 top-0 z-40 transition-[background-color,box-shadow,padding] duration-300 ${scrolled ? "bg-massa/90 py-2.5 shadow-[0_1px_0_rgb(94_63_51/0.15)] backdrop-blur-md" : "py-5"}`}>
      <div className="container-b flex items-center justify-between gap-6">
        <a href="#topo" aria-label="Brookie — início" className="shrink-0">
          <Image src="/images/brand/wordmark-chocolate.png" alt="Brookie" width={614} height={109} priority className="h-6 w-auto md:h-7" />
        </a>

        <nav aria-label="Principal" className="hidden lg:block">
          <ul className="label flex items-center gap-8 text-[0.95rem] text-chocolate">
            {nav.map((n) => (
              <li key={n.href}>
                <a href={n.href} className="link-u pb-0.5">
                  {n.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <button
          type="button"
          onClick={() => setOpen(true)}
          className="label group relative inline-flex h-11 items-center gap-2 rounded-full bg-chocolate pl-4 pr-5 text-[0.95rem] text-creme transition hover:-translate-y-0.5 hover:shadow-soft"
          aria-label={`Abrir sacola, ${count} ${count === 1 ? "item" : "itens"}`}
        >
          <BagIcon />
          Sacola
          <AnimatePresence>
            {count > 0 && (
              <motion.span
                key={count}
                initial={{ scale: 0.4 }}
                animate={{ scale: 1 }}
                transition={{ type: "spring", stiffness: 500, damping: 18 }}
                className="absolute -right-1.5 -top-1.5 grid h-6 min-w-6 place-items-center rounded-full bg-morango px-1 text-xs text-white tabular-nums"
              >
                {count}
              </motion.span>
            )}
          </AnimatePresence>
        </button>
      </div>
    </header>
  );
}
