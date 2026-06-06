import Link from "next/link";

export default function Footer() {
  return (
    <footer className="w-full bg-slate-950 border-t border-slate-800/50 py-8 px-4 relative z-20 mt-auto">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
        <p className="text-slate-400 text-sm text-center md:text-left">
          &copy; 2026 Veszprémi Péter - Minden jog fenntartva.
        </p>
        <div className="flex flex-wrap justify-center gap-6 text-sm font-medium text-slate-400">
          <Link href="/aszf" className="hover:text-white transition-colors">
            ÁSZF
          </Link>
          <Link href="/adatvedelem" className="hover:text-white transition-colors">
            Adatvédelem
          </Link>
          <Link href="/impresszum" className="hover:text-white transition-colors">
            Impresszum
          </Link>
        </div>
      </div>
    </footer>
  );
}