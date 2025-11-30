"use client";

import { motion } from "framer-motion";
import { Phone, FileText, MessageSquare } from "lucide-react";
import { companyInfo } from "@/lib/config";

export function MobileBottomBar() {
  const scrollToForm = () => {
    const formSection = document.getElementById("contact-form");
    if (formSection) {
      formSection.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <motion.div
      initial={{ y: 100 }}
      animate={{ y: 0 }}
      transition={{ delay: 0.5, duration: 0.4 }}
      className="fixed bottom-0 left-0 right-0 z-50 bg-slate-900 border-t border-slate-700 lg:hidden shadow-2xl"
    >
      <div className="grid grid-cols-3 gap-2 p-3">
        <motion.a
          href={companyInfo.phoneLink}
          whileTap={{ scale: 0.95 }}
          className="flex flex-col items-center justify-center space-y-1 bg-violet-600 hover:bg-violet-700 rounded-lg p-3 transition-colors"
        >
          <Phone className="w-5 h-5 text-white" />
          <span className="text-xs font-semibold text-white">Appeler</span>
        </motion.a>

        <motion.button
          onClick={scrollToForm}
          whileTap={{ scale: 0.95 }}
          className="flex flex-col items-center justify-center space-y-1 bg-blue-600 hover:bg-blue-700 rounded-lg p-3 transition-colors"
        >
          <FileText className="w-5 h-5 text-white" />
          <span className="text-xs font-semibold text-white">Demande</span>
        </motion.button>

        <motion.a
          href={`sms:${companyInfo.phone}`}
          whileTap={{ scale: 0.95 }}
          className="flex flex-col items-center justify-center space-y-1 bg-green-600 hover:bg-green-700 rounded-lg p-3 transition-colors"
        >
          <MessageSquare className="w-5 h-5 text-white" />
          <span className="text-xs font-semibold text-white">SMS</span>
        </motion.a>
      </div>
    </motion.div>
  );
}
