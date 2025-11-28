'use client';

import {useTranslations} from 'next-intl';
import {motion} from 'framer-motion';
import {useInView} from 'framer-motion';
import {useRef, useState} from 'react';
import {Calendar, Clock, Users, Phone, Mail, MessageSquare} from 'lucide-react';

export default function Reservation() {
  const t = useTranslations('reservation');
  const tForm = useTranslations('reservation.form');
  const ref = useRef(null);
  const isInView = useInView(ref, {once: true, margin: '-100px'});
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    date: '',
    time: '',
    guests: '2',
    phone: '',
    specialRequests: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1500));
    
    setIsSubmitting(false);
    setSubmitStatus('success');
    setFormData({
      name: '',
      email: '',
      date: '',
      time: '',
      guests: '2',
      phone: '',
      specialRequests: '',
    });
    
    setTimeout(() => setSubmitStatus('idle'), 5000);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({...formData, [e.target.name]: e.target.value});
  };

  return (
    <section id="reservation" ref={ref} className="py-20 md:py-32 bg-navy">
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

        <div className="max-w-2xl mx-auto">
          <motion.form
            initial={{opacity: 0, y: 30}}
            animate={isInView ? {opacity: 1, y: 0} : {opacity: 0, y: 30}}
            transition={{duration: 0.8, delay: 0.2}}
            onSubmit={handleSubmit}
            className="bg-cream/5 border border-gold/20 rounded-lg p-8 space-y-6"
          >
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <label className="block text-gold font-semibold mb-2">{tForm('name')}</label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  placeholder={tForm('namePlaceholder')}
                  className="w-full px-4 py-3 bg-navy border border-gold/30 rounded-lg text-cream placeholder-cream/50 focus:outline-none focus:border-gold transition-colors"
                />
              </div>

              <div>
                <label className="block text-gold font-semibold mb-2">{tForm('email')}</label>
                <div className="relative">
                  <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gold/50 w-5 h-5" />
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    placeholder={tForm('emailPlaceholder')}
                    className="w-full pl-10 pr-4 py-3 bg-navy border border-gold/30 rounded-lg text-cream placeholder-cream/50 focus:outline-none focus:border-gold transition-colors"
                  />
                </div>
              </div>

              <div>
                <label className="block text-gold font-semibold mb-2">{tForm('date')}</label>
                <div className="relative">
                  <Calendar className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gold/50 w-5 h-5" />
                  <input
                    type="date"
                    name="date"
                    value={formData.date}
                    onChange={handleChange}
                    required
                    min={new Date().toISOString().split('T')[0]}
                    className="w-full pl-10 pr-4 py-3 bg-navy border border-gold/30 rounded-lg text-cream focus:outline-none focus:border-gold transition-colors"
                  />
                </div>
              </div>

              <div>
                <label className="block text-gold font-semibold mb-2">{tForm('time')}</label>
                <div className="relative">
                  <Clock className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gold/50 w-5 h-5" />
                  <input
                    type="time"
                    name="time"
                    value={formData.time}
                    onChange={handleChange}
                    required
                    className="w-full pl-10 pr-4 py-3 bg-navy border border-gold/30 rounded-lg text-cream focus:outline-none focus:border-gold transition-colors"
                  />
                </div>
              </div>

              <div>
                <label className="block text-gold font-semibold mb-2">{tForm('guests')}</label>
                <div className="relative">
                  <Users className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gold/50 w-5 h-5" />
                  <select
                    name="guests"
                    value={formData.guests}
                    onChange={handleChange}
                    required
                    className="w-full pl-10 pr-4 py-3 bg-navy border border-gold/30 rounded-lg text-cream focus:outline-none focus:border-gold transition-colors"
                  >
                    {[1, 2, 3, 4, 5, 6, 7, 8].map((num) => (
                      <option key={num} value={num} className="bg-navy">
                        {num}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-gold font-semibold mb-2">{tForm('phone')}</label>
                <div className="relative">
                  <Phone className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gold/50 w-5 h-5" />
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder={tForm('phonePlaceholder')}
                    className="w-full pl-10 pr-4 py-3 bg-navy border border-gold/30 rounded-lg text-cream placeholder-cream/50 focus:outline-none focus:border-gold transition-colors"
                  />
                </div>
              </div>
            </div>

            <div>
              <label className="block text-gold font-semibold mb-2">{tForm('specialRequests')}</label>
              <div className="relative">
                <MessageSquare className="absolute left-3 top-3 text-gold/50 w-5 h-5" />
                <textarea
                  name="specialRequests"
                  value={formData.specialRequests}
                  onChange={handleChange}
                  rows={4}
                  placeholder={tForm('specialRequestsPlaceholder')}
                  className="w-full pl-10 pr-4 py-3 bg-navy border border-gold/30 rounded-lg text-cream placeholder-cream/50 focus:outline-none focus:border-gold transition-colors resize-none"
                />
              </div>
            </div>

            {submitStatus === 'success' && (
              <motion.div
                initial={{opacity: 0, y: -10}}
                animate={{opacity: 1, y: 0}}
                className="p-4 bg-green-500/20 border border-green-500 rounded-lg text-green-400 text-center"
              >
                {t('success')}
              </motion.div>
            )}

            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full px-8 py-4 bg-gold text-navy font-semibold text-lg rounded-lg hover:bg-gold/90 transition-all transform hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none"
            >
              {isSubmitting ? 'Envoi...' : tForm('submit')}
            </button>
          </motion.form>
        </div>
      </div>
    </section>
  );
}

