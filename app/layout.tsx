import "./globals.css";
import WhatsAppButton from "../components/whatsapp-button";
import Navbar from "@/components/navbar";

export const metadata = {
  title: "La Jungla Encantada — Alquiler de Juegos e Inflables en Córdoba",
  description: "Alquiler de juegos e inflables premium en Córdoba. Inflables, toro mecánico, juegos acuáticos y más para tu evento. +20 años de experiencia.",
};

export const viewport = {
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="es">
      <head>
        <link rel="preconnect" href="https://la-jungla-encantada.vercel.app" />
        <link rel="dns-prefetch" href="https://la-jungla-encantada.vercel.app" />
      </head>
      <body className="bg-gray-50 text-gray-900">
        <Navbar />
        <WhatsAppButton />
        <main>{children}</main>
      </body>
    </html>
  );
}
