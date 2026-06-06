"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus } from "lucide-react";

const faqs = [
  {
    question: "Nekem kell intéznem a tárhelyet és a technikai beállításokat?",
    answer: "Egyáltalán nem. A havidíj minden technikai hátteret (tárhely, biztonsági SSL tanúsítvány, frissítések) tartalmaz. Önnek csak hátra kell dőlnie.",
  },
  {
    question: "Mi történik, ha szeretném módosítani a szövegeket vagy képeket?",
    answer: "Csomagtól függően havonta biztosítunk díjmentes módosítási lehetőséget. Csak küldje el nekünk az új anyagot, és mi perceken belül frissítjük az oldalt, anélkül, hogy Önnek bármit is meg kellene tanulnia.",
  },
  {
    question: "Mennyi idő alatt készül el az új weboldalam?",
    answer: "A tartalom és az igények tisztázása után általában 1-2 héten belül kulcsrakészen átadjuk a rendszert.",
  },
  {
    question: "Mi történik, ha később lemondom a szolgáltatást?",
    answer: "Nincsenek rejtett apróbetűs részek. A szolgáltatás bármikor lemondható, ilyenkor a weboldal és a hozzá tartozó szolgáltatások elérhetősége megszűnik, további kötelezettségek nélkül.",
  },
];

export default function FAQSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="w-full max-w-4xl mx-auto py-24 px-4 relative z-10">
      <div className="mb-12 text-center">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-3xl md:text-4xl font-bold text-white mb-4"
        >
          Gyakori kérdések
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="text-slate-400 text-lg"
        >
          Minden, amit a havidíjas weboldal bérlésről tudni érdemes.
        </motion.p>
      </div>

      <div className="flex flex-col gap-4">
        {faqs.map((faq, index) => {
          const isOpen = openIndex === index;

          return (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-slate-900/40 border border-slate-800 rounded-2xl overflow-hidden"
            >
              <button
                onClick={() => toggleFAQ(index)}
                className="w-full px-6 py-6 flex items-center justify-between text-left focus:outline-none group"
              >
                <span className="text-lg font-medium text-white pr-4 group-hover:text-cyan-400 transition-colors">
                  {faq.question}
                </span>
                <motion.div
                  animate={{ rotate: isOpen ? 45 : 0 }}
                  transition={{ duration: 0.2 }}
                  className="shrink-0 w-8 h-8 rounded-full bg-slate-800 flex items-center justify-center text-cyan-400 group-hover:bg-slate-700 transition-colors"
                >
                  <Plus className="w-5 h-5" />
                </motion.div>
              </button>
              <AnimatePresence initial={false}>
                {isOpen && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3, ease: "easeInOut" }}
                  >
                    <div className="px-6 pb-6 text-slate-400 leading-relaxed">
                      {faq.answer}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}