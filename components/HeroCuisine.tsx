'use client';

import {useTranslations} from 'next-intl';
import {motion} from 'framer-motion';
import {useInView} from 'framer-motion';
import {useRef} from 'react';
import {ArrowRight} from 'lucide-react';
import Link from 'next/link';
import {useLocale} from 'next-intl';

export default function HeroCuisine() {
  const t = useTranslations('hero');
  const locale = useLocale();
  const ref = useRef(null);
  const isInView = useInView(ref, {once: true, margin: '-50px'});

  return (
    <section ref={ref} className="py-20 md:py-28 bg-cream text-navy">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 gap-10 md:gap-16 items-center">
          {/* Image */}
          <motion.div
            initial={{opacity: 0, x: -50}}
            animate={isInView ? {opacity: 1, x: 0} : {opacity: 0, x: -50}}
            transition={{duration: 0.8}}
            className="order-2 md:order-1"
          >
            <div className="relative aspect-square md:aspect-[4/3] rounded-lg overflow-hidden shadow-xl">
              <div
                className="w-full h-full bg-contain bg-center bg-no-repeat"
                style={{
                  backgroundImage: "url('/prato.svg')",
                }}
              />
            </div>
          </motion.div>

          {/* Content */}
          <motion.div
            initial={{opacity: 0, x: 50}}
            animate={isInView ? {opacity: 1, x: 0} : {opacity: 0, x: 50}}
            transition={{duration: 0.8, delay: 0.2}}
            className="space-y-8 order-1 md:order-2 flex flex-col justify-center"
          >
            <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-serif font-bold text-navy leading-tight text-center md:text-left">
              {t('subtitle')}
            </h2>

            <div className="pt-2">
              <Link
                href={`/${locale}#menu`}
                className="inline-flex items-center space-x-2 px-8 py-3.5 bg-gold text-navy font-semibold text-base md:text-lg rounded-lg hover:bg-gold/90 transition-all transform hover:scale-105 shadow-md"
              >
                <span>{t('viewMenu')}</span>
                <ArrowRight className="w-4 h-4 md:w-5 md:h-5" />
              </Link>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

