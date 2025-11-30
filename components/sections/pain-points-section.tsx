"use client";

import { motion } from "framer-motion";
import { Search, PhoneOff, Euro, Smartphone } from "lucide-react";
import { painPoints } from "@/data/flow-steps";

const iconMap: Record<string, any> = {
  search: Search,
  "phone-off": PhoneOff,
  euro: Euro,
  smartphone: Smartphone,
};

export function PainPointsSection() {
  return (
    <section className="py-24 bg-slate-800 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-slate-900 via-slate-800 to-slate-900 opacity-50" />

      <div className="container mx-auto px-4 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Vous recherchez une pièce ?
          </h2>
          <p className="text-xl text-gray-300 max-w-2xl mx-auto">
            Nous comprenons vos besoins
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-7xl mx-auto">
          {painPoints.map((point, index) => {
            const Icon = iconMap[point.icon];
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.15, duration: 0.6 }}
                whileHover={{ y: -10, scale: 1.02 }}
                className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-8 text-center group hover:bg-white/10 hover:border-violet-500/50 transition-all duration-300"
              >
                <motion.div
                  whileHover={{ rotate: 360, scale: 1.2 }}
                  transition={{ duration: 0.6 }}
                  className="inline-flex items-center justify-center w-16 h-16 bg-violet-500/20 rounded-full mb-6 group-hover:bg-violet-500/30 transition-colors"
                >
                  <Icon className="w-8 h-8 text-violet-400" />
                </motion.div>
                <p className="text-white text-lg font-semibold leading-relaxed">
                  {point.text}
                </p>
              </motion.div>
            );
          })}
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.8, duration: 0.6 }}
          className="text-center mt-16"
        >
          <div className="inline-block bg-gradient-to-r from-violet-500 to-blue-500 rounded-2xl p-8 max-w-3xl">
            <h3 className="text-3xl font-bold text-white mb-3">
              Nous avons la solution !
            </h3>
            <p className="text-white/90 text-lg">
              Un processus moderne, rapide et transparent pour toutes vos demandes de pièces détachées
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
