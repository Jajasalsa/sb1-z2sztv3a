"use client";

import { motion } from "framer-motion";
import { FileText, Image, MessageCircle, CreditCard, CheckCircle } from "lucide-react";

export function DigitalQuoteSection() {
  const features = [
    { icon: FileText, title: "Un devis clair", desc: "Transparent et détaillé" },
    { icon: Image, title: "Des photos réelles", desc: "Vérifiez la pièce avant d'acheter" },
    { icon: MessageCircle, title: "Une discussion directe", desc: "Posez vos questions en temps réel" },
    { icon: CreditCard, title: "Un paiement sécurisé", desc: "Simple et rapide en ligne" },
  ];

  return (
    <section className="py-24 bg-gradient-to-b from-slate-900 via-slate-800 to-slate-900 relative overflow-hidden">
      <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxwYXRoIGQ9Ik0zNiAxOGMzLjMxNCAwIDYgMi42ODYgNiA2cy0yLjY4NiA2LTYgNi02LTIuNjg2LTYtNiAyLjY4Ni02IDYtNiIgc3Ryb2tlPSJyZ2JhKDEzOSwgOTIsIDI0NiwgMC4wNSkiLz48L2c+PC9zdmc+')] opacity-30"></div>

      <div className="container mx-auto px-4 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Votre devis interactif par SMS
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Une expérience client moderne et transparente
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 items-center max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="order-2 lg:order-1"
          >
            <div className="space-y-6">
              {features.map((feature, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1, duration: 0.5 }}
                  whileHover={{ x: 10 }}
                  className="flex items-start space-x-4 bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl p-6 hover:bg-white/10 hover:border-violet-500/50 transition-all duration-300"
                >
                  <motion.div
                    whileHover={{ rotate: 360 }}
                    transition={{ duration: 0.6 }}
                    className="flex-shrink-0 w-12 h-12 bg-gradient-to-br from-violet-500 to-blue-500 rounded-lg flex items-center justify-center"
                  >
                    <feature.icon className="w-6 h-6 text-white" />
                  </motion.div>
                  <div>
                    <h3 className="text-xl font-bold text-white mb-1">
                      {feature.title}
                    </h3>
                    <p className="text-gray-300">{feature.desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="order-1 lg:order-2"
          >
            <motion.div
              whileHover={{ scale: 1.02 }}
              className="bg-white/10 backdrop-blur-lg border border-white/20 rounded-3xl p-8 shadow-2xl"
            >
              <div className="bg-slate-900 rounded-2xl overflow-hidden border border-white/10">
                <div className="bg-gradient-to-r from-violet-600 to-blue-600 p-4">
                  <h3 className="text-white font-bold text-lg flex items-center">
                    <FileText className="w-5 h-5 mr-2" />
                    Votre devis personnalisé
                  </h3>
                </div>

                <div className="p-6 space-y-4">
                  <div className="bg-white/5 rounded-lg p-4 border border-white/10">
                    <div className="flex justify-between items-center mb-2">
                      <span className="text-gray-300 text-sm">Véhicule</span>
                      <span className="text-white font-semibold">Peugeot 308 - 2018</span>
                    </div>
                  </div>

                  <div className="bg-white/5 rounded-lg p-4 border border-white/10">
                    <div className="flex justify-between items-center mb-3">
                      <span className="text-white font-semibold">Moteur 1.6 HDI</span>
                      <span className="text-violet-400 font-bold text-lg">450€</span>
                    </div>
                    <div className="flex gap-2 mb-3">
                      <div className="w-16 h-16 bg-slate-800 rounded-lg border border-white/10 flex items-center justify-center">
                        <Image className="w-6 h-6 text-gray-400" />
                      </div>
                      <div className="w-16 h-16 bg-slate-800 rounded-lg border border-white/10 flex items-center justify-center">
                        <Image className="w-6 h-6 text-gray-400" />
                      </div>
                      <div className="w-16 h-16 bg-slate-800 rounded-lg border border-white/10 flex items-center justify-center">
                        <Image className="w-6 h-6 text-gray-400" />
                      </div>
                    </div>
                    <div className="flex items-center text-green-400 text-sm">
                      <CheckCircle className="w-4 h-4 mr-1" />
                      En stock - Contrôlé
                    </div>
                  </div>

                  <div className="bg-gradient-to-r from-violet-500/20 to-blue-500/20 border border-violet-500/30 rounded-lg p-4">
                    <div className="flex items-center text-white text-sm mb-2">
                      <MessageCircle className="w-4 h-4 mr-2 text-violet-400" />
                      Conseiller disponible pour vos questions
                    </div>
                  </div>

                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className="w-full bg-gradient-to-r from-violet-600 to-blue-600 hover:from-violet-700 hover:to-blue-700 text-white font-bold py-4 rounded-xl transition-all duration-300 flex items-center justify-center"
                  >
                    <CreditCard className="w-5 h-5 mr-2" />
                    Payer en ligne
                  </motion.button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
