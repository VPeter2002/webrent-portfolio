"use client";

import { motion } from "framer-motion";

const projects = [
  {
    title: "SaaS Analitikai Dashboard",
    description:
      "Valós idejű adatelemző platform, amely segít a vállalatoknak a kulcsfontosságú mutatóik nyomon követésében és optimalizálásában.",
    technologies: ["Next.js", "TypeScript", "Tailwind CSS", "Recharts"],
  },
  {
    title: "Modern E-commerce Platform",
    description:
      "Teljes körű, skálázható webáruház megoldás villámgyors betöltéssel és zökkenőmentes fizetési integrációval.",
    technologies: ["React", "Node.js", "PostgreSQL", "Stripe"],
  },
  {
    title: "AI Tartalomgenerátor",
    description:
      "Mesterséges intelligencia alapú webes alkalmazás, amely automatizálja a marketing szövegírást és a közösségi média posztokat.",
    technologies: ["Next.js", "OpenAI API", "Prisma", "Tailwind CSS"],
  },
];

export default function ProjectsShowcase() {
  return (
    <section className="w-full max-w-5xl mx-auto py-24 px-6 relative z-10">
      <div className="mb-12 text-center md:text-left">
        <h2 className="text-3xl font-bold text-white mb-4">Kiemelt Projektek</h2>
        <p className="text-neutral-400">Néhány legutóbbi munkám, amikre büszke vagyok.</p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {projects.map((project, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            whileHover={{ y: -6 }}
            className="p-8 rounded-2xl bg-neutral-900/40 backdrop-blur-md border border-neutral-800 hover:border-cyan-500/50 transition-colors duration-300 flex flex-col h-full cursor-default"
          >
            <h3 className="text-2xl font-semibold text-white mb-3">
              {project.title}
            </h3>
            <p className="text-neutral-400 mb-6 flex-grow leading-relaxed">
              {project.description}
            </p>
            <div className="flex flex-wrap gap-2 mt-auto">
              {project.technologies.map((tech, techIndex) => (
                <span
                  key={techIndex}
                  className="px-3 py-1 rounded-full bg-neutral-800/50 text-xs font-medium text-neutral-300 border border-neutral-700/50"
                >
                  {tech}
                </span>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}