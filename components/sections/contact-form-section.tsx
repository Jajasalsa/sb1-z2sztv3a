"use client";

import { motion } from "framer-motion";
import { Phone, Mail, MapPin, Clock, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { companyInfo } from "@/lib/config";
import { useState } from "react";

export function ContactFormSection() {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    immatriculation: "",
    piece: ""
  });
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const response = await fetch("/api/request", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData)
      });

      if (response.ok) {
        setSuccess(true);
        setFormData({ name: "", phone: "", immatriculation: "", piece: "" });
        setTimeout(() => setSuccess(false), 5000);
      }
    } catch (error) {
      console.error("Error:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <section id="contact-form" className="py-24 bg-slate-900 relative overflow-hidden">
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-gradient-to-br from-violet-500/10 via-transparent to-blue-500/10" />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Besoin d'une pièce ?
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Appelez-nous ou faites votre demande, on s'occupe du reste
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <div className="bg-gradient-to-br from-violet-600 to-blue-600 rounded-3xl p-8 md:p-10 h-full">
              <h3 className="text-3xl font-bold text-white mb-6">
                Contactez-nous directement
              </h3>
              <p className="text-white/90 text-lg mb-8 leading-relaxed">
                Notre équipe est à votre disposition pour répondre à toutes vos questions et vous aider à trouver la pièce qu'il vous faut.
              </p>

              <div className="space-y-6">
                <motion.a
                  href={companyInfo.phoneLink}
                  whileHover={{ scale: 1.05, x: 10 }}
                  className="flex items-center space-x-4 bg-white/10 backdrop-blur-sm rounded-xl p-4 hover:bg-white/20 transition-all"
                >
                  <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center flex-shrink-0">
                    <Phone className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <p className="text-white/70 text-sm">Téléphone</p>
                    <p className="text-white font-bold text-lg">{companyInfo.phoneFormatted}</p>
                  </div>
                </motion.a>

                <motion.a
                  href={`mailto:${companyInfo.email}`}
                  whileHover={{ scale: 1.05, x: 10 }}
                  className="flex items-center space-x-4 bg-white/10 backdrop-blur-sm rounded-xl p-4 hover:bg-white/20 transition-all"
                >
                  <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center flex-shrink-0">
                    <Mail className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <p className="text-white/70 text-sm">Email</p>
                    <p className="text-white font-bold">{companyInfo.email}</p>
                  </div>
                </motion.a>

                <div className="flex items-center space-x-4 bg-white/10 backdrop-blur-sm rounded-xl p-4">
                  <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center flex-shrink-0">
                    <MapPin className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <p className="text-white/70 text-sm">Adresse</p>
                    <p className="text-white font-bold">{companyInfo.address.street}</p>
                    <p className="text-white">{companyInfo.address.postalCode} {companyInfo.address.city}</p>
                  </div>
                </div>

                <div className="flex items-center space-x-4 bg-white/10 backdrop-blur-sm rounded-xl p-4">
                  <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center flex-shrink-0">
                    <Clock className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <p className="text-white/70 text-sm">Horaires</p>
                    <p className="text-white font-bold">Lun-Ven: 8h-18h</p>
                    <p className="text-white">Sam: 9h-12h</p>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-3xl p-8 md:p-10">
              {success ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="text-center py-12"
                >
                  <div className="w-20 h-20 bg-green-500 rounded-full flex items-center justify-center mx-auto mb-6">
                    <svg className="w-10 h-10 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <h3 className="text-2xl font-bold text-white mb-4">Demande envoyée !</h3>
                  <p className="text-gray-300 text-lg mb-4">
                    Vous allez recevoir votre lien de devis par SMS dans quelques instants.
                  </p>
                  <p className="text-violet-400 font-semibold">
                    Temps de réponse moyen : {companyInfo.stats.responseTime} minutes
                  </p>
                </motion.div>
              ) : (
                <>
                  <h3 className="text-2xl font-bold text-white mb-2">
                    Demande rapide
                  </h3>
                  <p className="text-gray-400 mb-6">
                    Remplissez le formulaire et recevez votre devis par SMS
                  </p>

                  <div className="flex items-center justify-between mb-6 p-4 bg-violet-500/10 border border-violet-500/30 rounded-lg">
                    <span className="text-violet-300 text-sm font-semibold">⏱️ Temps estimé : 30 secondes</span>
                    <span className="text-green-300 text-sm font-semibold">🔒 Données confidentielles</span>
                  </div>

                  <form onSubmit={handleSubmit} className="space-y-5">
                    <div>
                      <label htmlFor="name" className="block text-white font-medium mb-2">
                        Votre nom
                      </label>
                      <Input
                        id="name"
                        name="name"
                        type="text"
                        required
                        value={formData.name}
                        onChange={handleChange}
                        className="bg-white/10 border-white/20 text-white placeholder:text-gray-400 focus:border-violet-500"
                        placeholder="Jean Dupont"
                      />
                    </div>

                    <div>
                      <label htmlFor="phone" className="block text-white font-medium mb-2">
                        Votre téléphone
                      </label>
                      <Input
                        id="phone"
                        name="phone"
                        type="tel"
                        required
                        value={formData.phone}
                        onChange={handleChange}
                        className="bg-white/10 border-white/20 text-white placeholder:text-gray-400 focus:border-violet-500"
                        placeholder="06 12 34 56 78"
                      />
                    </div>

                    <div>
                      <label htmlFor="immatriculation" className="block text-white font-medium mb-2">
                        Immatriculation du véhicule
                      </label>
                      <Input
                        id="immatriculation"
                        name="immatriculation"
                        type="text"
                        required
                        value={formData.immatriculation}
                        onChange={handleChange}
                        className="bg-white/10 border-white/20 text-white placeholder:text-gray-400 focus:border-violet-500"
                        placeholder="AB-123-CD"
                      />
                    </div>

                    <div>
                      <label htmlFor="piece" className="block text-white font-medium mb-2">
                        Pièce recherchée
                      </label>
                      <Textarea
                        id="piece"
                        name="piece"
                        required
                        value={formData.piece}
                        onChange={handleChange}
                        className="bg-white/10 border-white/20 text-white placeholder:text-gray-400 focus:border-violet-500 min-h-[100px]"
                        placeholder="Ex: Moteur 1.6 HDI, Rétroviseur droit, etc."
                      />
                    </div>

                    <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
                      <Button
                        type="submit"
                        disabled={loading}
                        className="w-full bg-gradient-to-r from-violet-600 to-blue-600 hover:from-violet-700 hover:to-blue-700 text-white font-bold text-lg py-6 rounded-xl transition-all duration-300 shadow-xl"
                      >
                        {loading ? (
                          <>
                            <Loader2 className="w-5 h-5 mr-2 animate-spin" />
                            Envoi en cours...
                          </>
                        ) : (
                          "📲 Recevoir mon devis par SMS"
                        )}
                      </Button>
                    </motion.div>
                  </form>
                </>
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
