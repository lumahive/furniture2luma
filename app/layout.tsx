import type { Metadata } from "next";
import { Cormorant_Garamond, Montserrat } from "next/font/google";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  style: ["normal", "italic"],
});

const montserrat = Montserrat({
  variable: "--font-montserrat",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "Luma Furniture — Furniture Elegan untuk Ruang yang Lebih Berkelas",
  description:
    "Luma Furniture menghadirkan pilihan furniture premium untuk rumah, kantor, cafe, showroom, dan ruang usaha dengan desain elegan, nyaman, dan berkarakter.",
  keywords:
    "furniture premium, furniture mewah, furniture elegan, sofa premium, lemari custom, meja makan mewah, kitchen set, furniture kantor, furniture cafe",
  openGraph: {
    title: "Luma Furniture — Furniture Elegan untuk Ruang yang Lebih Berkelas",
    description:
      "Luma Furniture menghadirkan pilihan furniture premium untuk rumah, kantor, cafe, showroom, dan ruang usaha.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="id"
      className={`${cormorant.variable} ${montserrat.variable} scroll-smooth`}
    >
      <body className="min-h-full antialiased">{children}</body>
    </html>
  );
}
