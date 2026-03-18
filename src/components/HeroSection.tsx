"use client";

import { motion } from "framer-motion";
import {
  Syringe,
  Stethoscope,
  Shield,
  Activity,
  Heart,
} from "lucide-react";

const floatingIcons = [
  { Icon: Stethoscope, x: "10%", y: "15%", size: 96, duration: 18, delay: 0 },
  { Icon: Syringe, x: "80%", y: "20%", size: 80, duration: 20, delay: 1 },
  { Icon: Shield, x: "70%", y: "65%", size: 88, duration: 16, delay: 2 },
  { Icon: Activity, x: "15%", y: "70%", size: 72, duration: 19, delay: 0.5 },
  { Icon: Heart, x: "50%", y: "10%", size: 64, duration: 17, delay: 1.5 },
];

export default function HeroSection() {
  return (
    <section className="relative min-h-screen w-full overflow-hidden bg-slate-50 flex items-center justify-center px-4">
      {/* Floating background icons */}
      {floatingIcons.map(({ Icon, x, y, size, duration, delay }, i) => (
        <motion.div
          key={i}
          className="absolute z-0 text-slate-400 opacity-20 blur-sm pointer-events-none"
          style={{ left: x, top: y }}
          animate={{ y: [0, -30, 0, 30, 0] }}
          transition={{
            duration,
            repeat: Infinity,
            ease: "easeInOut",
            delay,
          }}
        >
          <Icon size={size} strokeWidth={1} />
        </motion.div>
      ))}

      {/* Glassmorphism text container */}
      <motion.div
        className="relative z-20 max-w-4xl mx-auto bg-white/60 backdrop-blur-md border border-white/40 shadow-xl rounded-3xl p-8 md:p-12 text-center"
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
      >
        {/* Badge */}
        <motion.span
          className="inline-block mb-6 px-4 py-1.5 rounded-full bg-slate-100 text-slate-600 text-sm font-medium tracking-wide border border-slate-200"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, delay: 0.3 }}
        >
          DocEngine by Spanbergert Solutions
        </motion.span>

        {/* Headlines */}
        <motion.h1
          className="text-slate-900 text-3xl md:text-5xl font-bold leading-tight"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
        >
          Kassenpatienten füllen Ihr Wartezimmer.
        </motion.h1>

        <motion.h2
          className="text-slate-900 text-3xl md:text-5xl font-bold leading-tight mt-2"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.6 }}
        >
          <span className="text-[#0B1D3A]">Selbstzahler füllen Ihre Kasse.</span>
        </motion.h2>

        {/* Description */}
        <motion.p
          className="mt-6 text-slate-600 text-base md:text-lg leading-relaxed max-w-2xl mx-auto"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.8 }}
        >
          Wir bauen Praxis-Websites, die als Ihr bester digitaler Verkäufer
          agieren. Mit verkaufspsychologischen Strukturen leiten wir kaufkräftige
          Premium-Patienten direkt in Ihren Behandlungsstuhl.
        </motion.p>

        {/* CTA Button */}
        <motion.div
          className="mt-8"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 1.0 }}
        >
          <button className="inline-flex items-center px-8 py-4 bg-[#0B1D3A] text-white font-semibold rounded-full text-base md:text-lg shadow-lg hover:shadow-xl hover:bg-[#142d54] transition-all duration-300 cursor-pointer">
            Jetzt Praxis-Potenzial ermitteln
          </button>
        </motion.div>
      </motion.div>
    </section>
  );
}
