'use client';

import Header from '@/components/Header';
import Footer from '@/components/Footer';
import {useTranslations} from 'next-intl';

export default function MenuPage() {
  const t = useTranslations('menu');
  
  return (
    <>
      <Header />
      <main className="pt-20 min-h-screen bg-cream text-navy">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="max-w-4xl mx-auto text-center space-y-8">
            <h1 className="text-5xl font-serif font-bold text-navy">{t('title')}</h1>
            <p className="text-lg text-navy/70">
              {t('subtitle')}
            </p>
            <div className="bg-navy text-cream p-12 rounded-lg border border-gold/20">
              <p className="text-cream/80 mb-6">
                Notre menu complet sera bientôt disponible. En attendant, n'hésitez pas à nous contacter pour plus d'informations.
              </p>
              <a
                href="#"
                className="inline-block px-8 py-4 bg-gold text-navy font-semibold rounded-lg hover:bg-gold/90 transition-colors"
              >
                {t('viewFullMenu')}
              </a>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}

