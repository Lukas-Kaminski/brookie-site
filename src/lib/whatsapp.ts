import { site } from "@/data/site";
import { brl } from "./format";

export type OrderLine = { nome: string; qty: number; preco: number };

export function whatsappLink(text?: string) {
  const base = `https://wa.me/${site.whatsapp}`;
  return text ? `${base}?text=${encodeURIComponent(text)}` : base;
}

export function orderMessage(lines: OrderLine[], extra: { nome?: string; bairro?: string; obs?: string } = {}) {
  const total = lines.reduce((s, l) => s + l.qty * l.preco, 0);
  const out = ["Oi, Brookie! Quero fazer um pedido 🍪", ""];
  for (const l of lines) out.push(`• ${l.qty}x ${l.nome} (${brl(l.qty * l.preco)})`);
  out.push("", `*Total: ${brl(total)}*`);
  if (extra.nome || extra.bairro || extra.obs) out.push("");
  if (extra.nome) out.push(`Nome: ${extra.nome}`);
  if (extra.bairro) out.push(`Bairro: ${extra.bairro}`);
  if (extra.obs) out.push(`Obs: ${extra.obs}`);
  return out.join("\n");
}
