"use client";

import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { useBag } from "./BagProvider";
import { brl } from "@/lib/format";
import { orderMessage, whatsappLink } from "@/lib/whatsapp";
import { CookieDoodle, BrownieDoodle } from "@/components/ui/Doodle";
import { WhatsIcon } from "@/components/ui/Icons";
import { CheckerStrip } from "@/components/ui/CheckerStrip";

export function BagDrawer() {
  const { open, setOpen, lines, total, count, add, dec, remove } = useBag();
  const reduce = useReducedMotion();
  const panel = useRef<HTMLDivElement>(null);
  const [nome, setNome] = useState("");
  const [bairro, setBairro] = useState("");
  const [obs, setObs] = useState("");

  useEffect(() => {
    if (!open) return;
    const prev = document.activeElement as HTMLElement | null;
    panel.current?.focus();
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
      if (e.key === "Tab" && panel.current) {
        const f = panel.current.querySelectorAll<HTMLElement>("a[href],button,input,textarea");
        if (!f.length) return;
        const first = f[0], last = f[f.length - 1];
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
      }
    };
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
      prev?.focus();
    };
  }, [open, setOpen]);

  const msg = orderMessage(lines.map((l) => ({ nome: l.nome, qty: l.qty, preco: l.preco })), { nome: nome.trim(), bairro: bairro.trim(), obs: obs.trim() });

  return (
    <AnimatePresence>
      {open && (
        <div className="fixed inset-0 z-50">
          <motion.button
            type="button"
            aria-label="Fechar sacola"
            className="absolute inset-0 h-full w-full cursor-default bg-tinta/50 backdrop-blur-[2px]"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setOpen(false)}
          />
          <motion.div
            ref={panel}
            role="dialog"
            aria-modal="true"
            aria-labelledby="sacola-titulo"
            tabIndex={-1}
            className="absolute inset-y-0 right-0 flex w-full max-w-md flex-col bg-massa shadow-drop outline-none"
            initial={reduce ? { opacity: 0 } : { x: "100%" }}
            animate={reduce ? { opacity: 1 } : { x: 0 }}
            exit={reduce ? { opacity: 0 } : { x: "100%" }}
            transition={{ type: "tween", duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
          >
            <CheckerStrip className="h-3 shrink-0" sq={12} />
            <div className="flex items-center justify-between px-6 pb-4 pt-6">
              <div>
                <p className="label text-sm text-caramelo">seu pedido</p>
                <h2 id="sacola-titulo" className="font-display text-3xl font-extrabold tracking-tight text-chocolate">
                  Sacola {count > 0 && <span className="text-caramelo">({count})</span>}
                </h2>
              </div>
              <button type="button" onClick={() => setOpen(false)} className="grid h-11 w-11 place-items-center rounded-full border-2 border-chocolate text-2xl text-chocolate transition hover:bg-chocolate hover:text-creme" aria-label="Fechar">
                ×
              </button>
            </div>

            {lines.length === 0 ? (
              <div className="flex flex-1 flex-col items-center justify-center gap-4 px-8 text-center text-chocolate">
                <CookieDoodle className="w-24" />
                <p className="font-display text-2xl font-bold">Tá vazia por aqui.</p>
                <p className="text-muted">Escolhe um cookie (ou três) e ele aparece aqui.</p>
                <a href="#cardapio" onClick={() => setOpen(false)} className="label mt-2 rounded-full bg-chocolate px-6 py-3 text-creme">
                  ver cardápio
                </a>
              </div>
            ) : (
              <>
                <ul className="flex-1 space-y-3 overflow-y-auto px-6 pb-4">
                  {lines.map((l) => (
                    <li key={l.id} className="flex items-center gap-3 rounded-2xl bg-creme/70 p-3">
                      <div className="relative h-14 w-14 shrink-0 overflow-hidden rounded-full border-2 border-creme bg-[#ead7c2] text-chocolate">
                        {l.foto ? <Image src={l.foto} alt="" fill sizes="56px" className="object-cover" /> : l.formato === "brownie" ? <BrownieDoodle className="m-auto mt-2.5 w-9" /> : <CookieDoodle className="m-auto mt-2.5 w-9" />}
                      </div>
                      <div className="min-w-0 flex-1">
                        <p className="label line-clamp-2 text-[0.95rem] leading-tight text-chocolate">{l.nome}</p>
                        <p className="text-sm text-muted">{brl(l.preco)} cada</p>
                      </div>
                      <div className="flex items-center rounded-full bg-chocolate text-creme" role="group" aria-label={`Quantidade de ${l.nome}`}>
                        <button type="button" onClick={() => dec(l.id)} className="h-9 w-9 rounded-full" aria-label={`Tirar um ${l.nome}`}>−</button>
                        <span className="label w-5 text-center tabular-nums">{l.qty}</span>
                        <button type="button" onClick={() => add(l.id)} className="h-9 w-9 rounded-full" aria-label={`Adicionar mais um ${l.nome}`}>+</button>
                      </div>
                      <button type="button" onClick={() => remove(l.id)} className="text-sm text-muted underline-offset-2 hover:underline" aria-label={`Remover ${l.nome}`}>
                        tirar
                      </button>
                    </li>
                  ))}
                </ul>

                <div className="space-y-3 border-t-2 border-dashed border-chocolate/30 px-6 pb-6 pt-4">
                  <p className="font-hand text-xl text-caramelo">opcional, mas ajuda a gente ↓</p>
                  <div className="grid grid-cols-2 gap-2">
                    <label className="text-sm text-chocolate">
                      <span className="label text-xs">seu nome</span>
                      <input value={nome} onChange={(e) => setNome(e.target.value)} autoComplete="given-name" className="mt-1 w-full rounded-xl border-2 border-chocolate/25 bg-white/60 px-3 py-2 outline-none focus:border-chocolate" />
                    </label>
                    <label className="text-sm text-chocolate">
                      <span className="label text-xs">bairro</span>
                      <input value={bairro} onChange={(e) => setBairro(e.target.value)} className="mt-1 w-full rounded-xl border-2 border-chocolate/25 bg-white/60 px-3 py-2 outline-none focus:border-chocolate" />
                    </label>
                  </div>
                  <label className="block text-sm text-chocolate">
                    <span className="label text-xs">observação</span>
                    <input value={obs} onChange={(e) => setObs(e.target.value)} placeholder="ex.: é pra presente 🎁" className="mt-1 w-full rounded-xl border-2 border-chocolate/25 bg-white/60 px-3 py-2 outline-none placeholder:text-muted/70 focus:border-chocolate" />
                  </label>

                  <div className="flex items-end justify-between pt-2">
                    <span className="label text-chocolate">Total</span>
                    <span className="font-display text-3xl font-extrabold text-chocolate tabular-nums">{brl(total)}</span>
                  </div>
                  <a
                    href={whatsappLink(msg)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="label flex h-14 w-full items-center justify-center gap-2 rounded-full bg-chocolate text-lg text-creme transition hover:-translate-y-0.5 hover:bg-tinta hover:shadow-soft"
                  >
                    <WhatsIcon className="h-6 w-6" /> Pedir no WhatsApp
                  </a>
                  <p className="text-center text-xs text-muted">Abre o WhatsApp com seu pedido escrito. Taxa de entrega a combinar.</p>
                </div>
              </>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
