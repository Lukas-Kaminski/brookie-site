import { createClient, type SupabaseClient } from "@supabase/supabase-js";

export const SUPABASE_URL = process.env.NEXT_PUBLIC_SUPABASE_URL ?? "";
export const SUPABASE_ANON_KEY = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ?? "";
export const supabaseEnabled = Boolean(SUPABASE_URL && SUPABASE_ANON_KEY);

export const BUCKET = "produtos";

let browser: SupabaseClient | null = null;
/** Cliente do navegador (painel). Guarda a sessão de login. */
export function getBrowserSupabase() {
  if (!supabaseEnabled) return null;
  browser ??= createClient(SUPABASE_URL, SUPABASE_ANON_KEY);
  return browser;
}

/** Cliente sem sessão, para o servidor ler o cardápio público. */
export function getPublicSupabase() {
  if (!supabaseEnabled) return null;
  return createClient(SUPABASE_URL, SUPABASE_ANON_KEY, { auth: { persistSession: false, autoRefreshToken: false } });
}

export type ProdutoRow = {
  id: string;
  nome: string;
  descricao: string;
  preco: number | string;
  linha: "fixo" | "especial" | "brownie";
  foto: string | null;
  formato: "cookie" | "brownie";
  nota: string | null;
  ativo: boolean;
  ordem: number;
};
