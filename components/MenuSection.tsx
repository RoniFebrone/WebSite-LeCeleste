'use client';

import {useTranslations} from 'next-intl';
import {motion} from 'framer-motion';
import {useInView} from 'framer-motion';
import {useRef} from 'react';
import {ArrowRight, Moon, Star} from 'lucide-react';
import Link from 'next/link';
import {useLocale} from 'next-intl';

export default function MenuSection() {
  const t = useTranslations('menu');
  const locale = useLocale();
  const ref = useRef(null);
  const isInView = useInView(ref, {once: true, margin: '-100px'});

  const menuCategories = [
    {key: 'entrees', roman: 'I'},
    {key: 'mainCourses', roman: 'II'},
    {key: 'desserts', roman: 'III'},
    {key: 'wines', roman: 'IV'},
  ];

  return (
    <section id="menu" ref={ref} className="py-20 md:py-32 bg-cream text-navy">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{opacity: 0, y: 30}}
          animate={isInView ? {opacity: 1, y: 0} : {opacity: 0, y: 30}}
          transition={{duration: 0.8}}
          className="text-center mb-20"
        >
          <div className="flex items-center justify-center space-x-4 mb-4">
            <div className="h-px bg-gold flex-1 max-w-20" />
            <div className="flex items-center space-x-2 text-gold">
              <Moon className="w-4 h-4" />
              <Star className="w-3 h-3" fill="currentColor" />
            </div>
            <div className="h-px bg-gold flex-1 max-w-20" />
          </div>
          <p className="text-gold font-serif text-lg tracking-[0.2em] uppercase mb-3">{t('subtitle')}</p>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-serif font-bold">{t('title')}</h2>
        </motion.div>

        <div className="max-w-5xl mx-auto mb-16">
          <div className="grid md:grid-cols-2 gap-8 md:gap-12">
            {menuCategories.map((category, index) => (
              <motion.div
                key={category.key}
                initial={{opacity: 0, x: index % 2 === 0 ? -50 : 50}}
                animate={isInView ? {opacity: 1, x: 0} : {opacity: 0, x: index % 2 === 0 ? -50 : 50}}
                transition={{duration: 0.8, delay: index * 0.15}}
                className="group relative"
              >
                <div className="flex items-start space-x-6 pb-8 border-b border-navy/10 group-hover:border-gold/30 transition-colors">
                  <div className="flex-shrink-0">
                    <div className="w-16 h-16 flex items-center justify-center border border-gold/30 rounded-full group-hover:border-gold group-hover:bg-gold/5 transition-all">
                      <span className="text-2xl font-serif text-gold font-bold">{category.roman}</span>
                    </div>
                  </div>
                  <div className="flex-1 pt-2">
                    <h3 className="text-2xl md:text-3xl font-serif font-bold text-navy mb-2 group-hover:text-gold transition-colors">
                      {t(category.key)}
                    </h3>
                    <div className="h-px w-12 bg-gold/30 group-hover:bg-gold transition-colors" />
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        <motion.div
          initial={{opacity: 0, y: 20}}
          animate={isInView ? {opacity: 1, y: 0} : {opacity: 0, y: 20}}
          transition={{duration: 0.8, delay: 0.6}}
          className="text-center"
        >
          <Link
            href={`/${locale}/menu`}
            className="inline-flex items-center space-x-3 px-10 py-4 bg-navy text-cream font-serif font-semibold text-lg rounded-sm hover:bg-navy/90 transition-all transform hover:scale-105 border border-gold/20 hover:border-gold"
          >
            <span>{t('viewFullMenu')}</span>
            <ArrowRight className="w-5 h-5" />
          </Link>
        </motion.div>
      </div>
    </section>
  );
}

