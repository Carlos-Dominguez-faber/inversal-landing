import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Carlos Domínguez | Founder & Operator Técnico",
  description: "Combino IA, automatización y desarrollo para crear soluciones que generan impacto real. Desde Cancún para el mundo.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es">
      <body className="antialiased">{children}</body>
    </html>
  );
}
