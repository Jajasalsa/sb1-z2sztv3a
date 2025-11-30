"use client";

import { motion } from "framer-motion";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { MobileBottomBar } from "@/components/mobile-bottom-bar";
import { DigitalQuoteSection } from "@/components/sections/digital-quote-section";
import { Button } from "@/components/ui/button";
import { FileText, Image, MessageCircle, CreditCard, CheckCircle, Lock } from "lucide-react";

export default function DevisPaiementPage() {
  const scrollToForm = () => {
    window.location.href = "/#contact-form";
  };

  const features = [
    {
      icon: FileText,
      title: "Devis détaillé et transparent",
      desc: "Prix clair avec détail de chaque pièce et frais"
    },
    {
      icon: Image,
      title: "Photos haute qualité",
      desc: "Visualisez l'état exact de la pièce avant d'acheter"
    },
    {
      icon: MessageCircle,
      title: "Chat en direct",
      desc: "Discutez avec un conseiller pour toute question"
    },
    {
      icon: CreditCard,
      title: "Paiement sécurisé",
      desc: "Transaction SSL cryptée pour votre sécurité"
    },
    {
      icon: CheckCircle,
      title: "Validation instantanée",
      desc: "Confirmation immédiate de votre commande"
    },
    {
      icon: Lock,
      title: "Données protégées",
      desc: "Vos informations personnelles sont sécurisées"
    },
  ];

  return (
    <main className="min-h-screen bg-slate-900">
      <Header />

      <section className="pt-32 pb-16 px-4 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-violet-500/10 via-transparent to-blue-500/10" />

        <div className="container mx-auto relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <motion.span
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              className="inline-block px-4 py-2 bg-violet-500/20 border border-violet-500/30 rounded-full text-violet-300 text-sm font-semibold mb-6"
            >
              Innovation ReCYAPP
            </motion.span>
            <h1 className="text-5xl md:text-6xl font-bold text-white mb-6">
              Devis & Paiement en ligne
            </h1>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed">
              Une expérience digitale complète pour commander vos pièces en toute simplicité
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-20">
            {features.map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1, duration: 0.6 }}
                whileHover={{ y: -10, scale: 1.02 }}
                className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-8 hover:bg-white/10 hover:border-violet-500/50 transition-all duration-300"
              >
                <motion.div
                  whileHover={{ rotate: 360 }}
                  transition={{ duration: 0.6 }}
                  className="inline-flex items-center justify-center w-14 h-14 bg-gradient-to-br from-violet-500 to-blue-500 rounded-xl mb-4"
                >
                  <feature.icon className="w-7 h-7 text-white" />
                </motion.div>
                <h3 className="text-xl font-bold text-white mb-3">{feature.title}</h3>
                <p className="text-gray-300 leading-relaxed">{feature.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <DigitalQuoteSection />

      <section className="py-24 px-4 bg-slate-800">
        <div className="container mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="max-w-4xl mx-auto"
          >
            <div className="bg-gradient-to-br from-violet-600 to-blue-600 rounded-3xl p-12 text-center">
              <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
                Essayez maintenant
              </h2>
              <p className="text-xl text-white/90 mb-10 leading-relaxed">
                Faites votre demande et découvrez notre système de devis interactif par SMS.
                C&apos;est rapide, simple et totalement sécurisé.
              </p>
              <motion.div
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <Button
                  onClick={scrollToForm}
                  size="lg"
                  className="bg-white hover:bg-gray-100 text-violet-600 font-bold text-lg px-12 py-6 rounded-xl shadow-2xl"
                >
                  Recevoir mon devis par SMS
                </Button>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </section>

      <Footer />
      <MobileBottomBar />
    </main>
  );
}
