import { cacheLife, cacheTag } from "next/cache";
import { localProducts, type Product } from "@/data/products";
import { getPublicSupabase, type ProdutoRow } from "./supabase";
import { rowToProduct } from "./product-row";
export { rowToProduct };

/**
 * Cardápio do site. Com Supabase configurado lê da tabela `produtos`
 * (atualiza sozinho em ~30s depois de mudar no painel); senão usa o local.
 */
export async function getProducts(): Promise<Product[]> {
  "use cache";
  cacheLife({ stale: 30, revalidate: 30, expire: 3600 });
  cacheTag("produtos");

  const sb = getPublicSupabase();
  if (!sb) return localProducts;
  const { data, error } = await sb.from("produtos").select("*").eq("ativo", true).order("ordem");
  if (error || !data) {
    console.error("[brookie] falha ao ler produtos do Supabase, usando cardápio local:", error?.message);
    return localProducts;
  }
  return (data as ProdutoRow[]).map(rowToProduct);
}
