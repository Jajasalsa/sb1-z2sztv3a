"use client";

import { motion, useInView, useMotionValue, useSpring } from "framer-motion";
import { Clock, Package, MessageCircle, ShieldCheck, Home, Award, Users } from "lucide-react";
import { useEffect, useRef } from "react";
import { companyInfo } from "@/lib/config";

function AnimatedNumber({ value, suffix = "" }: { value: number; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const motionValue = useMotionValue(0);
  const springValue = useSpring(motionValue, { duration: 2000 });
  const isInView = useInView(ref, { once: true });

  useEffect(() => {
    if (isInView) {
      motionValue.set(value);
    }
  }, [isInView, motionValue, value]);

  useEffect(() => {
    springValue.on("change", (latest) => {
      if (ref.current) {
        ref.current.textContent = Math.floor(latest).toLocaleString() + suffix;
      }
    });
  }, [springValue, suffix]);

  return <span ref={ref}>0{suffix}</span>;
}

export function SpeedReassuranceSection() {
  const stats = [
    {
      icon: Clock,
      value: companyInfo.stats.responseTime,
      suffix: " min",
      label: "Temps de réponse moyen",
      color: "from-violet-500 to-purple-500"
    },
    {
      icon: Package,
      value: companyInfo.stats.partsInStock,
      suffix: "+",
      label: "Pièces en stock",
      color: "from-blue-500 to-cyan-500"
    },
    {
      icon: Users,
      value: companyInfo.stats.satisfactionRate,
      suffix: "%",
      label: "Clients satisfaits",
      color: "from-green-500 to-emerald-500"
    },
    {
      icon: Home,
      value: companyInfo.stats.yearsExperience,
      suffix: " ans",
      label: "D'expertise familiale",
      color: "from-orange-500 to-red-500"
    }
  ];

  const reassuranceCards = [
    {
      icon: ShieldCheck,
      title: "Pièces contrôlées",
      desc: "Chaque pièce est testée et vérifiée avant expédition"
    },
    {
      icon: Award,
      title: "Garantie",
      desc: "Toutes nos pièces sont garanties pour votre tranquillité"
    },
    {
      icon: Home,
      title: "Entreprise locale",
      desc: "Une entreprise familiale ancrée dans la région depuis 30 ans"
    },
    {
      icon: MessageCircle,
      title: "Interlocuteur humain",
      desc: "Un conseiller dédié pour répondre à toutes vos questions"
    }
  ];

  return (
    <section className="py-24 bg-slate-900 relative overflow-hidden">
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-gradient-to-br from-violet-500/5 via-transparent to-blue-500/5" />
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
            Rapidité & Fiabilité
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Des chiffres qui parlent d'eux-mêmes
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-20">
          {stats.map((stat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
              whileHover={{ y: -10, scale: 1.05 }}
              className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-8 text-center hover:bg-white/10 hover:border-violet-500/50 transition-all duration-300"
            >
              <motion.div
                whileHover={{ rotate: 360 }}
                transition={{ duration: 0.6 }}
                className={`inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br ${stat.color} rounded-full mb-6`}
              >
                <stat.icon className="w-8 h-8 text-white" />
              </motion.div>
              <div className="text-4xl md:text-5xl font-bold text-white mb-3">
                <AnimatedNumber value={stat.value} suffix={stat.suffix} />
              </div>
              <p className="text-gray-300 font-medium">{stat.label}</p>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h3 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Votre tranquillité d'esprit
          </h3>
          <p className="text-lg text-gray-300">
            Des garanties solides pour un service de confiance
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-5xl mx-auto">
          {reassuranceCards.map((card, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
              whileHover={{ scale: 1.03 }}
              className="bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-sm border border-white/20 rounded-2xl p-8 hover:border-violet-500/50 transition-all duration-300"
            >
              <div className="flex items-start space-x-4">
                <motion.div
                  whileHover={{ rotate: 360 }}
                  transition={{ duration: 0.6 }}
                  className="flex-shrink-0 w-14 h-14 bg-gradient-to-br from-violet-500 to-blue-500 rounded-xl flex items-center justify-center"
                >
                  <card.icon className="w-7 h-7 text-white" />
                </motion.div>
                <div>
                  <h4 className="text-xl font-bold text-white mb-2">{card.title}</h4>
                  <p className="text-gray-300 leading-relaxed">{card.desc}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
