"use client";

import { motion } from "framer-motion";
import { Phone, MessageSquare, Edit, FileText, MessageCircle, CreditCard, Package } from "lucide-react";
import { recyappFlowSteps } from "@/data/flow-steps";

const iconMap: Record<string, any> = {
  phone: Phone,
  "message-square": MessageSquare,
  edit: Edit,
  "file-text": FileText,
  "message-circle": MessageCircle,
  "credit-card": CreditCard,
  package: Package,
};

export function RecyappFlowSection() {
  return (
    <section className="py-24 bg-slate-900 relative overflow-hidden">
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-gradient-to-br from-violet-500/10 via-transparent to-blue-500/10" />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-20"
        >
          <motion.span
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="inline-block px-4 py-2 bg-violet-500/20 border border-violet-500/30 rounded-full text-violet-300 text-sm font-semibold mb-6"
          >
            Propulsé par ReCYAPP
          </motion.span>
          <h2 className="text-4xl md:text-6xl font-bold text-white mb-6">
            Comment ça fonctionne ?
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed">
            Un parcours 100% digitalisé pour une expérience client exceptionnelle
          </p>
        </motion.div>

        <div className="max-w-5xl mx-auto relative">
          <div className="absolute left-8 md:left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-violet-500 via-blue-500 to-violet-500 hidden md:block" />

          {recyappFlowSteps.map((step, index) => {
            const Icon = iconMap[step.icon];
            const isEven = index % 2 === 0;

            return (
              <motion.div
                key={step.id}
                initial={{ opacity: 0, x: isEven ? -50 : 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ delay: index * 0.15, duration: 0.6 }}
                className={`flex items-center mb-12 md:mb-20 ${
                  isEven ? "md:flex-row" : "md:flex-row-reverse"
                }`}
              >
                <div
                  className={`flex-1 ${
                    isEven ? "md:text-right md:pr-12" : "md:text-left md:pl-12"
                  }`}
                >
                  <motion.div
                    whileHover={{ scale: 1.02 }}
                    className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-6 md:p-8 hover:bg-white/10 hover:border-violet-500/50 transition-all duration-300"
                  >
                    <div className="flex items-center mb-4 md:hidden">
                      <motion.div
                        whileHover={{ rotate: 360 }}
                        transition={{ duration: 0.6 }}
                        className="flex items-center justify-center w-14 h-14 bg-gradient-to-br from-violet-500 to-blue-500 rounded-full mr-4"
                      >
                        <Icon className="w-7 h-7 text-white" />
                      </motion.div>
                      <div className="flex items-center justify-center w-8 h-8 bg-violet-500 rounded-full text-white font-bold text-sm">
                        {step.id}
                      </div>
                    </div>
                    <h3 className="text-2xl font-bold text-white mb-3">
                      {step.title}
                    </h3>
                    <p className="text-gray-300 text-lg leading-relaxed">
                      {step.description}
                    </p>
                  </motion.div>
                </div>

                <motion.div
                  whileHover={{ scale: 1.1, rotate: 5 }}
                  className="hidden md:flex items-center justify-center relative"
                >
                  <div className="flex items-center justify-center w-20 h-20 bg-gradient-to-br from-violet-500 to-blue-500 rounded-full shadow-2xl shadow-violet-500/50 relative z-10">
                    <Icon className="w-10 h-10 text-white" />
                  </div>
                  <div className="absolute flex items-center justify-center w-10 h-10 bg-slate-900 border-2 border-violet-500 rounded-full -top-2 -right-2 z-20">
                    <span className="text-white font-bold text-sm">{step.id}</span>
                  </div>
                </motion.div>

                <div className="flex-1 hidden md:block" />
              </motion.div>
            );
          })}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
          className="text-center mt-16"
        >
          <div className="inline-block bg-gradient-to-r from-violet-600 to-blue-600 rounded-2xl px-8 py-4">
            <p className="text-2xl md:text-3xl font-bold text-white">
              Tout est simple. Tout est rapide. Tout est suivi.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
