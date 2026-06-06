"use client";

import { motion, Variants } from "framer-motion";
import { MessageCircle, PenTool, Settings, Rocket } from "lucide-react";

const steps = [
  {
    title: "1. Ingyenes konzultáció",
    description: "Megbeszéljük a célokat, az elképzeléseket és az üzleti igényeket.",
    icon: MessageCircle,
  },
  {
    title: "2. Tervezés és Látványterv",
    description: "Készítünk egy vázlatot, így előre pontosan látható lesz a végeredmény.",
    icon: PenTool,
  },
  {
    title: "3. Kivitelezés a háttérben",
    description: "Levesszük a terhet a válláról. A rendszerépítés alatt Ön nyugodtan fókuszálhat a saját üzletére.",
    icon: Settings,
  },
  {
    title: "4. Átadás és Támogatás",
    description: "Kulcsrakész, gyors weboldal indítása és a használat egyszerű betanítása.",
    icon: Rocket,
  },
];

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2,
    },
  },
};

const itemVariants: Variants = {
  hidden: { opacity: 0, x: -20 },
  show: { opacity: 1, x: 0, transition: { duration: 0.5, ease: "easeOut" } },
};

export default function ProcessSection() {
  return (
    <section className="w-full max-w-5xl mx-auto py-24 px-4 relative z-10">
      <div className="mb-16 text-center md:text-left">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-3xl md:text-4xl font-bold text-white mb-4"
        >
          Átlátható, kényelmes folyamat
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="text-slate-400 max-w-2xl text-lg"
        >
          Nincsenek váratlan meglepetések. Lépésről lépésre haladunk a tervezéstől az átadásig.
        </motion.p>
      </div>

      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, margin: "-100px" }}
        className="relative flex flex-col gap-8 md:gap-12"
      >
        {/* Függőleges összekötő vonal (Timeline) */}
        <div className="absolute left-[27px] md:left-[35px] top-6 bottom-6 w-px bg-slate-800" />

        {steps.map((step, index) => (
          <motion.div key={index} variants={itemVariants} className="flex gap-6 md:gap-8 relative z-10">
            <div className="w-[56px] h-[56px] md:w-[72px] md:h-[72px] shrink-0 rounded-full bg-slate-950 border border-slate-800 flex items-center justify-center text-cyan-400 shadow-[0_0_15px_rgba(6,182,212,0.1)]">
              <step.icon className="w-6 h-6 md:w-8 md:h-8" />
            </div>
            
            <div className="flex-1 bg-slate-900/40 backdrop-blur-sm border border-slate-800 rounded-2xl p-6 md:p-8 hover:border-cyan-500/30 transition-colors mt-2 md:mt-0">
              <h3 className="text-xl font-semibold text-white mb-3">{step.title}</h3>
              <p className="text-slate-400 leading-relaxed text-sm md:text-base">{step.description}</p>
            </div>
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
}