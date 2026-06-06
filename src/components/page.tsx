import Navbar from "@/components/Navbar";

export default function ImpresszumPage() {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-300">
      <Navbar />
      <main className="max-w-3xl mx-auto px-6 py-24">
        <h1 className="text-3xl md:text-4xl font-bold text-white mb-8">
          Impresszum
        </h1>
        
        <div className="space-y-8 text-lg leading-relaxed bg-slate-900/50 p-8 rounded-2xl border border-slate-800">
          
          <section className="space-y-2">
            <h2 className="text-xl font-semibold text-white">Szolgáltató adatai</h2>
            <p><strong className="text-slate-400">Név:</strong> Veszprémi Péter (EV / Cégnév ide)</p>
            <p><strong className="text-slate-400">Székhely:</strong> [Irányítószám, Város, Utca, Házszám]</p>
            <p><strong className="text-slate-400">Adószám:</strong> [12345678-1-12]</p>
            <p><strong className="text-slate-400">Nyilvántartási szám:</strong> [12345678]</p>
            <p><strong className="text-slate-400">Email:</strong> hello@veszpremipeter.hu</p>
            <p><strong className="text-slate-400">Telefonszám:</strong> [+36 30 123 4567]</p>
          </section>

          <hr className="border-slate-800" />

          <section className="space-y-2">
            <h2 className="text-xl font-semibold text-white">Tárhelyszolgáltató adatai</h2>
            <p><strong className="text-slate-400">Név:</strong> Vercel Inc. (Vagy a magyar tárhelyszolgáltatód)</p>
            <p><strong className="text-slate-400">Cím:</strong> 340 S Lemon Ave #4133 Walnut, CA 91789</p>
            <p><strong className="text-slate-400">Weboldal:</strong> https://vercel.com</p>
          </section>

        </div>
        <p className="text-sm text-slate-500 italic mt-8">(Kérjük, töltse ki a valós cégadatokkal!)</p>
      </main>
    </div>
  );
}