import './globals.css';
import type { Metadata } from 'next';
import { Inter } from 'next/font/google';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'SAS AutoStop Démolition - Pièces détachées automobiles d\'occasion',
  description: 'Entreprise familiale spécialisée dans la démolition automobile et la vente de pièces détachées. Devis par SMS, paiement en ligne sécurisé, réponse ultra rapide.',
  keywords: 'pièces détachées, démolition automobile, casse auto, pièces occasion, devis SMS, paiement en ligne',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="fr">
      <body className={inter.className}>{children}</body>
    </html>
  );
}
