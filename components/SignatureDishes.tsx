'use client';

import {useTranslations} from 'next-intl';
import {motion} from 'framer-motion';
import {useInView} from 'framer-motion';
import {useRef} from 'react';

interface Dish {
  key: string;
  image: string;
}

const dishes: Dish[] = [
  {key: 'coqAuVin', image: '/dishes/coq-au-vin.jpg'},
  {key: 'bouillabaisse', image: '/dishes/bouillabaisse.jpg'},
  {key: 'magretCanard', image: '/dishes/magret-canard.jpg'},
  {key: 'ratatouille', image: '/dishes/ratatouille.jpg'},
  {key: 'beefBourguignon', image: '/dishes/beef-bourguignon.jpg'},
  {key: 'tarteTatin', image: '/dishes/tarte-tatin.jpg'},
];

export default function SignatureDishes() {
  const t = useTranslations('signature');
  const tDishes = useTranslations('dishes');
  const ref = useRef(null);
  const isInView = useInView(ref, {once: true, margin: '-100px'});

  return (
    <section id="signature" className="py-20 md:py-32 bg-navy">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{opacity: 0, y: 30}}
          animate={isInView ? {opacity: 1, y: 0} : {opacity: 0, y: 30}}
          transition={{duration: 0.8}}
          className="text-center mb-16"
        >
          <p className="text-gold font-serif text-lg tracking-wider mb-2">{t('subtitle')}</p>
          <h2 className="text-4xl md:text-5xl font-serif font-bold text-cream">{t('title')}</h2>
        </motion.div>

        <div ref={ref} className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {dishes.map((dish, index) => (
            <motion.div
              key={dish.key}
              initial={{opacity: 0, y: 50}}
              animate={isInView ? {opacity: 1, y: 0} : {opacity: 0, y: 50}}
              transition={{duration: 0.6, delay: index * 0.1}}
              className="group relative overflow-hidden rounded-lg bg-cream/5 border border-gold/20 hover:border-gold transition-all duration-300"
            >
              <div className="relative aspect-[4/3] overflow-hidden">
                <div
                  className="w-full h-full bg-cover bg-center transition-transform duration-500 group-hover:scale-110"
                  style={{
                    backgroundImage: `url('${dish.image}')`,
                  }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-navy via-transparent to-transparent opacity-60 group-hover:opacity-40 transition-opacity" />
              </div>
              
              <div className="p-6 space-y-3">
                <h3 className="text-2xl font-serif font-bold text-gold group-hover:text-gold/80 transition-colors">
                  {tDishes(`${dish.key}.name`)}
                </h3>
                <p className="text-cream/80 text-sm leading-relaxed">
                  {tDishes(`${dish.key}.description`)}
                </p>
              </div>

              {/* Hover Effect */}
              <div className="absolute inset-0 border-2 border-gold opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

