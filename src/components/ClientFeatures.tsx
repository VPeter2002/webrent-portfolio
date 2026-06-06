"use client";

import { motion } from "framer-motion";
import { MessageSquare, Calendar, Map } from "lucide-react";

const features = [
  {
    title: "Integrált Üzenetküldés",
    description:
      "Valós idejű kapcsolattartás a látogatókkal, hogy egyetlen érdeklődőt se veszítsen el.",
    icon: MessageSquare,
  },
  {
    title: "Automata Időpontfoglaló",
    description:
      "Naptár szinkronizáció, így az ügyfelei a nap 24 órájában, emberi beavatkozás nélkül tudnak foglalni.",
    icon: Calendar,
  },
  {
    title: "Interaktív Térkép",
    description:
      "Integrált térkép és navigáció, hogy fizikailag is könnyen rátaláljanak a vállalkozására.",
    icon: Map,
  },
];

export default function ClientFeatures() {
  return (
    <section className="w-full max-w-7xl mx-auto py-24 px-4 relative z-10">
      <div className="mb-16 text-center">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-3xl md:text-4xl font-bold text-white mb-4"
        >
          Funkciók, amik bevételt termelnek
        </motion.h2>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {features.map((feature, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: index * 0.15 }}
            className="p-8 rounded-2xl bg-slate-900/50 backdrop-blur-sm border border-slate-800 flex flex-col items-start group hover:-translate-y-1 hover:border-cyan-500/50 transition-all duration-300"
          >
            <div className="w-14 h-14 rounded-2xl bg-slate-950 border border-slate-800 flex items-center justify-center mb-6 group-hover:border-cyan-500/50 group-hover:bg-cyan-500/10 transition-colors duration-300">
              <feature.icon className="w-7 h-7 text-slate-400 group-hover:text-cyan-400 transition-colors duration-300" />
            </div>
            <h3 className="text-xl font-semibold text-white mb-3">
              {feature.title}
            </h3>
            <p className="text-slate-400 leading-relaxed">
              {feature.description}
            </p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}