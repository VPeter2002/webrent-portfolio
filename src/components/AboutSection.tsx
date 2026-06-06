"use client";

import { motion } from "framer-motion";
import { Check, User } from "lucide-react";

export default function AboutSection() {
  return (
    <section id="rolunk" className="w-full max-w-7xl mx-auto py-24 px-4 relative z-10">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        
        {/* Bal oszlop: Kép/Aviatár helykitöltő */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="relative flex justify-center lg:justify-start"
        >
          {/* Finom cyan ragyogás a háttérben */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 md:w-80 md:h-80 bg-cyan-600/20 rounded-full blur-[80px] pointer-events-none" />
          
          {/* Helykitöltő doboz (Ide jöhet majd a fotód) */}
          <div className="relative w-full max-w-md aspect-square bg-slate-900/40 backdrop-blur-sm border border-slate-800 rounded-3xl overflow-hidden flex items-center justify-center shadow-2xl">
            <div className="w-32 h-32 rounded-full bg-slate-800/50 flex items-center justify-center border border-slate-700/50">
              <User className="w-16 h-16 text-slate-500" />
            </div>
          </div>
        </motion.div>

        {/* Jobb oszlop: Szöveges tartalom */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: "easeOut", delay: 0.2 }}
          className="flex flex-col gap-6"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-2">
            Ki áll a szolgáltatás mögött?
          </h2>
          
          <div className="space-y-4 text-lg text-slate-400 leading-relaxed">
            <p>
              Veszprémi Péter vagyok. Azért hoztam létre ezt a szolgáltatást, mert láttam, mennyi vállalkozó küzd a bonyolult, elavult weboldalakkal és a megbízhatatlan technikai háttérrel.
            </p>
            <p>
              A célom, hogy a modern webes technológiákat láthatatlanná és stresszmentessé tegyem az Ön számára. Én a háttérben felépítem és üzemeltetem a rendszert, hogy Ön a legfontosabbra koncentrálhasson: a saját üzletére és ügyfeleire.
            </p>
          </div>

          <ul className="mt-4 space-y-4">
            {["Transzparens kommunikáció", "Nincsenek rejtett költségek", "Gyors és kulcsrakész átadás"].map((item, index) => (
              <li key={index} className="flex items-center gap-3 text-slate-300">
                <div className="w-6 h-6 rounded-full bg-cyan-500/10 flex items-center justify-center shrink-0">
                  <Check className="w-4 h-4 text-cyan-500" />
                </div>
                <span className="font-medium">{item}</span>
              </li>
            ))}
          </ul>
        </motion.div>
      </div>
    </section>
  );
}