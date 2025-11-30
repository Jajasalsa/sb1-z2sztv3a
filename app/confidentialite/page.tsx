"use client";

import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { companyInfo } from "@/lib/config";

export default function ConfidentialitePage() {
  return (
    <main className="min-h-screen bg-slate-900">
      <Header />

      <section className="pt-32 pb-24 px-4">
        <div className="container mx-auto max-w-4xl">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-8">
            Politique de confidentialité
          </h1>

          <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-8 space-y-8 text-gray-300">
            <div>
              <h2 className="text-2xl font-bold text-white mb-4">Collecte des données</h2>
              <p>
                Nous collectons uniquement les données nécessaires au traitement de vos demandes :
                nom, téléphone, email, immatriculation du véhicule et description de la pièce recherchée.
              </p>
            </div>

            <div>
              <h2 className="text-2xl font-bold text-white mb-4">Utilisation des données</h2>
              <p>
                Vos données sont utilisées exclusivement pour :
              </p>
              <ul className="list-disc list-inside mt-2 space-y-1">
                <li>Traiter vos demandes de devis</li>
                <li>Vous contacter concernant votre demande</li>
                <li>Améliorer nos services</li>
              </ul>
            </div>

            <div>
              <h2 className="text-2xl font-bold text-white mb-4">Protection des données</h2>
              <p>
                Vos données sont stockées de manière sécurisée et ne sont jamais partagées avec des tiers
                sans votre consentement explicite. Elles sont conservées uniquement le temps nécessaire
                au traitement de votre demande.
              </p>
            </div>

            <div>
              <h2 className="text-2xl font-bold text-white mb-4">Vos droits</h2>
              <p>
                Conformément au RGPD, vous disposez des droits suivants :
              </p>
              <ul className="list-disc list-inside mt-2 space-y-1">
                <li>Droit d&apos;accès à vos données personnelles</li>
                <li>Droit de rectification de vos données</li>
                <li>Droit à l&apos;effacement de vos données</li>
                <li>Droit à la portabilité de vos données</li>
                <li>Droit d&apos;opposition au traitement</li>
              </ul>
              <p className="mt-4">
                Pour exercer ces droits, contactez-nous à {companyInfo.email}.
              </p>
            </div>

            <div>
              <h2 className="text-2xl font-bold text-white mb-4">Cookies</h2>
              <p>
                Ce site n&apos;utilise que des cookies techniques nécessaires à son bon fonctionnement.
                Aucun cookie de tracking ou publicitaire n&apos;est utilisé.
              </p>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
