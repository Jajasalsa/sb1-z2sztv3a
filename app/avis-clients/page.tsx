"use client";

import { motion } from "framer-motion";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { MobileBottomBar } from "@/components/mobile-bottom-bar";
import { TestimonialsSection } from "@/components/sections/testimonials-section";
import { Star, ThumbsUp, Award, Users } from "lucide-react";
import { companyInfo } from "@/lib/config";

export default function AvisClientsPage() {
  const stats = [
    { icon: Star, value: "4.9/5", label: "Note moyenne" },
    { icon: ThumbsUp, value: `${companyInfo.stats.satisfactionRate}%`, label: "Clients satisfaits" },
    { icon: Award, value: "500+", label: "Avis positifs" },
    { icon: Users, value: "2000+", label: "Clients servis" },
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
            <h1 className="text-5xl md:text-6xl font-bold text-white mb-6">
              Avis de nos clients
            </h1>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed">
              La satisfaction de nos clients est notre priorité. Découvrez leurs témoignages.
            </p>
          </motion.div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-20 max-w-5xl mx-auto">
            {stats.map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: index * 0.1, duration: 0.6 }}
                whileHover={{ scale: 1.05, y: -5 }}
                className="bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-sm border border-white/20 rounded-2xl p-8 text-center"
              >
                <motion.div
                  whileHover={{ rotate: 360 }}
                  transition={{ duration: 0.6 }}
                  className="inline-flex items-center justify-center w-14 h-14 bg-gradient-to-br from-violet-500 to-blue-500 rounded-full mb-4"
                >
                  <stat.icon className="w-7 h-7 text-white" />
                </motion.div>
                <div className="text-3xl font-bold text-white mb-2">{stat.value}</div>
                <p className="text-gray-300 text-sm">{stat.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <TestimonialsSection />

      <section className="py-24 px-4 bg-slate-800">
        <div className="container mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="max-w-4xl mx-auto text-center"
          >
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
              Rejoignez nos clients satisfaits
            </h2>
            <p className="text-xl text-gray-300 mb-10 leading-relaxed">
              Des milliers de clients nous font confiance pour leurs pièces détachées.
              Découvrez pourquoi ils nous choisissent.
            </p>
            <div className="grid md:grid-cols-3 gap-6">
              {[
                { emoji: "⚡", text: "Rapidité de service" },
                { emoji: "💬", text: "Communication claire" },
                { emoji: "✅", text: "Qualité garantie" }
              ].map((item, index) => (
                <motion.div
                  key={index}
                  whileHover={{ scale: 1.05 }}
                  className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl p-6"
                >
                  <div className="text-4xl mb-3">{item.emoji}</div>
                  <p className="text-white font-semibold">{item.text}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      <Footer />
      <MobileBottomBar />
    </main>
  );
}
