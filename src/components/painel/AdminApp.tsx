"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import type { Session } from "@supabase/supabase-js";
import { BUCKET, getBrowserSupabase, supabaseEnabled, type ProdutoRow } from "@/lib/supabase";
import { LINHAS, type Linha } from "@/data/products";
import { brl } from "@/lib/format";
import { CookieDoodle, BrownieDoodle } from "@/components/ui/Doodle";
import { CheckerStrip } from "@/components/ui/CheckerStrip";
import { ProductEditor } from "./ProductEditor";

export type Toast = { kind: "ok" | "erro"; text: string } | null;

export function AdminApp() {
  const sb = getBrowserSupabase();
  const [session, setSession] = useState<Session | null>(null);
  const [checking, setChecking] = useState(true);

  useEffect(() => {
    if (!sb) return;
    sb.auth.getSession().then(({ data }) => {
      setSession(data.session);
      setChecking(false);
    });
    const { data } = sb.auth.onAuthStateChange((_e, s) => setSession(s));
    return () => data.subscription.unsubscribe();
  }, [sb]);

  if (!supabaseEnabled || !sb)
    return (
      <Shell>
        <div className="mx-auto max-w-md rounded-3xl bg-creme p-8 text-center text-chocolate">
          <CookieDoodle className="mx-auto w-16" />
          <h1 className="mt-4 font-display text-2xl font-extrabold">Painel ainda não conectado</h1>
          <p className="mt-2 text-tinta/75">
            Falta configurar o Supabase (<code>NEXT_PUBLIC_SUPABASE_URL</code> e <code>NEXT_PUBLIC_SUPABASE_ANON_KEY</code>). Enquanto isso, o site usa o cardápio do código.
          </p>
        </div>
      </Shell>
    );

  if (checking && !session) return <Shell><p className="text-center text-chocolate">Carregando…</p></Shell>;
  if (!session) return <Shell><Login /></Shell>;
  return <Shell email={session.user.email}><Products /></Shell>;
}

function Shell({ children, email }: { children: React.ReactNode; email?: string }) {
  const sb = getBrowserSupabase();
  return (
    <div className="min-h-dvh bg-massa text-tinta">
      <CheckerStrip className="h-3" sq={12} />
      <header className="container-b flex items-center justify-between gap-4 py-5">
        <div className="flex items-baseline gap-3">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/images/brand/wordmark-chocolate.png" alt="Brookie" className="h-6 w-auto" />
          <span className="label text-sm text-caramelo">painel</span>
        </div>
        <div className="flex items-center gap-3">
          <a href="/" target="_blank" rel="noopener noreferrer" className="label link-u text-sm text-chocolate">ver site ↗</a>
          {email && (
            <button type="button" onClick={() => sb?.auth.signOut()} className="label rounded-full border-2 border-chocolate px-4 py-2 text-sm text-chocolate hover:bg-chocolate hover:text-creme">
              sair
            </button>
          )}
        </div>
      </header>
      <main className="container-b pb-24">{children}</main>
    </div>
  );
}

function Login() {
  const sb = getBrowserSupabase()!;
  const [email, setEmail] = useState("");
  const [senha, setSenha] = useState("");
  const [erro, setErro] = useState("");
  const [busy, setBusy] = useState(false);

  async function entrar(e: React.FormEvent) {
    e.preventDefault();
    setBusy(true);
    setErro("");
    const { error } = await sb.auth.signInWithPassword({ email: email.trim(), password: senha });
    if (error) setErro("E-mail ou senha não conferem.");
    setBusy(false);
  }

  return (
    <form onSubmit={entrar} className="mx-auto mt-10 max-w-sm rounded-3xl bg-creme p-8 shadow-soft">
      <h1 className="font-display text-3xl font-extrabold tracking-tight text-chocolate">Oi! Bora mexer no cardápio?</h1>
      <p className="mt-2 text-tinta/70">Entre com o e-mail e a senha do painel.</p>
      <label className="mt-6 block">
        <span className="label text-xs text-chocolate">e-mail</span>
        <input type="email" required autoComplete="email" value={email} onChange={(e) => setEmail(e.target.value)} className="mt-1 h-12 w-full rounded-xl border-2 border-chocolate/25 bg-white/70 px-4 text-base outline-none focus:border-chocolate" />
      </label>
      <label className="mt-4 block">
        <span className="label text-xs text-chocolate">senha</span>
        <input type="password" required autoComplete="current-password" value={senha} onChange={(e) => setSenha(e.target.value)} className="mt-1 h-12 w-full rounded-xl border-2 border-chocolate/25 bg-white/70 px-4 text-base outline-none focus:border-chocolate" />
      </label>
      {erro && <p role="alert" className="mt-3 text-sm font-medium text-morango">{erro}</p>}
      <button disabled={busy} className="label mt-6 h-12 w-full rounded-full bg-chocolate text-lg text-creme transition hover:bg-tinta disabled:opacity-60">
        {busy ? "entrando…" : "entrar"}
      </button>
    </form>
  );
}

