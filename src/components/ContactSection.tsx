"use client";

import { motion } from "framer-motion";
import { Mail, MapPin } from "lucide-react";

export default function ContactSection() {
  return (
    <section className="w-full max-w-5xl mx-auto py-24 px-6 relative z-10">
      {/* Szekció címe */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="mb-12 text-center md:text-left"
      >
        <h2 className="text-3xl font-bold text-white mb-4">Kapcsolat</h2>
        <p className="text-slate-400">
          Készen állsz a következő projekted megvalósítására? Írj nekem!
        </p>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
        {/* Kapcsolati infók */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="flex flex-col gap-8"
        >
          <div>
            <h3 className="text-xl font-semibold text-white mb-2">Beszélgessünk</h3>
            <p className="text-slate-400 leading-relaxed">
              Nyitott vagyok új lehetőségekre, legyen szó egyedi fejlesztésről, 
              skálázható rendszerek tervezéséről vagy csak egy szakmai eszmecseréről.
            </p>
          </div>

          <div className="flex flex-col gap-4">
            <div className="flex items-center gap-4 text-slate-400">
              <div className="w-12 h-12 rounded-full bg-slate-900/50 border border-slate-800 flex items-center justify-center text-cyan-400">
                <Mail className="w-5 h-5" />
              </div>
              <span>hello@veszpremipeter.hu</span>
            </div>
            <div className="flex items-center gap-4 text-slate-400">
              <div className="w-12 h-12 rounded-full bg-slate-900/50 border border-slate-800 flex items-center justify-center text-cyan-400">
                <MapPin className="w-5 h-5" />
              </div>
              <span>Veszprém, Magyarország (Remote)</span>
            </div>
          </div>
        </motion.div>

        {/* Űrlap */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.4 }}
        >
          <form className="flex flex-col gap-4" onSubmit={(e) => e.preventDefault()}>
            <input
              type="text"
              placeholder="Név"
              className="w-full p-4 rounded-xl bg-slate-900/50 border border-slate-800 text-white placeholder:text-slate-500 focus:border-cyan-500 outline-none transition-colors"
            />
            <input
              type="email"
              placeholder="Email cím"
              className="w-full p-4 rounded-xl bg-slate-900/50 border border-slate-800 text-white placeholder:text-slate-500 focus:border-cyan-500 outline-none transition-colors"
            />
            <textarea
              rows={5}
              placeholder="Üzenet"
              className="w-full p-4 rounded-xl bg-slate-900/50 border border-slate-800 text-white placeholder:text-slate-500 focus:border-cyan-500 outline-none transition-colors resize-none"
            ></textarea>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              type="submit"
              className="w-full py-4 mt-2 rounded-xl bg-white text-slate-950 font-semibold hover:bg-slate-200 transition-colors"
            >
              Üzenet küldése
            </motion.button>
          </form>
        </motion.div>
      </div>
    </section>
  );
}