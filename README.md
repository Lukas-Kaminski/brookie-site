# brookie-site

Site da **Brookie** (@brookie_rj), cookies feitos à mão no Rio de Janeiro. Pedidos pelo WhatsApp.

Next.js, React, TypeScript, Tailwind e Framer Motion. Produtos vêm do Supabase, gerenciados pelo painel em `/painel`.

## Rodar local

```bash
npm install
npm run dev
```

## Supabase

1. Rode `supabase/schema.sql` no SQL Editor do projeto.
2. Crie o usuário do painel em Authentication → Users (Auto Confirm) e desligue novos cadastros.
3. Defina as variáveis (local em `.env.local`, e na Vercel em Settings → Environment Variables):

```
NEXT_PUBLIC_SUPABASE_URL=https://xxxx.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=...
```

Sem essas variáveis o site usa o cardápio de `src/data/products.ts` e o painel mostra "não conectado".

## Deploy

Importe o repositório na Vercel (preset Next.js). Cada push na `main` publica de novo.
