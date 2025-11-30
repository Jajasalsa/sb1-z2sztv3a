"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Phone, Mail, MapPin } from "lucide-react";
import { companyInfo } from "@/lib/config";

export function Footer() {
  return (
    <footer className="bg-slate-950 border-t border-slate-800">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          <div>
            <h3 className="text-white font-bold text-lg mb-4">{companyInfo.name}</h3>
            <p className="text-gray-400 text-sm leading-relaxed">
              Entreprise familiale spécialisée dans la démolition automobile et la vente de pièces détachées depuis plus de {companyInfo.stats.yearsExperience} ans.
            </p>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-4">Navigation</h4>
            <ul className="space-y-2">
              <li>
                <Link href="/pieces-detachees" className="text-gray-400 hover:text-violet-400 transition-colors text-sm">
                  Pièces détachées
                </Link>
              </li>
              <li>
                <Link href="/comment-ca-fonctionne" className="text-gray-400 hover:text-violet-400 transition-colors text-sm">
                  Comment ça fonctionne
                </Link>
              </li>
              <li>
                <Link href="/devis-paiement" className="text-gray-400 hover:text-violet-400 transition-colors text-sm">
                  Devis & paiement
                </Link>
              </li>
              <li>
                <Link href="/avis-clients" className="text-gray-400 hover:text-violet-400 transition-colors text-sm">
                  Avis clients
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-4">Contact</h4>
            <ul className="space-y-3">
              <li className="flex items-center space-x-2 text-gray-400 text-sm">
                <Phone className="w-4 h-4 text-violet-400" />
                <a href={companyInfo.phoneLink} className="hover:text-violet-400 transition-colors">
                  {companyInfo.phoneFormatted}
                </a>
              </li>
              <li className="flex items-center space-x-2 text-gray-400 text-sm">
                <Mail className="w-4 h-4 text-violet-400" />
                <a href={`mailto:${companyInfo.email}`} className="hover:text-violet-400 transition-colors">
                  {companyInfo.email}
                </a>
              </li>
              <li className="flex items-start space-x-2 text-gray-400 text-sm">
                <MapPin className="w-4 h-4 text-violet-400 mt-1 flex-shrink-0" />
                <span>
                  {companyInfo.address.street}<br />
                  {companyInfo.address.postalCode} {companyInfo.address.city}
                </span>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-4">Horaires</h4>
            <ul className="space-y-2 text-gray-400 text-sm">
              <li>Lundi - Vendredi: 8h - 18h</li>
              <li>Samedi: 9h - 12h</li>
              <li>Dimanche: Fermé</li>
            </ul>
          </div>
        </div>

        <div className="border-t border-slate-800 pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-gray-400 text-sm mb-4 md:mb-0">
            © {new Date().getFullYear()} {companyInfo.name}. Tous droits réservés.
          </p>
          <div className="flex space-x-6">
            <Link href="/mentions-legales" className="text-gray-400 hover:text-violet-400 transition-colors text-sm">
              Mentions légales
            </Link>
            <Link href="/confidentialite" className="text-gray-400 hover:text-violet-400 transition-colors text-sm">
              Confidentialité
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
