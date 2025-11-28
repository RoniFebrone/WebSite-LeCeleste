'use client';

import {useTranslations} from 'next-intl';
import {Moon, Star, Facebook, Instagram, Twitter} from 'lucide-react';
import Link from 'next/link';
import {useLocale} from 'next-intl';

export default function Footer() {
  const t = useTranslations('nav');
  const tFooter = useTranslations('footer');
  const locale = useLocale();

  const navItems = [
    {key: 'home', href: `/${locale}`},
    {key: 'menu', href: `/${locale}#menu`},
    {key: 'reservation', href: `/${locale}#reservation`},
    {key: 'contact', href: `/${locale}#contact`},
  ];

  const socialLinks = [
    {icon: Facebook, href: '#', label: 'Facebook'},
    {icon: Instagram, href: '#', label: 'Instagram'},
    {icon: Twitter, href: '#', label: 'Twitter'},
  ];

  return (
    <footer className="bg-navy/95 border-t border-gold/20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid md:grid-cols-3 gap-8 mb-8">
          {/* Logo & Description */}
          <div className="space-y-4">
            <Link href={`/${locale}`} className="flex items-center space-x-2">
              <div className="relative">
                <Moon className="w-8 h-8 text-gold" />
                <Star className="w-3 h-3 text-gold absolute -top-1 -right-1" fill="currentColor" />
              </div>
              <span className="text-2xl font-serif font-bold text-gold">LE CÉLESTE</span>
            </Link>
            <p className="text-cream/70 text-sm leading-relaxed">
              Une expérience gastronomique inspirée par les étoiles. Depuis 1985, nous célébrons l'excellence de la cuisine française.
            </p>
          </div>

          {/* Navigation */}
          <div>
            <h3 className="text-gold font-semibold mb-4">Navigation</h3>
            <nav className="space-y-2">
              {navItems.map((item) => (
                <Link
                  key={item.key}
                  href={item.href}
                  className="block text-cream/70 hover:text-gold transition-colors text-sm"
                >
                  {t(item.key)}
                </Link>
              ))}
            </nav>
          </div>

          {/* Social Media */}
          <div>
            <h3 className="text-gold font-semibold mb-4">{tFooter('follow')}</h3>
            <div className="flex space-x-4">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2 bg-cream/5 border border-gold/20 rounded-lg text-gold hover:bg-gold hover:text-navy transition-colors"
                  aria-label={social.label}
                >
                  <social.icon className="w-5 h-5" />
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="border-t border-gold/20 pt-8 text-center">
          <p className="text-cream/60 text-sm">{tFooter('rights')}</p>
        </div>
      </div>
    </footer>
  );
}