function Products() {
  const sb = getBrowserSupabase()!;
  const [rows, setRows] = useState<ProdutoRow[]>([]);
  const [loading, setLoading] = useState(true);
  const [filtro, setFiltro] = useState<Linha | "todos">("todos");
  const [editing, setEditing] = useState<ProdutoRow | "novo" | null>(null);
  const [toast, setToast] = useState<Toast>(null);

  const load = useCallback(async () => {
    const { data, error } = await sb.from("produtos").select("*").order("ordem");
    if (error) setToast({ kind: "erro", text: "Não consegui carregar os produtos: " + error.message });
    else setRows(data as ProdutoRow[]);
    setLoading(false);
  }, [sb]);

  useEffect(() => {
    let vivo = true;
    sb.from("produtos").select("*").order("ordem").then(({ data, error }) => {
      if (!vivo) return;
      if (error) setToast({ kind: "erro", text: "Não consegui carregar os produtos: " + error.message });
      else setRows(data as ProdutoRow[]);
      setLoading(false);
    });
    return () => {
      vivo = false;
    };
  }, [sb]);

  useEffect(() => {
    if (!toast) return;
    const t = setTimeout(() => setToast(null), 3500);
    return () => clearTimeout(t);
  }, [toast]);

  const ok = (text: string) => setToast({ kind: "ok", text });
  const fail = (text: string) => setToast({ kind: "erro", text });

  async function toggle(r: ProdutoRow) {
    const ativo = !r.ativo;
    setRows((rs) => rs.map((x) => (x.id === r.id ? { ...x, ativo } : x)));
    const { error } = await sb.from("produtos").update({ ativo }).eq("id", r.id);
    if (error) {
      setRows((rs) => rs.map((x) => (x.id === r.id ? { ...x, ativo: r.ativo } : x)));
      fail("Não salvou: " + error.message);
    } else ok(ativo ? `${r.nome} voltou pro site` : `${r.nome} saiu do site`);
  }

  async function move(r: ProdutoRow, dir: -1 | 1) {
    const list = rows.filter((x) => x.linha === r.linha);
    const i = list.findIndex((x) => x.id === r.id);
    const other = list[i + dir];
    if (!other) return;
    const a = { id: r.id, ordem: other.ordem };
    const b = { id: other.id, ordem: r.ordem === other.ordem ? r.ordem + dir : r.ordem };
    setRows((rs) => rs.map((x) => (x.id === a.id ? { ...x, ordem: a.ordem } : x.id === b.id ? { ...x, ordem: b.ordem } : x)).sort((m, n) => m.ordem - n.ordem));
    const [e1, e2] = await Promise.all([
      sb.from("produtos").update({ ordem: a.ordem }).eq("id", a.id),
      sb.from("produtos").update({ ordem: b.ordem }).eq("id", b.id),
    ]);
    if (e1.error || e2.error) {
      fail("Não consegui mudar a ordem.");
      load();
    }
  }

  const grupos = useMemo(
    () => LINHAS.filter((l) => filtro === "todos" || l.id === filtro).map((l) => ({ ...l, items: rows.filter((r) => r.linha === l.id) })),
    [rows, filtro],
  );
  const ativos = rows.filter((r) => r.ativo).length;

  return (
    <>
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="font-display text-[clamp(2rem,6vw,3.4rem)] font-extrabold leading-none tracking-tight text-chocolate">Cardápio</h1>
          <p className="mt-2 text-tinta/70">
            {ativos} de {rows.length} produtos no site. Mudanças aparecem no site em até 1 minuto.
          </p>
        </div>
        <button type="button" onClick={() => setEditing("novo")} className="label h-12 rounded-full bg-chocolate px-6 text-creme transition hover:-translate-y-0.5 hover:bg-tinta">
          + novo produto
        </button>
      </div>

      <div className="mt-6 flex gap-2 overflow-x-auto pb-2" role="tablist" aria-label="Filtrar por linha">
        {[{ id: "todos" as const, nome: "Todos" }, ...LINHAS].map((l) => (
          <button
            key={l.id}
            role="tab"
            aria-selected={filtro === l.id}
            onClick={() => setFiltro(l.id)}
            className={`label shrink-0 rounded-full border-2 px-4 py-2 text-sm transition ${filtro === l.id ? "border-chocolate bg-chocolate text-creme" : "border-chocolate/25 text-chocolate hover:border-chocolate"}`}
          >
            {l.nome}
          </button>
        ))}
      </div>

      {loading ? (
        <p className="mt-10 text-chocolate">Carregando produtos…</p>
      ) : (
        grupos.map((g) => (
          <section key={g.id} className="mt-10" aria-labelledby={`g-${g.id}`}>
            <h2 id={`g-${g.id}`} className="label mb-3 text-sm text-caramelo">
              {g.nome} · {g.items.filter((x) => x.ativo).length}/{g.items.length} no site
            </h2>
            {g.items.length === 0 && <p className="text-tinta/60">Nenhum produto aqui ainda.</p>}
            <ul className="space-y-3">
              {g.items.map((r, i) => (
                <li key={r.id} className={`flex flex-wrap items-center gap-4 rounded-2xl border-2 p-3 transition sm:flex-nowrap ${r.ativo ? "border-transparent bg-creme" : "border-dashed border-chocolate/25 bg-transparent opacity-70"}`}>
                  <Thumb r={r} />
                  <div className="min-w-0 flex-1">
                    <p className="label truncate text-lg text-chocolate">{r.nome}</p>
                    <p className="text-sm text-tinta/70">
                      {brl(Number(r.preco))} {!r.foto && <span className="ml-2 rounded-full bg-caramelo/15 px-2 py-0.5 text-xs text-caramelo">sem foto</span>}
                    </p>
                  </div>
                  <div className="flex w-full items-center justify-between gap-2 sm:w-auto sm:justify-end">
                    <div className="flex">
                      <IconBtn label={`Subir ${r.nome}`} onClick={() => move(r, -1)} disabled={i === 0}>↑</IconBtn>
                      <IconBtn label={`Descer ${r.nome}`} onClick={() => move(r, 1)} disabled={i === g.items.length - 1}>↓</IconBtn>
                    </div>
                    <Switch on={r.ativo} onChange={() => toggle(r)} label={`${r.nome} aparece no site`} />
                    <button type="button" onClick={() => setEditing(r)} className="label h-11 rounded-full border-2 border-chocolate px-4 text-sm text-chocolate hover:bg-chocolate hover:text-creme">
                      editar
                    </button>
                  </div>
                </li>
              ))}
            </ul>
          </section>
        ))
      )}

      {editing && (
        <ProductEditor
          initial={editing === "novo" ? null : editing}
          existingIds={rows.map((r) => r.id)}
          nextOrdem={(rows.reduce((m, r) => Math.max(m, r.ordem), 0) || 0) + 10}
          defaultLinha={filtro === "todos" ? "fixo" : filtro}
          onClose={() => setEditing(null)}
          onSaved={(msg) => {
            setEditing(null);
            ok(msg);
            load();
          }}
          onError={fail}
        />
      )}

      <div aria-live="polite" className="pointer-events-none fixed inset-x-0 bottom-5 z-50 flex justify-center px-4">
        {toast && (
          <p className={`pointer-events-auto rounded-full px-5 py-3 text-sm font-medium shadow-drop ${toast.kind === "ok" ? "bg-chocolate text-creme" : "bg-morango text-white"}`}>{toast.text}</p>
        )}
      </div>
    </>
  );
}

