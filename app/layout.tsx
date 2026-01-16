import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css"; // 👈 ¡ESTA ES LA LÍNEA QUE TE FALTA!
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Sumaq Projects",
  description: "Constructora e Inmobiliaria en Cañete",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es">
      <body className={inter.className}>
        <Navbar />
        <main className="min-h-screen bg-white">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}