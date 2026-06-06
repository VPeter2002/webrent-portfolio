"use client";

import { motion } from "framer-motion";
import Navbar from "@/components/Navbar";
import AboutSection from "@/components/AboutSection";
import ServicesBento from "@/components/ServicesBento";
import ClientFeatures from "@/components/ClientFeatures";
import ProjectsShowcase from "@/components/ProjectsShowcase";
import ProcessSection from "@/components/ProcessSection";
import PricingSection from "@/components/PricingSection";
import FAQSection from "@/components/FAQSection";
import ContactSection from "@/components/ContactSection";

export default function Home() {
  return (
    <div className="relative w-full min-h-screen bg-slate-950 text-white">
      <Navbar />
      <main className="flex flex-col items-center w-full overflow-hidden">
      {/* 1. Hero Szekció (Kezdőképernyő) */}
      <section className="relative flex flex-col items-center justify-center w-full min-h-screen px-4 text-center">
        {/* Finom háttér-ragyogás */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-cyan-900/20 rounded-full blur-[120px] pointer-events-none"></div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="relative z-10"
        >
          <h2 className="mb-6 text-sm font-semibold tracking-widest uppercase text-cyan-400 md:text-base">
            Veszprémi Péter | Webfejlesztő
          </h2>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut", delay: 0.1 }}
          className="relative z-10"
        >
          <h1 className="mb-8 text-4xl font-extrabold tracking-tight md:text-6xl lg:text-7xl">
            Ügyfélszerző weboldalak <br className="hidden md:block" />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-white to-slate-500">
              kompromisszumok nélkül
            </span>
          </h1>
          <p className="max-w-2xl mx-auto text-lg text-slate-400">
            Gyors, megbízható és modern online jelenlét, hogy Ön nyugodtan a saját vállalkozására fókuszálhasson. Én intézem a technológiát.
          </p>
        </motion.div>
      </section>

      {/* 2. Komponensek egymás alatt (Vizuális teszt) */}
      <div className="w-full max-w-7xl mx-auto px-4 flex flex-col gap-32 pb-32">
        
        {/* Rólam / Személyes fókusz */}
        <div id="rolam"><AboutSection /></div>

        {/* Fő Szolgáltatások (Bento Box) */}
        <div id="szolgaltatasok"><ServicesBento /></div>

        {/* Prémium Ügyfél-modulok (Chat, Naptár, Térkép) */}
        <div id="modulok"><ClientFeatures /></div>

        {/* Referenciák */}
        <div id="referenciak"><ProjectsShowcase /></div>

        {/* Munkafolyamat */}
        <div id="folyamat"><ProcessSection /></div>

        {/* Árlista / Csomagok */}
        <div id="arak"><PricingSection /></div>

        {/* Gyakran Ismételt Kérdések */}
        <div id="gyik"><FAQSection /></div>

        {/* Kapcsolat */}
        <div id="kapcsolat"><ContactSection /></div>

      </div>
    </main>
    </div>
  );
}