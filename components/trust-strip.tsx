"use client";

import { motion } from "framer-motion";
import { Home, ShieldCheck, Clock, Lock, MessageSquare } from "lucide-react";
import { trustBadges } from "@/data/flow-steps";

const iconMap: Record<string, any> = {
  home: Home,
  "shield-check": ShieldCheck,
  clock: Clock,
  lock: Lock,
  "message-square": MessageSquare,
};

export function TrustStrip() {
  return (
    <div className="bg-slate-800/50 backdrop-blur-sm border-y border-slate-700">
      <div className="container mx-auto px-4 py-4">
        <div className="flex flex-wrap items-center justify-center gap-6 md:gap-8">
          {trustBadges.map((badge, index) => {
            const Icon = iconMap[badge.icon];
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="flex items-center space-x-2 text-sm"
              >
                <motion.div
                  whileHover={{ scale: 1.2, rotate: 5 }}
                  className="text-violet-400"
                >
                  <Icon className="w-5 h-5" />
                </motion.div>
                <span className="text-gray-300 font-medium">{badge.text}</span>
              </motion.div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
