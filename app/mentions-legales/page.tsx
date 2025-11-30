"use client";

import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { companyInfo } from "@/lib/config";

export default function MentionsLegalesPage() {
  return (
    <main className="min-h-screen bg-slate-900">
      <Header />

      <section className="pt-32 pb-24 px-4">
        <div className="container mx-auto max-w-4xl">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-8">
            Mentions légales
          </h1>

          <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-8 space-y-8 text-gray-300">
            <div>
              <h2 className="text-2xl font-bold text-white mb-4">Éditeur du site</h2>
              <p className="mb-2"><strong>Raison sociale :</strong> {companyInfo.name}</p>
              <p className="mb-2"><strong>Adresse :</strong> {companyInfo.address.street}, {companyInfo.address.postalCode} {companyInfo.address.city}</p>
              <p className="mb-2"><strong>Téléphone :</strong> {companyInfo.phoneFormatted}</p>
              <p className="mb-2"><strong>Email :</strong> {companyInfo.email}</p>
            </div>

            <div>
              <h2 className="text-2xl font-bold text-white mb-4">Hébergement</h2>
              <p>
                Ce site est hébergé par un prestataire conforme aux normes en vigueur.
              </p>
            </div>

            <div>
              <h2 className="text-2xl font-bold text-white mb-4">Propriété intellectuelle</h2>
              <p>
                L&apos;ensemble du contenu de ce site (textes, images, vidéos) est la propriété exclusive de {companyInfo.name}.
                Toute reproduction, même partielle, est interdite sans autorisation préalable.
              </p>
            </div>

            <div>
              <h2 className="text-2xl font-bold text-white mb-4">Données personnelles</h2>
              <p>
                Conformément à la loi Informatique et Libertés et au RGPD, vous disposez d&apos;un droit d&apos;accès,
                de rectification et de suppression des données vous concernant. Pour exercer ce droit,
                contactez-nous à {companyInfo.email}.
              </p>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
