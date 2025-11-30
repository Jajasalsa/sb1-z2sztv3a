"use client";

import { motion } from "framer-motion";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { MobileBottomBar } from "@/components/mobile-bottom-bar";
import { RecyappFlowSection } from "@/components/sections/recyapp-flow-section";
import { Button } from "@/components/ui/button";
import { Zap, Clock, Shield } from "lucide-react";

export default function CommentCaFonctionnePage() {
  const scrollToForm = () => {
    window.location.href = "/#contact-form";
  };

  const advantages = [
    {
      icon: Zap,
      title: "Ultra rapide",
      desc: "Réponse en moyenne en 15 minutes"
    },
    {
      icon: Clock,
      title: "Disponible 24/7",
      desc: "Faites votre demande à tout moment"
    },
    {
      icon: Shield,
      title: "100% sécurisé",
      desc: "Paiement et données protégés"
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
              Simple & Efficace
            </motion.span>
            <h1 className="text-5xl md:text-6xl font-bold text-white mb-6">
              Comment ça fonctionne ?
            </h1>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed">
              Un processus moderne et transparent, du premier contact jusqu&apos;à la réception de votre pièce
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-6 mb-16 max-w-5xl mx-auto">
            {advantages.map((advantage, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1, duration: 0.6 }}
                whileHover={{ scale: 1.05 }}
                className="bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-sm border border-white/20 rounded-2xl p-8 text-center"
              >
                <motion.div
                  whileHover={{ rotate: 360 }}
                  transition={{ duration: 0.6 }}
                  className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-violet-500 to-blue-500 rounded-full mb-4"
                >
                  <advantage.icon className="w-8 h-8 text-white" />
                </motion.div>
                <h3 className="text-xl font-bold text-white mb-2">{advantage.title}</h3>
                <p className="text-gray-300">{advantage.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <RecyappFlowSection />

      <section className="py-24 px-4 bg-slate-800">
        <div className="container mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="max-w-4xl mx-auto text-center"
          >
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-8">
              Prêt à essayer ?
            </h2>
            <p className="text-xl text-gray-300 mb-10 leading-relaxed">
              Découvrez par vous-même la simplicité de notre processus digitalisé.
              Faites votre première demande maintenant et recevez votre devis par SMS.
            </p>
            <motion.div
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="inline-block"
            >
              <Button
                onClick={scrollToForm}
                size="lg"
                className="bg-gradient-to-r from-violet-600 to-blue-600 hover:from-violet-700 hover:to-blue-700 text-white font-bold text-lg px-12 py-6 rounded-xl shadow-2xl"
              >
                Demander mon devis par SMS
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
