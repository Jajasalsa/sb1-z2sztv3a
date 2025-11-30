"use client";

import { motion } from "framer-motion";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { MobileBottomBar } from "@/components/mobile-bottom-bar";
import { Button } from "@/components/ui/button";
import { CheckCircle, Shield, Search, Package, FileText } from "lucide-react";

export default function PiecesDetacheesPage() {
  const scrollToForm = () => {
    window.location.href = "/#contact-form";
  };

  const categories = [
    { name: "Moteurs & Boîtes", icon: Package, desc: "Moteurs, boîtes de vitesse, embrayages" },
    { name: "Optiques & Carrosserie", icon: Search, desc: "Phares, pare-chocs, capots, portes" },
    { name: "Équipements intérieurs", icon: FileText, desc: "Sièges, volants, tableaux de bord" },
    { name: "Train roulant", icon: CheckCircle, desc: "Suspensions, freins, roues" },
  ];

  const qualities = [
    { title: "Pièces contrôlées", desc: "Chaque pièce est testée et vérifiée avant mise en vente" },
    { title: "Traçabilité complète", desc: "Origine et historique de chaque véhicule documentés" },
    { title: "Garantie incluse", desc: "Toutes nos pièces sont garanties pour votre sérénité" },
    { title: "Stock permanent", desc: "Plus de 5000 pièces disponibles immédiatement" },
  ];

  return (
    <main className="min-h-screen bg-slate-900">
      <Header />

      <section className="pt-32 pb-24 px-4 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-violet-500/10 via-transparent to-blue-500/10" />

        <div className="container mx-auto relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h1 className="text-5xl md:text-6xl font-bold text-white mb-6">
              Pièces détachées d&apos;occasion
            </h1>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed">
              Des pièces de qualité contrôlée pour tous types de véhicules, disponibles rapidement
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-20">
            {categories.map((category, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1, duration: 0.6 }}
                whileHover={{ y: -10, scale: 1.02 }}
                className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-8 text-center hover:bg-white/10 hover:border-violet-500/50 transition-all duration-300"
              >
                <motion.div
                  whileHover={{ rotate: 360 }}
                  transition={{ duration: 0.6 }}
                  className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-violet-500 to-blue-500 rounded-full mb-4"
                >
                  <category.icon className="w-8 h-8 text-white" />
                </motion.div>
                <h3 className="text-xl font-bold text-white mb-2">{category.name}</h3>
                <p className="text-gray-400">{category.desc}</p>
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-lg border border-white/20 rounded-3xl p-12 mb-20"
          >
            <div className="flex items-center justify-center mb-8">
              <Shield className="w-12 h-12 text-violet-400 mr-4" />
              <h2 className="text-3xl md:text-4xl font-bold text-white">
                Notre engagement qualité
              </h2>
            </div>

            <div className="grid md:grid-cols-2 gap-8">
              {qualities.map((quality, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: index % 2 === 0 ? -30 : 30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1, duration: 0.5 }}
                  className="flex items-start space-x-4"
                >
                  <CheckCircle className="w-6 h-6 text-green-400 flex-shrink-0 mt-1" />
                  <div>
                    <h3 className="text-xl font-bold text-white mb-2">{quality.title}</h3>
                    <p className="text-gray-300">{quality.desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
              Trouvez votre pièce en quelques clics
            </h2>
            <p className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto">
              Faites votre demande maintenant et recevez un devis détaillé par SMS en quelques minutes
            </p>
            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
              <Button
                onClick={scrollToForm}
                size="lg"
                className="bg-gradient-to-r from-violet-600 to-blue-600 hover:from-violet-700 hover:to-blue-700 text-white font-bold text-lg px-12 py-6 rounded-xl shadow-2xl"
              >
                Demander un devis
              </Button>
            </motion.div>
          </motion.div>
        </div>
      </section>

      <Footer />
      <MobileBottomBar />
    </main>
  );
}
