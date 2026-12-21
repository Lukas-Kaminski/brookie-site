"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useBag } from "@/components/bag/BagProvider";

type Props = { id: string; nome: string; tone?: "light" | "dark"; size?: "md" | "sm" };

export function AddButton({ id, nome, tone = "light", size = "md" }: Props) {
  const { items, add, dec } = useBag();
  const qty = items[id] ?? 0;
  const base = tone === "light" ? "bg-chocolate text-creme" : "bg-creme text-chocolate";
  const h = size === "sm" ? "h-10 text-sm" : "h-12";

  if (qty === 0)
    return (
      <button
        type="button"
        onClick={() => add(id)}
        aria-label={`Adicionar ${nome} à sacola`}
        className={`label ${h} ${base} inline-flex items-center gap-2 rounded-full px-5 text-[0.95rem] transition-all duration-200 hover:-translate-y-0.5 hover:shadow-soft active:translate-y-0`}
      >
        <span aria-hidden className="text-lg leading-none">+</span> adicionar
      </button>
    );

  return (
    <div className={`${h} ${base} inline-flex items-center rounded-full`} role="group" aria-label={`Quantidade de ${nome}`}>
      <button type="button" onClick={() => dec(id)} className="grid h-full w-11 place-items-center rounded-full text-xl transition hover:bg-black/10" aria-label={`Tirar um ${nome}`}>
        −
      </button>
      <span className="label relative w-7 overflow-hidden text-center tabular-nums" aria-live="polite">
        <AnimatePresence mode="popLayout" initial={false}>
          <motion.span key={qty} initial={{ y: 14, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: -14, opacity: 0 }} transition={{ duration: 0.18 }} className="block">
            {qty}
          </motion.span>
        </AnimatePresence>
      </span>
      <button type="button" onClick={() => add(id)} className="grid h-full w-11 place-items-center rounded-full text-xl transition hover:bg-black/10" aria-label={`Adicionar mais um ${nome}`}>
        +
      </button>
    </div>
  );
}
