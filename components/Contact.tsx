'use client';

import {useTranslations} from 'next-intl';
import {motion} from 'framer-motion';
import {useInView} from 'framer-motion';
import {useRef} from 'react';
import {MapPin, Clock, Phone, Mail} from 'lucide-react';

export default function Contact() {
  const t = useTranslations('contact');
  const ref = useRef(null);
  const isInView = useInView(ref, {once: true, margin: '-100px'});

  const contactInfo = [
    {
      icon: MapPin,
      label: t('address'),
      value: t('addressValue'),
    },
    {
      icon: Clock,
      label: t('hours'),
      value: t('hoursValue'),
    },
    {
      icon: Phone,
      label: t('phone'),
      value: t('phoneValue'),
    },
    {
      icon: Mail,
      label: t('email'),
      value: t('emailValue'),
    },
  ];

  return (
    <section id="contact" ref={ref} className="py-20 md:py-32 bg-navy">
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

        <div className="grid md:grid-cols-2 gap-12">
          {/* Contact Info */}
          <motion.div
            initial={{opacity: 0, x: -50}}
            animate={isInView ? {opacity: 1, x: 0} : {opacity: 0, x: -50}}
            transition={{duration: 0.8}}
            className="space-y-6"
          >
            {contactInfo.map((info, index) => (
              <motion.div
                key={info.label}
                initial={{opacity: 0, y: 20}}
                animate={isInView ? {opacity: 1, y: 0} : {opacity: 0, y: 20}}
                transition={{duration: 0.6, delay: index * 0.1}}
                className="flex items-start space-x-4 p-6 bg-cream/5 border border-gold/20 rounded-lg hover:border-gold transition-colors"
              >
                <div className="p-3 bg-gold/20 rounded-lg">
                  <info.icon className="w-6 h-6 text-gold" />
                </div>
                <div className="flex-1">
                  <h3 className="text-gold font-semibold mb-2">{info.label}</h3>
                  <p className="text-cream/80 whitespace-pre-line">{info.value}</p>
                </div>
              </motion.div>
            ))}
          </motion.div>

          {/* Map */}
          <motion.div
            initial={{opacity: 0, x: 50}}
            animate={isInView ? {opacity: 1, x: 0} : {opacity: 0, x: 50}}
            transition={{duration: 0.8, delay: 0.2}}
            className="relative h-full min-h-[400px] rounded-lg overflow-hidden border border-gold/20"
          >
            <div className="absolute inset-0 bg-navy/50 flex items-center justify-center">
              <div className="text-center space-y-4">
                <MapPin className="w-16 h-16 text-gold mx-auto" />
                <p className="text-cream/80">Carte interactive</p>
                <p className="text-cream/60 text-sm">15 Rue de la Lune, 75002 Paris</p>
              </div>
            </div>
            {/* Placeholder for Google Maps embed */}
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2624.9916256937596!2d2.2922926156743895!3d48.85837007928746!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x47e66e2964e34e2d%3A0x8ddca9ee380ef7e0!2sTour%20Eiffel!5e0!3m2!1sfr!2sfr!4v1234567890123!5m2!1sfr!2sfr"
              width="100%"
              height="100%"
              style={{border: 0}}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="opacity-30"
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
}

