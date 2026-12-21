// Usado só no build de prévia estática (sem Supabase / sem cache components).
import { localProducts, type Product } from "@/data/products";
export { rowToProduct } from "./product-row";
export async function getProducts(): Promise<Product[]> {
  return localProducts;
}
