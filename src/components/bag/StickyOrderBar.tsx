"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useBag } from "./BagProvider";
import { brl } from "@/lib/format";

/** Barra fixa no celular quando há itens na sacola */
export function StickyOrderBar() {
  const { count, total, open, setOpen } = useBag();
  return (
    <AnimatePresence>
      {count > 0 && !open && (
        <motion.div
          initial={{ y: 100 }}
          animate={{ y: 0 }}
          exit={{ y: 100 }}
          transition={{ type: "tween", duration: 0.3 }}
          className="fixed inset-x-3 bottom-3 z-40 md:hidden"
        >
          <button
            type="button"
            onClick={() => setOpen(true)}
            className="flex h-16 w-full items-center justify-between rounded-full bg-chocolate pl-6 pr-2 text-creme shadow-drop"
          >
            <span className="label text-left leading-tight">
              Sacola ({count})<br />
              <span className="font-body text-sm normal-case tracking-normal text-creme/80">{brl(total)}</span>
            </span>
            <span className="label rounded-full bg-creme px-5 py-3 text-chocolate">Ver pedido →</span>
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
