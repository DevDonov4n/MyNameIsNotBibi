import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Meu nome não é Bibi",
  description:
    "Relatos de que mulheres afegãs estariam sendo privadas de seus nomes sob o Talibã: contexto, linha do tempo, notícias e como ajudar.",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR">
      <body>{children}</body>
    </html>
  );
}
