import { Header } from "@/components/layout/Header";
import { Hero } from "@/components/sections/Hero";
import { Marquee } from "@/components/sections/Marquee";
import { CutManifesto } from "@/components/sections/CutManifesto";
import { MenuFixo } from "@/components/sections/MenuFixo";
import { Limited } from "@/components/sections/Limited";
import { Brownies } from "@/components/sections/Brownies";
import { HowToOrder } from "@/components/sections/HowToOrder";
import { Story } from "@/components/sections/Story";
import { Faq } from "@/components/sections/Faq";
import { FinalCta } from "@/components/sections/FinalCta";
import { BagDrawer } from "@/components/bag/BagDrawer";
import { StickyOrderBar } from "@/components/bag/StickyOrderBar";
import { BagProvider } from "@/components/bag/BagProvider";
import { ProductsProvider } from "@/components/bag/ProductsProvider";
import { getProducts } from "@/lib/products";

export default async function Home() {
  const products = await getProducts();
  return (
    <ProductsProvider products={products}>
      <BagProvider>
      <a href="#cardapio" className="label sr-only z-[60] rounded-full bg-chocolate px-5 py-3 text-creme focus:not-sr-only focus:fixed focus:left-4 focus:top-4">
        Pular para o cardápio
      </a>
      <Header />
      <main>
        <Hero />
        <Marquee />
        <CutManifesto />
        <MenuFixo products={products} />
        <Limited products={products} />
        <Brownies products={products} />
        <HowToOrder />
        <Story />
        <Faq />
      </main>
      <FinalCta />
      <BagDrawer />
      <StickyOrderBar />
      </BagProvider>
    </ProductsProvider>
  );
}
