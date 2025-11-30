"use client";

import { motion } from "framer-motion";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { MobileBottomBar } from "@/components/mobile-bottom-bar";
import { ContactFormSection } from "@/components/sections/contact-form-section";

export default function ContactPage() {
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
            className="text-center mb-8"
          >
            <h1 className="text-5xl md:text-6xl font-bold text-white mb-6">
              Contactez-nous
            </h1>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed">
              Notre équipe est à votre disposition pour toutes vos demandes
            </p>
          </motion.div>
        </div>
      </section>

      <ContactFormSection />

      <Footer />
      <MobileBottomBar />
    </main>
  );
}