export function Thumb({ r, size = "h-16 w-16" }: { r: Pick<ProdutoRow, "foto" | "formato" | "nome">; size?: string }) {
  return (
    <div className={`relative ${size} shrink-0 overflow-hidden rounded-full border-2 border-massa bg-[#ead7c2] text-chocolate ring-2 ring-chocolate/60`}>
      {r.foto ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={r.foto} alt="" className="h-full w-full object-cover" />
      ) : r.formato === "brownie" ? (
        <BrownieDoodle className="m-auto mt-[18%] w-[64%]" />
      ) : (
        <CookieDoodle className="m-auto mt-[16%] w-[68%]" />
      )}
    </div>
  );
}

function IconBtn({ children, label, onClick, disabled }: { children: React.ReactNode; label: string; onClick: () => void; disabled?: boolean }) {
  return (
    <button type="button" aria-label={label} onClick={onClick} disabled={disabled} className="grid h-11 w-11 place-items-center rounded-full text-lg text-chocolate transition hover:bg-chocolate/10 disabled:opacity-25">
      {children}
    </button>
  );
}

export function Switch({ on, onChange, label }: { on: boolean; onChange: () => void; label: string }) {
  return (
    <button type="button" role="switch" aria-checked={on} aria-label={label} onClick={onChange} className="flex items-center gap-2">
      <span className={`relative h-8 w-14 rounded-full transition ${on ? "bg-chocolate" : "bg-chocolate/20"}`}>
        <span className={`absolute top-1 h-6 w-6 rounded-full bg-creme shadow transition-all ${on ? "left-7" : "left-1"}`} />
      </span>
      <span className="label w-14 text-left text-xs text-chocolate">{on ? "no site" : "oculto"}</span>
    </button>
  );
}

export { BUCKET };
