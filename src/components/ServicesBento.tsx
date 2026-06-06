"use client";

import { motion } from "framer-motion";
import { Code, Server, Paintbrush, Zap } from "lucide-react";

const services = [
  {
    title: "Modern Frontend",
    description:
      "Reszponzív, villámgyors és interaktív felhasználói felületek építése Next.js és React alapokon, a legjobb fejlesztői konvenciókat követve.",
    icon: Code,
    className: "md:col-span-2",
  },
  {
    title: "Skálázható Architektúra",
    description:
      "Robusztus és biztonságos backend rendszerek, amik zökkenőmentesen együtt nőnek az üzleteddel és a felhasználóbázisoddal.",
    icon: Server,
    className: "md:col-span-1",
  },
  {
    title: "UI/UX Prémium Dizájn",
    description:
      "Letisztult, modern és felhasználóközpontú tervezés, amely maximalizálja a konverziót és azonnali bizalmat épít.",
    icon: Paintbrush,
    className: "md:col-span-1",
  },
  {
    title: "Teljesítmény Optimalizálás",
    description:
      "Maximális sebesség elérése modern technikákkal, a jobb SEO eredmények és a tökéletes felhasználói élmény érdekében.",
    icon: Zap,
    className: "md:col-span-2",
  },
];

export default function ServicesBento() {
  return (
    <section className="w-full max-w-5xl mx-auto py-24 px-6 relative z-10">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 auto-rows-[minmax(200px,auto)]">
        {services.map((service, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            whileHover={{ scale: 1.02 }}
            className={`p-8 rounded-2xl bg-neutral-900/50 border border-neutral-800 flex flex-col justify-center group cursor-default ${service.className}`}
          >
            <div className="w-12 h-12 rounded-full bg-neutral-800/50 flex items-center justify-center mb-6 border border-neutral-700/50 group-hover:border-cyan-500/30 group-hover:bg-cyan-500/10 transition-colors duration-300">
              <service.icon className="text-neutral-400 group-hover:text-cyan-400 w-6 h-6 transition-colors duration-300" />
            </div>
            <h3 className="text-xl font-semibold text-white mb-3">
              {service.title}
            </h3>
            <p className="text-neutral-400 leading-relaxed">
              {service.description}
            </p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}