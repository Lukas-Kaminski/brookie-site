"use client";

import { createContext, useCallback, useContext, useMemo, useState, useSyncExternalStore } from "react";
import { useProducts } from "./ProductsProvider";

type Items = Record<string, number>;
type Line = { id: string; nome: string; preco: number; qty: number; foto?: string; formato?: "cookie" | "brownie" };

type BagCtx = {
  items: Items;
  lines: Line[];
  count: number;
  total: number;
  open: boolean;
  setOpen: (v: boolean) => void;
  add: (id: string) => void;
  dec: (id: string) => void;
  remove: (id: string) => void;
  clear: () => void;
  lastAdded: string | null;
};

const Ctx = createContext<BagCtx | null>(null);
const KEY = "brookie-sacola";

// sacola guardada no navegador, lida via useSyncExternalStore (sem mismatch de hidratação)
const EMPTY: Items = {};
let store: Items = EMPTY;
let hydrated = false;
const listeners = new Set<() => void>();
function load() {
  if (hydrated) return;
  hydrated = true;
  try {
    const parsed = JSON.parse(localStorage.getItem(KEY) ?? "{}") as Items;
    store = Object.fromEntries(Object.entries(parsed).filter(([, q]) => q > 0));
  } catch {}
}
function setStore(fn: (s: Items) => Items) {
  store = fn(store);
  try { localStorage.setItem(KEY, JSON.stringify(store)); } catch {}
  listeners.forEach((l) => l());
}
function subscribe(l: () => void) {
  load();
  listeners.add(l);
  queueMicrotask(l);
  return () => listeners.delete(l);
}

export function BagProvider({ children }: { children: React.ReactNode }) {
  const raw = useSyncExternalStore(subscribe, () => store, () => EMPTY);
  const products = useProducts();
  const [open, setOpen] = useState(false);
  const [lastAdded, setLastAdded] = useState<string | null>(null);

  const add = useCallback((id: string) => {
    setStore((s) => ({ ...s, [id]: (s[id] ?? 0) + 1 }));
    setLastAdded(id);
  }, []);
  const dec = useCallback((id: string) => {
    setStore((s) => {
      const q = (s[id] ?? 0) - 1;
      const n = { ...s };
      if (q <= 0) delete n[id];
      else n[id] = q;
      return n;
    });
  }, []);
  const remove = useCallback((id: string) => setStore((s) => Object.fromEntries(Object.entries(s).filter(([k]) => k !== id))), []);
  const clear = useCallback(() => setStore(() => ({})), []);

  const value = useMemo<BagCtx>(() => {
    // produto desativado ou removido no painel sai da sacola automaticamente
    const byId = new Map(products.filter((p) => p.ativo).map((p) => [p.id, p]));
    const items: Items = Object.fromEntries(Object.entries(raw).filter(([id]) => byId.has(id)));
    const lines: Line[] = Object.entries(items).flatMap(([id, qty]) => {
      const p = byId.get(id);
      return p ? [{ id, nome: p.nome, preco: p.preco, qty, foto: p.foto, formato: p.formato }] : [];
    });
    return {
      items,
      lines,
      count: lines.reduce((s, l) => s + l.qty, 0),
      total: lines.reduce((s, l) => s + l.qty * l.preco, 0),
      open,
      setOpen,
      add,
      dec,
      remove,
      clear,
      lastAdded,
    };
  }, [raw, products, open, add, dec, remove, clear, lastAdded]);

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useBag() {
  const c = useContext(Ctx);
  if (!c) throw new Error("useBag fora do BagProvider");
  return c;
}
