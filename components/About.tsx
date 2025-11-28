'use client';

import {useTranslations} from 'next-intl';
import {motion} from 'framer-motion';
import {Moon, Star, Award, Users, Calendar} from 'lucide-react';
import {useInView} from 'framer-motion';
import {useRef} from 'react';

export default function About() {
  const t = useTranslations('about');
  const ref = useRef(null);
  const isInView = useInView(ref, {once: true, margin: '-100px'});

  const stats = [
    {icon: Calendar, value: '1985', label: 'Anos de Tradição'},
    {icon: Award, value: '3', label: 'Estrelas Michelin'},
    {icon: Users, value: '50K+', label: 'Clientes Satisfeitos'},
  ];

  return (
    <section ref={ref} id="about" className="py-20 md:py-32 bg-navy text-cream relative overflow-hidden">
      {/* Decorative Background Elements */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-20 left-10">
          <Moon className="w-32 h-32 text-gold" />
        </div>
        <div className="absolute bottom-20 right-10">
          <Star className="w-24 h-24 text-gold" fill="currentColor" />
        </div>
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header */}
        <motion.div
          initial={{opacity: 0, y: 30}}
          animate={isInView ? {opacity: 1, y: 0} : {opacity: 0, y: 30}}
          transition={{duration: 0.8}}
          className="text-center mb-16"
        >
          <p className="text-gold font-serif text-lg tracking-wider mb-2">{t('subtitle')}</p>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-serif font-bold text-cream">{t('title')}</h2>
        </motion.div>

        {/* Content */}
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{opacity: 0, y: 30}}
            animate={isInView ? {opacity: 1, y: 0} : {opacity: 0, y: 30}}
            transition={{duration: 0.8, delay: 0.2}}
            className="space-y-6 text-center mb-16"
          >
            <p className="text-lg md:text-xl leading-relaxed text-cream/90">{t('description')}</p>
            <p className="text-base md:text-lg leading-relaxed text-cream/70">{t('story')}</p>
          </motion.div>

          {/* Stats Cards */}
          <div className="grid md:grid-cols-3 gap-6 md:gap-8">
            {stats.map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{opacity: 0, y: 50}}
                animate={isInView ? {opacity: 1, y: 0} : {opacity: 0, y: 50}}
                transition={{duration: 0.6, delay: 0.4 + index * 0.1}}
                className="bg-cream/5 border border-gold/20 rounded-lg p-8 text-center hover:bg-cream/10 hover:border-gold/40 transition-all group"
              >
                <div className="flex justify-center mb-4">
                  <div className="p-4 bg-gold/20 rounded-full group-hover:bg-gold/30 transition-colors">
                    <stat.icon className="w-8 h-8 text-gold" />
                  </div>
                </div>
                <motion.div
                  initial={{scale: 0}}
                  animate={isInView ? {scale: 1} : {scale: 0}}
                  transition={{duration: 0.5, delay: 0.6 + index * 0.1, type: 'spring'}}
                  className="text-4xl md:text-5xl font-serif font-bold text-gold mb-2"
                >
                  {stat.value}
                </motion.div>
                <p className="text-cream/80 text-sm md:text-base">{stat.label}</p>
              </motion.div>
            ))}
          </div>

          {/* Decorative Line */}
          <motion.div
            initial={{opacity: 0, scaleX: 0}}
            animate={isInView ? {opacity: 1, scaleX: 1} : {opacity: 0, scaleX: 0}}
            transition={{duration: 1, delay: 0.8}}
            className="flex items-center justify-center space-x-4 mt-16"
          >
            <div className="h-px bg-gold flex-1" />
            <div className="flex items-center space-x-2 text-gold">
              <Moon className="w-6 h-6" />
              <Star className="w-4 h-4" fill="currentColor" />
            </div>
            <div className="h-px bg-gold flex-1" />
          </motion.div>
        </div>
      </div>
    </section>
  );
}

