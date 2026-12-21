import type { Metadata, Viewport } from "next";
import { Bricolage_Grotesque, DM_Sans, Oswald, Caveat } from "next/font/google";
import "./globals.css";

const display = Bricolage_Grotesque({ variable: "--font-bricolage", subsets: ["latin"], weight: ["500", "700", "800"] });
const body = DM_Sans({ variable: "--font-dmsans", subsets: ["latin"], weight: ["400", "500", "700"] });
const label = Oswald({ variable: "--font-oswald", subsets: ["latin"], weight: ["500", "600", "700"] });
const hand = Caveat({ variable: "--font-caveat", subsets: ["latin"], weight: ["600", "700"] });

export const metadata: Metadata = {
  title: "Brookie — cookies de +100g no Rio de Janeiro",
  description:
    "Cookies artesanais de mais de 100g, crocantes por fora e macios por dentro, com muito recheio. Brownies e Brownie Bites. Peça pelo WhatsApp.",
  openGraph: {
    title: "Brookie — cookie de verdade pesa +100g",
    description: "Cookies artesanais no Rio de Janeiro. Peça pelo WhatsApp.",
    images: ["/images/editorial/ninho-nutella-corte.webp"],
    locale: "pt_BR",
  },
};

export const viewport: Viewport = { themeColor: "#5E3F33" };

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="pt-BR" className={`${display.variable} ${body.variable} ${label.variable} ${hand.variable} antialiased`}>
      <body className="bg-massa text-tinta font-body">
        {children}
      </body>
    </html>
  );
}
