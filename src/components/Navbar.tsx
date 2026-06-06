"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";

export default function Navbar() {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);

  const navLinks = [
    { href: "/", label: "Kezdőlap" },
    { href: "/szolgaltatasok", label: "Szolgáltatások" },
    { href: "/rolam", label: "Rólunk" },
    { href: "/gyik", label: "GYIK" },
    { href: "/kapcsolat", label: "Kapcsolat" },
  ];

  return (
    <nav className="sticky top-0 z-50 w-full bg-slate-950/80 backdrop-blur-md border-b border-slate-800">
      <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
        <Link href="/" className="text-white font-bold text-xl tracking-tight">
          Veszprémi<span className="text-cyan-400">Péter</span>
        </Link>
        
        {/* Asztali menü */}
        <div className="hidden md:flex items-center gap-8 text-sm font-medium">
          {navLinks.map((link) => (
            <Link 
              key={link.href} 
              href={link.href} 
              className={`transition-colors ${
                pathname === link.href ? "text-cyan-400" : "text-slate-300 hover:text-white"
              }`}
            >
              {link.label}
            </Link>
          ))}
          <Link
            href="/kapcsolat"
            className="px-5 py-2 rounded-full bg-cyan-500 text-slate-950 font-bold hover:bg-cyan-400 transition-colors"
          >
            Ajánlatkérés
          </Link>
        </div>

        {/* Mobil hamburger gomb */}
        <button
          className="md:hidden p-2 text-slate-300 hover:text-white focus:outline-none"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobil menü */}
      {isOpen && (
        <div className="md:hidden border-t border-slate-800 bg-slate-950/95 backdrop-blur-xl absolute w-full left-0 shadow-xl">
          <div className="flex flex-col px-6 py-6 space-y-6 text-base font-medium">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setIsOpen(false)}
                className={`transition-colors ${
                  pathname === link.href ? "text-cyan-400" : "text-slate-300 hover:text-white"
                }`}
              >
                {link.label}
              </Link>
            ))}
            <Link
              href="/kapcsolat"
              onClick={() => setIsOpen(false)}
              className="w-full text-center px-6 py-3 rounded-xl bg-cyan-500 text-slate-950 font-bold hover:bg-cyan-400 transition-colors mt-2"
            >
              Ajánlatkérés
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
}