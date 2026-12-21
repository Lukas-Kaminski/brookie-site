import type { Product } from "@/data/products";
import type { ProdutoRow } from "./supabase";

export function rowToProduct(r: ProdutoRow): Product {
  return {
    id: r.id,
    nome: r.nome,
    descricao: r.descricao ?? "",
    preco: Number(r.preco),
    linha: r.linha,
    foto: r.foto || undefined,
    formato: r.formato ?? "cookie",
    nota: r.nota || undefined,
    ativo: r.ativo,
    ordem: r.ordem,
  };
}
