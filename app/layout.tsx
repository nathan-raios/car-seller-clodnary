import type { Metadata } from 'next';
import { Montserrat, Playfair_Display } from 'next/font/google';
import { AuthProvider } from '@/context/AuthContext';
import { FavoritesProvider } from '@/context/FavoritesContext';
import { Toaster } from 'react-hot-toast';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import './globals.css';

const montserrat = Montserrat({
  subsets: ['latin'],
  variable: '--font-montserrat',
  display: 'swap',
});

const playfair = Playfair_Display({
  subsets: ['latin'],
  variable: '--font-playfair',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'AutoPrestige - Véhicules Premium Neufs et Occasion',
  description:
    'Découvrez notre sélection exclusive de véhicules premium neufs et d\'occasion. Mercedes, BMW, Audi, Porsche et plus encore. Service personnalisé et garantie AutoPrestige.',
  keywords:
    'voiture, occasion, neuf, premium, luxe, Mercedes, BMW, Audi, Porsche, Tesla, AutoPrestige',
  authors: [{ name: 'AutoPrestige' }],
  creator: 'AutoPrestige',
  publisher: 'AutoPrestige',
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  openGraph: {
    title: 'AutoPrestige - Véhicules Premium',
    description: 'Votre partenaire de confiance pour l\'achat de véhicules premium',
    url: 'https://autoprestige.fr',
    siteName: 'AutoPrestige',
    locale: 'fr_FR',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'AutoPrestige - Véhicules Premium',
    description: 'Votre partenaire de confiance pour l\'achat de véhicules premium',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="fr" className={`${montserrat.variable} ${playfair.variable}`}>
      <body className="min-h-screen bg-dark-950 text-white antialiased">
        <AuthProvider>
          <FavoritesProvider>
            <Header />
            <main className="min-h-screen pt-20">{children}</main>
            <Footer />
            <Toaster
              position="top-right"
              toastOptions={{
                duration: 3000,
                className: 'toast-custom',
                success: {
                  iconTheme: {
                    primary: '#10b981',
                    secondary: 'white',
                  },
                },
                error: {
                  iconTheme: {
                    primary: '#ef4444',
                    secondary: 'white',
                  },
                },
              }}
            />
          </FavoritesProvider>
        </AuthProvider>
      </body>
    </html>
  );
}