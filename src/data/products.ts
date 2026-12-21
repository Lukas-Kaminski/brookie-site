export type Linha = "fixo" | "especial" | "brownie";

export type Product = {
  id: string;
  nome: string;
  descricao: string;
  preco: number;
  linha: Linha;
  /** sem foto = aparece o desenho em traço da marca */
  foto?: string;
  formato?: "cookie" | "brownie";
  nota?: string; // anotação manuscrita
  ativo: boolean; // false = some do site (esgotado / saiu do cardápio)
  ordem?: number;
};

export const products: Product[] = [
  // ——— Cardápio fixo
  {
    id: "nutella",
    nome: "Cookie de Nutella",
    descricao: "Massa tradicional com gotas de chocolate e recheio de Nutella.",
    preco: 19.9,
    linha: "fixo",
    foto: "/images/products/nutella.webp",
    nota: "o clássico que escorre",
    ativo: true,
  },
  {
    id: "ovomaltine",
    nome: "Cookie de Ovomaltine",
    descricao: "Massa de chocolate com gotas de chocolate meio amargo, recheio de creme de Ovomaltine e Rocks por cima.",
    preco: 19.9,
    linha: "fixo",
    foto: "/images/products/ovomaltine.webp",
    nota: "crocância extra",
    ativo: true,
  },
  {
    id: "ninho",
    nome: "Cookie de Ninho",
    descricao: "Massa branca com gotas de chocolate branco e recheio de brigadeiro de leite Ninho.",
    preco: 19.9,
    linha: "fixo",
    formato: "cookie",
    ativo: true,
  },
  {
    id: "brown-butter",
    nome: "Cookie Brown Butter",
    descricao: "Massa tradicional com gotas de chocolate meio amargo e manteiga tostada.",
    preco: 12.9,
    linha: "fixo",
    formato: "cookie",
    nota: "simples. perfeito.",
    ativo: true,
  },
  {
    id: "choco-white",
    nome: "Cookie Choco White",
    descricao: "Massa de chocolate com gotas de chocolate branco.",
    preco: 13.9,
    linha: "fixo",
    formato: "cookie",
    ativo: true,
  },

  // ——— Edição limitada
  {
    id: "morango",
    nome: "Chocolate com Morango",
    descricao: "Massa de chocolate com gotas meio amargo, recheio de brigadeiro de morango e pedaços de Stikadinho por cima.",
    preco: 19.9,
    linha: "especial",
    foto: "/images/products/morango.webp",
    ativo: true,
  },
  {
    id: "kinder",
    nome: "Cookie de Kinder",
    descricao: "Massa tradicional com gotas de chocolate meio amargo e branco, recheio de creme de Kinder e um pedaço de Kinder Bueno White por cima.",
    preco: 22.9,
    linha: "especial",
    foto: "/images/products/kinder.webp",
    ativo: true,
  },
  {
    id: "maracuja",
    nome: "Cookie de Maracujá",
    descricao: "Massa tradicional com gotas de chocolate branco, geleia de maracujá em cima e recheio de brigadeiro de maracujá.",
    preco: 17.9,
    linha: "especial",
    foto: "/images/products/maracuja.webp",
    ativo: true,
  },
  {
    id: "ninho-nutella",
    nome: "Ninho com Nutella",
    descricao: "Massa tradicional com mix de gotas de chocolate, recheio de brigadeiro de Ninho e Nutella.",
    preco: 22.9,
    linha: "especial",
    foto: "/images/products/ninho-nutella.webp",
    ativo: true,
  },

  // ——— Brownies
  {
    id: "brownie-nutella",
    nome: "Brownie recheado de Nutella",
    descricao: "Casquinha crocante, recheio de Nutella. 6×6 cm.",
    preco: 12,
    linha: "brownie",
    foto: "/images/products/brownie-nutella.webp",
    ativo: true,
  },
  {
    id: "brownie-doce-de-leite",
    nome: "Brownie recheado de Doce de Leite",
    descricao: "Casquinha crocante, recheio cremoso de doce de leite. 6×6 cm.",
    preco: 12,
    linha: "brownie",
    foto: "/images/products/brownie-doce-de-leite.webp",
    ativo: true,
  },
  {
    id: "brownie-tradicional",
    nome: "Brownie Tradicional",
    descricao: "Casquinha crocante, sem recheio. 6×6 cm.",
    preco: 10,
    linha: "brownie",
    formato: "brownie",
    ativo: true,
  },
  {
    id: "brookie",
    nome: "Brookie",
    descricao: "Massa de brownie e de cookie juntas. O melhor dos dois mundos. 6×6 cm.",
    preco: 12,
    linha: "brownie",
    formato: "brownie",
    nota: "o que dá nome à casa",
    ativo: true,
  },
  {
    id: "brownie-bites",
    nome: "Brownie Bites",
    descricao: "Mini brownies cobertos com chocolate, do tamanho da sua mordida. Saquinho de 100g.",
    preco: 19.9,
    linha: "brownie",
    foto: "/images/products/bites.webp",
    ativo: true,
  },
];

/** Cardápio local: usado quando o Supabase não está configurado (ou fora do ar). */
export const localProducts: Product[] = products.map((p, i) => ({ ...p, ordem: (i + 1) * 10 }));

export const byLinha = (list: Product[], l: Linha) => list.filter((p) => p.ativo && p.linha === l);

export const LINHAS: { id: Linha; nome: string }[] = [
  { id: "fixo", nome: "Cardápio fixo" },
  { id: "especial", nome: "Edição limitada" },
  { id: "brownie", nome: "Brownies & Bites" },
];
