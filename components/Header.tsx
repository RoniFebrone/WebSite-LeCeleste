'use client';

import {useTranslations, useLocale} from 'next-intl';
import {useState, useEffect} from 'react';
import {usePathname, useRouter} from 'next/navigation';
import {Menu, X, Moon, Star} from 'lucide-react';
import {motion, AnimatePresence} from 'framer-motion';
import Link from 'next/link';

export default function Header() {
  const t = useTranslations('nav');
  const locale = useLocale();
  const router = useRouter();
  const pathname = usePathname();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [isHeaderVisible, setIsHeaderVisible] = useState(true);

  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY;
      setIsScrolled(scrollY > 20);
      // Esconde o header completo quando scrollar para baixo
      setIsHeaderVisible(scrollY < 100);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const changeLocale = (newLocale: string) => {
    const pathWithoutLocale = pathname.replace(`/${locale}`, '') || '/';
    router.push(`/${newLocale}${pathWithoutLocale}`);
  };

  const navItems = [
    {key: 'home', href: `/${locale}`},
    {key: 'menu', href: `/${locale}#menu`},
    {key: 'reservation', href: `/${locale}#reservation`},
    {key: 'contact', href: `/${locale}#contact`},
  ];

  return (
    <motion.header
      initial={{y: -100}}
      animate={{y: 0}}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? 'bg-navy shadow-lg' : 'bg-navy'
      }`}
    >
      {/* Decorative Stars - Only visible when header is full */}
      {isHeaderVisible && (
        <>
          <div className="absolute top-4 left-6 md:left-12 flex space-x-2 pointer-events-none">
            <Star className="w-3 h-3 text-gold/60" fill="currentColor" />
            <Star className="w-3 h-3 text-gold/60" fill="currentColor" />
            <Star className="w-3 h-3 text-gold/60" fill="currentColor" />
          </div>
        </>
      )}

      <div className={`container mx-auto px-4 sm:px-6 lg:px-8 transition-all duration-500 ${
        isHeaderVisible ? 'py-4 md:py-5' : 'py-2'
      }`}>
        {/* Logo - Centered - Hidden when scrolled */}
        <motion.div
          initial={false}
          animate={{
            opacity: isHeaderVisible ? 1 : 0,
            height: isHeaderVisible ? 'auto' : 0,
            marginBottom: isHeaderVisible ? '1rem' : 0,
          }}
          transition={{duration: 0.3}}
          className="flex justify-center overflow-hidden"
        >
          <Link href={`/${locale}`} className="flex flex-col items-center group">
            <div className="relative mb-1.5">
              <Moon className="w-9 h-9 md:w-11 md:h-11 text-gold" />
              <Star className="w-3 h-3 md:w-3.5 md:h-3.5 text-gold absolute -top-0.5 -right-0.5 md:-top-1 md:-right-1" fill="currentColor" />
            </div>
            <span className="text-xl md:text-2xl font-serif font-bold text-gold group-hover:text-gold/80 transition-colors">
              LE CÉLESTE
            </span>
          </Link>
        </motion.div>

        {/* Navigation - Centered - Always visible */}
        <nav className="hidden md:flex items-center justify-center space-x-6 lg:space-x-8">
          {navItems.map((item) => (
            <Link
              key={item.key}
              href={item.href}
              className="text-cream hover:text-gold transition-colors font-sans font-normal text-sm uppercase tracking-[0.15em]"
            >
              {t(item.key)}
            </Link>
          ))}
        </nav>

        {/* Separator Line - Hidden when scrolled */}
        <motion.div
          initial={false}
          animate={{
            opacity: isHeaderVisible ? 1 : 0,
            height: isHeaderVisible ? '1px' : 0,
            marginBottom: isHeaderVisible ? '1rem' : 0,
          }}
          transition={{duration: 0.3}}
          className="hidden md:block w-full max-w-4xl mx-auto bg-cream/20 overflow-hidden"
        />

        {/* Mobile Menu Button */}
        <div className="md:hidden flex justify-center">
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="text-cream hover:text-gold transition-colors"
            aria-label="Menu"
          >
            {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Language Selector & CTA - Top Right (Desktop Only) - Hidden when scrolled */}
        <motion.div
          initial={false}
          animate={{
            opacity: isHeaderVisible ? 1 : 0,
            pointerEvents: isHeaderVisible ? 'auto' : 'none',
          }}
          transition={{duration: 0.3}}
          className="hidden lg:flex items-center justify-end space-x-4 absolute top-6 right-8"
        >
          <div className="flex items-center space-x-1 border border-gold/30 rounded-lg p-0.5">
            {['fr', 'en', 'pt-BR'].map((loc) => (
              <button
                key={loc}
                onClick={() => changeLocale(loc)}
                className={`px-2.5 py-1 text-xs rounded transition-colors ${
                  locale === loc
                    ? 'bg-gold text-navy font-semibold'
                    : 'text-cream hover:text-gold'
                }`}
              >
                {loc === 'fr' ? 'FR' : loc === 'en' ? 'EN' : 'PT'}
              </button>
            ))}
          </div>
          <Link
            href={`/${locale}#reservation`}
            className="px-5 py-2 bg-gold text-navy font-semibold text-sm rounded-lg hover:bg-gold/90 transition-colors"
          >
            {t('bookTable')}
          </Link>
        </motion.div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{opacity: 0, height: 0}}
            animate={{opacity: 1, height: 'auto'}}
            exit={{opacity: 0, height: 0}}
            className="md:hidden bg-navy/98 backdrop-blur-md border-t border-cream/20"
          >
            <div className="container mx-auto px-4 py-6 space-y-4">
              <div className="flex flex-col items-center space-y-3">
                {navItems.map((item) => (
                  <Link
                    key={item.key}
                    href={item.href}
                    onClick={() => setIsMenuOpen(false)}
                    className="text-cream hover:text-gold transition-colors font-sans font-normal text-sm uppercase tracking-[0.15em]"
                  >
                    {t(item.key)}
                  </Link>
                ))}
              </div>
              <div className="pt-4 border-t border-cream/20">
                <div className="flex items-center justify-center space-x-2 mb-4">
                  {['fr', 'en', 'pt-BR'].map((loc) => (
                    <button
                      key={loc}
                      onClick={() => {
                        changeLocale(loc);
                        setIsMenuOpen(false);
                      }}
                      className={`px-3 py-1 text-sm rounded transition-colors ${
                        locale === loc
                          ? 'bg-gold text-navy font-semibold'
                          : 'text-cream hover:text-gold border border-gold/30'
                      }`}
                    >
                      {loc === 'fr' ? 'FR' : loc === 'en' ? 'EN' : 'PT'}
                    </button>
                  ))}
                </div>
                <Link
                  href={`/${locale}#reservation`}
                  onClick={() => setIsMenuOpen(false)}
                  className="block w-full text-center px-6 py-2 bg-gold text-navy font-semibold rounded-lg hover:bg-gold/90 transition-colors"
                >
                  {t('bookTable')}
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}

