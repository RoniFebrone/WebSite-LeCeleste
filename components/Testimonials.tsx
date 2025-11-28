'use client';

import {useTranslations} from 'next-intl';
import {motion} from 'framer-motion';
import {useInView} from 'framer-motion';
import {useRef, useState} from 'react';
import {Quote, ChevronLeft, ChevronRight} from 'lucide-react';

const testimonials = ['marie', 'antoine', 'elise', 'pierre'];

export default function Testimonials() {
  const t = useTranslations('testimonials');
  const tTestimonial = useTranslations('testimonial');
  const ref = useRef(null);
  const isInView = useInView(ref, {once: true, margin: '-100px'});
  const [currentIndex, setCurrentIndex] = useState(0);

  const nextTestimonial = () => {
    setCurrentIndex((prev) => (prev + 1) % testimonials.length);
  };

  const prevTestimonial = () => {
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  return (
    <section id="testimonials" ref={ref} className="py-20 md:py-32 bg-cream text-navy">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{opacity: 0, y: 30}}
          animate={isInView ? {opacity: 1, y: 0} : {opacity: 0, y: 30}}
          transition={{duration: 0.8}}
          className="text-center mb-16"
        >
          <p className="text-gold font-serif text-lg tracking-wider mb-2">{t('subtitle')}</p>
          <h2 className="text-4xl md:text-5xl font-serif font-bold">{t('title')}</h2>
        </motion.div>

        <div className="max-w-4xl mx-auto relative">
          <motion.div
            key={currentIndex}
            initial={{opacity: 0, x: 50}}
            animate={{opacity: 1, x: 0}}
            exit={{opacity: 0, x: -50}}
            transition={{duration: 0.5}}
            className="bg-navy text-cream p-8 md:p-12 rounded-lg border border-gold/20 relative"
          >
            <Quote className="w-12 h-12 text-gold/30 absolute top-4 left-4" />
            
            <div className="relative z-10 space-y-6">
              <p className="text-lg md:text-xl leading-relaxed italic text-cream/90">
                "{tTestimonial(`${testimonials[currentIndex]}.text`)}"
              </p>
              
              <div className="flex items-center space-x-4">
                <div className="w-16 h-16 rounded-full bg-gold/20 flex items-center justify-center text-2xl font-serif font-bold text-gold">
                  {tTestimonial(`${testimonials[currentIndex]}.name`).charAt(0)}
                </div>
                <div>
                  <p className="font-semibold text-gold text-lg">
                    {tTestimonial(`${testimonials[currentIndex]}.name`)}
                  </p>
                  <p className="text-cream/60 text-sm">Client fidèle</p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Navigation */}
          <div className="flex items-center justify-center space-x-4 mt-8">
            <button
              onClick={prevTestimonial}
              className="p-2 bg-navy text-gold rounded-full hover:bg-navy/80 transition-colors border border-gold/30"
              aria-label="Previous"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            
            <div className="flex space-x-2">
              {testimonials.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentIndex(index)}
                  className={`w-2 h-2 rounded-full transition-all ${
                    index === currentIndex ? 'bg-gold w-8' : 'bg-gold/30'
                  }`}
                  aria-label={`Go to testimonial ${index + 1}`}
                />
              ))}
            </div>

            <button
              onClick={nextTestimonial}
              className="p-2 bg-navy text-gold rounded-full hover:bg-navy/80 transition-colors border border-gold/30"
              aria-label="Next"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

