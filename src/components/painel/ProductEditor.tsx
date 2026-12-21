"use client";

import { useEffect, useRef, useState } from "react";
import { BUCKET, getBrowserSupabase, type ProdutoRow } from "@/lib/supabase";
import { LINHAS, type Linha } from "@/data/products";
import { compressImage, slugify } from "./image";
import { Switch, Thumb } from "./AdminApp";

type Props = {
  initial: ProdutoRow | null;
  existingIds: string[];
  nextOrdem: number;
  defaultLinha: Linha;
  onClose: () => void;
  onSaved: (msg: string) => void;
  onError: (msg: string) => void;
};

const field = "mt-1 w-full rounded-xl border-2 border-chocolate/25 bg-white/70 px-4 text-base outline-none focus:border-chocolate";

export function ProductEditor({ initial, existingIds, nextOrdem, defaultLinha, onClose, onSaved, onError }: Props) {
  const sb = getBrowserSupabase()!;
  const novo = !initial;
  const [nome, setNome] = useState(initial?.nome ?? "");
  const [descricao, setDescricao] = useState(initial?.descricao ?? "");
  const [preco, setPreco] = useState(initial ? Number(initial.preco).toFixed(2).replace(".", ",") : "");
  const [linha, setLinha] = useState<Linha>(initial?.linha ?? defaultLinha);
  const [formato, setFormato] = useState<"cookie" | "brownie">(initial?.formato ?? (defaultLinha === "brownie" ? "brownie" : "cookie"));
  const [nota, setNota] = useState(initial?.nota ?? "");
  const [ativo, setAtivo] = useState(initial?.ativo ?? true);
  const [foto, setFoto] = useState<string | null>(initial?.foto ?? null);
  const [uploading, setUploading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [confirmDelete, setConfirmDelete] = useState(false);
  const [erro, setErro] = useState("");
  const fileRef = useRef<HTMLInputElement>(null);
  const panel = useRef<HTMLDivElement>(null);

  useEffect(() => {
    panel.current?.focus();
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [onClose]);

  async function onFile(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    e.target.value = "";
    if (!file) return;
    setUploading(true);
    setErro("");
    try {
      const { blob, ext } = await compressImage(file);
      const path = `${slugify(nome || "produto")}-${Date.now()}.${ext}`;
      const { error } = await sb.storage.from(BUCKET).upload(path, blob, { contentType: blob.type || `image/${ext}`, cacheControl: "31536000", upsert: false });
      if (error) throw error;
      setFoto(sb.storage.from(BUCKET).getPublicUrl(path).data.publicUrl);
    } catch (err) {
      setErro("A foto não subiu: " + (err instanceof Error ? err.message : "tente de novo"));
    }
    setUploading(false);
  }

  async function salvar(e: React.FormEvent) {
    e.preventDefault();
    const valor = Number(preco.replace(/\s|R\$/g, "").replace(/\./g, "").replace(",", "."));
    if (!nome.trim()) return setErro("Dá um nome pro produto.");
    if (!Number.isFinite(valor) || valor < 0) return setErro("Preço inválido. Ex.: 19,90");
    setSaving(true);
    setErro("");
    const data = {
      nome: nome.trim(),
      descricao: descricao.trim(),
      preco: Math.round(valor * 100) / 100,
      linha,
      formato,
      nota: nota.trim() || null,
      ativo,
      foto,
    };
    let res;
    if (novo) {
      let id = slugify(nome);
      let n = 2;
      while (existingIds.includes(id)) id = `${slugify(nome)}-${n++}`;
      res = await sb.from("produtos").insert({ id, ordem: nextOrdem, ...data });
    } else {
      res = await sb.from("produtos").update(data).eq("id", initial.id);
    }
    setSaving(false);
    if (res.error) return setErro("Não salvou: " + res.error.message);
    onSaved(novo ? `${data.nome} criado` : `${data.nome} salvo`);
  }

  async function excluir() {
    if (!initial) return;
    setSaving(true);
    const { error } = await sb.from("produtos").delete().eq("id", initial.id);
    setSaving(false);
    if (error) return onError("Não consegui excluir: " + error.message);
    onSaved(`${initial.nome} excluído`);
  }

  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      <button type="button" aria-label="Fechar" onClick={onClose} className="absolute inset-0 cursor-default bg-tinta/50" />
      <div ref={panel} tabIndex={-1} role="dialog" aria-modal="true" aria-labelledby="ed-titulo" className="relative flex h-full w-full max-w-lg flex-col overflow-y-auto bg-massa shadow-drop outline-none">
        <form onSubmit={salvar} className="flex flex-1 flex-col">
          <div className="flex items-center justify-between px-6 pb-2 pt-6">
            <h2 id="ed-titulo" className="font-display text-2xl font-extrabold text-chocolate">{novo ? "Novo produto" : "Editar produto"}</h2>
            <button type="button" onClick={onClose} aria-label="Fechar" className="grid h-11 w-11 place-items-center rounded-full border-2 border-chocolate text-2xl text-chocolate">×</button>
          </div>

          <div className="flex-1 space-y-5 px-6 py-4">
            {/* foto */}
            <div className="flex items-center gap-5 rounded-2xl bg-creme p-4">
              <Thumb r={{ foto, formato, nome }} size="h-24 w-24" />
              <div className="space-y-2">
                <p className="label text-xs text-chocolate">foto</p>
                <input ref={fileRef} type="file" accept="image/*" className="sr-only" onChange={onFile} id="foto-input" />
                <div className="flex flex-wrap gap-2">
                  <label htmlFor="foto-input" className="label inline-flex h-10 cursor-pointer items-center rounded-full bg-chocolate px-4 text-sm text-creme">
                    {uploading ? "enviando…" : foto ? "trocar foto" : "enviar foto"}
                  </label>
                  {foto && (
                    <button type="button" onClick={() => setFoto(null)} className="label h-10 rounded-full border-2 border-chocolate/30 px-4 text-sm text-chocolate">
                      tirar foto
                    </button>
                  )}
                </div>
                <p className="text-xs text-tinta/60">Sem foto, aparece o desenho da marca.</p>
              </div>
            </div>

            <label className="block">
              <span className="label text-xs text-chocolate">nome</span>
              <input value={nome} onChange={(e) => setNome(e.target.value)} required className={`${field} h-12`} placeholder="Cookie de Pistache" />
            </label>

            <label className="block">
              <span className="label text-xs text-chocolate">descrição</span>
              <textarea value={descricao} onChange={(e) => setDescricao(e.target.value)} rows={3} className={`${field} py-3`} placeholder="Massa tradicional com…" />
            </label>

            <div className="grid grid-cols-2 gap-3">
              <label className="block">
                <span className="label text-xs text-chocolate">preço (R$)</span>
                <input value={preco} onChange={(e) => setPreco(e.target.value)} inputMode="decimal" required className={`${field} h-12`} placeholder="19,90" />
              </label>
              <label className="block">
                <span className="label text-xs text-chocolate">onde aparece</span>
                <select value={linha} onChange={(e) => setLinha(e.target.value as Linha)} className={`${field} h-12`}>
                  {LINHAS.map((l) => (
                    <option key={l.id} value={l.id}>{l.nome}</option>
                  ))}
                </select>
              </label>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <label className="block">
                <span className="label text-xs text-chocolate">frase à mão (opcional)</span>
                <input value={nota} onChange={(e) => setNota(e.target.value)} className={`${field} h-12`} placeholder="o favorito" />
              </label>
              <label className="block">
                <span className="label text-xs text-chocolate">desenho (sem foto)</span>
                <select value={formato} onChange={(e) => setFormato(e.target.value as "cookie" | "brownie")} className={`${field} h-12`}>
                  <option value="cookie">cookie</option>
                  <option value="brownie">brownie</option>
                </select>
              </label>
            </div>

            <div className="flex items-center justify-between rounded-2xl bg-creme px-4 py-3">
              <span className="text-chocolate">Aparece no site</span>
              <Switch on={ativo} onChange={() => setAtivo((a) => !a)} label="Aparece no site" />
            </div>

            {erro && <p role="alert" className="text-sm font-medium text-morango">{erro}</p>}
          </div>

          <div className="sticky bottom-0 flex flex-wrap items-center gap-3 border-t-2 border-dashed border-chocolate/20 bg-massa px-6 py-4">
            <button disabled={saving || uploading} className="label h-12 flex-1 rounded-full bg-chocolate text-lg text-creme hover:bg-tinta disabled:opacity-60">
              {saving ? "salvando…" : "salvar"}
            </button>
            {!novo &&
              (confirmDelete ? (
                <button type="button" onClick={excluir} className="label h-12 rounded-full bg-morango px-5 text-white">
                  confirmar exclusão
                </button>
              ) : (
                <button type="button" onClick={() => setConfirmDelete(true)} className="label h-12 rounded-full px-4 text-morango hover:bg-morango/10">
                  excluir
                </button>
              ))}
          </div>
        </form>
      </div>
    </div>
  );
}
