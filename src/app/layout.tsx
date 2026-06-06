import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css"; // <-- EZ A LEGFONTOSABB SOR, ez húzza be a dizájnt!

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Veszprémi Péter | Webfejlesztő",
  description: "Modern webes élmények, kompromisszumok nélkül.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="hu" className="scroll-smooth">
      <body className={`${inter.className} bg-slate-950 text-white antialiased`}>
        {/* Ide kerül majd a Navbar is */}
        {children}
      </body>
    </html>
  );
}