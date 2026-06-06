"use client";

import { motion } from "framer-motion";
import { Check } from "lucide-react";

const plans = [
  {
    name: "Start",
    price: "9.900 Ft",
    period: "/ hó",
    description: "Tökéletes alap az online jelenlét elindításához.",
    features: [
      "Egyoldalas profi bemutatkozó",
      "Biztonságos kapcsolat (SSL)",
      "Alap Google láthatóság (SEO)",
      "Havi 1 díjmentes szövegmódosítás",
      "Nincs rejtett költség"
    ],
    popular: false,
  },
  {
    name: "Business",
    price: "19.900 Ft",
    period: "/ hó",
    description: "Komplett megoldás, amire egy növekvő cégnek szüksége van.",
    features: [
      "Többoldalas céges weboldal",
      "Saját domain név (.hu, .com)",
      "Villámgyors betöltés",
      "Havi 3 díjmentes módosítás",
      "Üzleti email postafiók"
    ],
    popular: true,
  },
  {
    name: "Prémium",
    price: "34.900 Ft",
    period: "/ hó",
    description: "Maximális teljesítmény és prémium funkciók kompromisszumok nélkül.",
    features: [
      "Komplex üzleti megoldások (pl. foglaló)",
      "Prioritásos ügyfélszolgálat",
      "Korlátlan tartalomfrissítés",
      "Maximális adatbiztonság",
      "Rendszeres biztonsági mentések"
    ],
    popular: false,
  },
];

export default function PricingSection() {
  return (
    <section id="csomagok" className="w-full max-w-7xl mx-auto py-24 px-4 relative z-10">
      <div className="mb-16 text-center">
        <motion.h2 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-3xl md:text-4xl font-bold text-white mb-4"
        >
          Kiszámítható havidíjas csomagok
        </motion.h2>
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="text-slate-400 max-w-2xl mx-auto text-lg"
        >
          Béreljen modern, ügyfélszerző weboldalt hatalmas kezdeti beruházás és rejtett költségek nélkül.
        </motion.p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {plans.map((plan, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: index * 0.15 }}
            className={`relative p-8 rounded-2xl flex flex-col h-full bg-slate-900/40 backdrop-blur-sm border ${
              plan.popular ? "border-cyan-500/50 shadow-[0_0_30px_rgba(6,182,212,0.1)]" : "border-slate-800"
            }`}
          >
            {plan.popular && (
              <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-cyan-500 text-slate-950 px-4 py-1 text-sm font-bold rounded-full uppercase tracking-wider">
                Legnépszerűbb
              </div>
            )}
            
            <div className="mb-8">
              <h3 className="text-xl font-medium text-white mb-2">{plan.name}</h3>
              <div className="flex items-baseline gap-1 mb-4">
                <span className="text-4xl font-bold text-white">{plan.price}</span>
                <span className="text-slate-400 font-medium">{plan.period}</span>
              </div>
              <p className="text-slate-400 min-h-[48px]">{plan.description}</p>
            </div>

            <ul className="flex flex-col gap-4 mb-8 flex-grow">
              {plan.features.map((feature, fIndex) => (
                <li key={fIndex} className="flex items-start gap-3 text-slate-300">
                  <Check className={`w-5 h-5 shrink-0 ${plan.popular ? "text-cyan-400" : "text-slate-500"}`} />
                  <span>{feature}</span>
                </li>
              ))}
            </ul>

            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className={`w-full py-4 rounded-xl font-semibold transition-colors mt-auto ${
                plan.popular 
                  ? "bg-cyan-500 text-slate-950 hover:bg-cyan-400" 
                  : "bg-white/10 text-white hover:bg-white/20"
              }`}
            >
              Kiválasztom
            </motion.button>
          </motion.div>
        ))}
      </div>
    </section>
  );
}