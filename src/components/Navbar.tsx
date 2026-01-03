'use client';

import { useState, useEffect, useRef, useCallback, memo } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Phone, Mail, Scale, ChevronDown, Calculator, Car, Briefcase, Gavel, TrendingDown, User, Clock, MapPin } from 'lucide-react';

const hesaplamaLinks = [
  { href: '/hesaplama-araclari', label: 'Tüm Araçlar', icon: Calculator },
  { href: '/hesaplama-araclari/infaz-yatar', label: 'İnfaz Yatar Hesaplama', icon: Gavel },
  { href: '/hesaplama-araclari/trafik-kazasi', label: 'Trafik Kazası Tazminat', icon: Car },
  { href: '/hesaplama-araclari/iscilik-alacaklari', label: 'İşçilik Alacakları', icon: Briefcase },
  { href: '/hesaplama-araclari/arac-deger-kaybi', label: 'Araç Değer Kaybı', icon: TrendingDown },
  { href: '/muvekkil-paneli', label: 'Müvekkil Paneli', icon: User },
];

const navLinks = [
  { href: '/', label: 'Ana Sayfa' },
  { href: '/hakkimizda', label: 'Hakkımızda' },
  { href: '/hizmetlerimiz', label: 'Hizmetler' },
  { href: '/ekibimiz', label: 'Ekibimiz' },
  { href: '/makaleler', label: 'Makaleler' },
  { href: '/iletisim', label: 'İletişim' },
];

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isHesaplamaOpen, setIsHesaplamaOpen] = useState(false);
  const [isMobileHesaplamaOpen, setIsMobileHesaplamaOpen] = useState(false);
  const hesaplamaRef = useRef<HTMLDivElement>(null);

  // Optimized scroll handler with throttle
  useEffect(() => {
    let ticking = false;
    const handleScroll = () => {
      if (!ticking) {
        requestAnimationFrame(() => {
          setIsScrolled(window.scrollY > 20);
          ticking = false;
        });
        ticking = true;
      }
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (hesaplamaRef.current && !hesaplamaRef.current.contains(event.target as Node)) {
        setIsHesaplamaOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // Memoized toggle functions
  const toggleMobileMenu = useCallback(() => setIsMobileMenuOpen(prev => !prev), []);
  const closeMobileMenu = useCallback(() => setIsMobileMenuOpen(false), []);

  return (
    <>
      {/* Premium Top Bar */}
      <div className="hidden lg:block bg-[#030712] border-b border-[#d4af37]/10">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex justify-between items-center h-12">
            <div className="flex items-center gap-8">
              <a href="tel:+905557269903" className="flex items-center gap-2 text-white/70 hover:text-[#d4af37] transition-colors text-sm group">
                <div className="w-8 h-8 rounded-lg bg-[#d4af37]/10 flex items-center justify-center group-hover:bg-[#d4af37]/20 transition-colors">
                  <Phone size={14} className="text-[#d4af37]" />
                </div>
                <span className="font-medium">+90 555 123 45 67</span>
              </a>
              <a href="mailto:info@bucakhukuk.com" className="flex items-center gap-2 text-white/70 hover:text-[#d4af37] transition-all duration-300 text-sm group">
                <div className="w-8 h-8 rounded-lg bg-[#d4af37]/10 flex items-center justify-center group-hover:bg-[#d4af37]/20 transition-colors">
                  <Mail size={14} className="text-[#d4af37]" />
                </div>
                <span className="font-medium">info@bucakhukuk.com</span>
              </a>
            </div>
            <div className="flex items-center gap-6">
              <div className="flex items-center gap-2 text-white/50 text-sm">
                <Clock size={14} className="text-[#d4af37]" />
                <span>Pzt - Cum: 09:00 - 18:00</span>
              </div>
              <div className="flex items-center gap-2 text-white/50 text-sm">
                <MapPin size={14} className="text-[#d4af37]" />
                <span>İstanbul, Türkiye</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Navbar */}
      <motion.nav
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        className={`sticky top-0 z-50 transition-all duration-500 ${
          isScrolled
            ? 'bg-white/95 backdrop-blur-xl shadow-xl shadow-black/5 border-b border-[#d4af37]/10'
            : 'bg-white border-b border-gray-100'
        }`}
      >
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex items-center justify-between h-20">
            {/* Logo */}
            <Link href="/" className="flex items-center gap-4 group">
              <div className="relative">
                {/* Glow Effect */}
                <div className="absolute inset-0 bg-[#d4af37] blur-xl opacity-0 group-hover:opacity-30 transition-opacity duration-500" />
                <motion.div 
                  whileHover={{ scale: 1.05, rotate: -5 }}
                  className="relative w-14 h-14 bg-gradient-to-br from-[#d4af37] via-[#f0d77a] to-[#d4af37] rounded-xl flex items-center justify-center shadow-lg shadow-[#d4af37]/20"
                >
                  <Scale className="w-8 h-8 text-[#030712]" />
                </motion.div>
                {/* Badge */}
                <div className="absolute -bottom-1 -right-1 w-5 h-5 bg-[#030712] rounded-full flex items-center justify-center border-2 border-white">
                  <span className="text-[7px] font-bold text-[#d4af37]">BH</span>
                </div>
              </div>
              <div className="flex flex-col">
                <span className="text-xl font-bold text-[#030712] tracking-tight" style={{ fontFamily: 'Playfair Display, serif' }}>
                  BUÇAK HUKUK
                </span>
                <span className="text-[10px] text-[#d4af37] font-semibold tracking-[0.2em] uppercase">
                  Av. Mehmet Burak Buçak
                </span>
              </div>
            </Link>

            {/* Desktop Navigation */}
            <div className="hidden xl:flex items-center gap-1">
              {navLinks.slice(0, 4).map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="relative px-4 py-2 text-[#030712] text-sm font-medium hover:text-[#d4af37] transition-colors group"
                >
                  {link.label}
                  <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-0 h-0.5 bg-gradient-to-r from-[#d4af37] to-[#f0d77a] group-hover:w-full transition-all duration-300" />
                </Link>
              ))}
              
              {/* Hesaplama Dropdown */}
              <div className="relative" ref={hesaplamaRef}>
                <button
                  onClick={() => setIsHesaplamaOpen(!isHesaplamaOpen)}
                  className="relative px-4 py-2 text-[#030712] text-sm font-medium hover:text-[#d4af37] transition-colors flex items-center gap-1 group"
                >
                  Hesaplama
                  <ChevronDown 
                    className={`w-4 h-4 transition-transform duration-300 ${isHesaplamaOpen ? 'rotate-180' : ''}`} 
                  />
                  <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-0 h-0.5 bg-gradient-to-r from-[#d4af37] to-[#f0d77a] group-hover:w-full transition-all duration-300" />
                </button>
                
                <AnimatePresence>
                  {isHesaplamaOpen && (
                    <motion.div
                      initial={{ opacity: 0, y: 10, scale: 0.95 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: 10, scale: 0.95 }}
                      transition={{ duration: 0.2 }}
                      className="absolute top-full left-0 mt-2 w-72 bg-white rounded-2xl shadow-2xl border border-[#d4af37]/10 overflow-hidden"
                    >
                      <div className="p-2">
                        {hesaplamaLinks.map((item, index) => (
                          <Link
                            key={item.href}
                            href={item.href}
                            onClick={() => setIsHesaplamaOpen(false)}
                            className={`flex items-center gap-3 px-4 py-3 rounded-xl text-sm text-[#030712] hover:bg-[#d4af37]/10 hover:text-[#d4af37] transition-all duration-200 group ${
                              index === 0 ? 'bg-[#faf9f7] mb-2' : ''
                            }`}
                          >
                            <div className="w-10 h-10 rounded-lg bg-[#d4af37]/10 flex items-center justify-center group-hover:bg-[#d4af37] group-hover:text-[#030712] transition-colors">
                              <item.icon className="w-5 h-5 text-[#d4af37] group-hover:text-[#030712]" />
                            </div>
                            <span className="font-medium">{item.label}</span>
                          </Link>
                        ))}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
              
              {navLinks.slice(4).map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="relative px-4 py-2 text-[#030712] text-sm font-medium hover:text-[#d4af37] transition-colors group"
                >
                  {link.label}
                  <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-0 h-0.5 bg-gradient-to-r from-[#d4af37] to-[#f0d77a] group-hover:w-full transition-all duration-300" />
                </Link>
              ))}
            </div>

            {/* CTA Button */}
            <div className="hidden xl:flex items-center gap-4">
              <Link
                href="/iletisim"
                className="btn-gold text-sm px-6 py-3"
              >
                <Phone size={16} className="mr-2" />
                Randevu Al
              </Link>
            </div>

            {/* Mobile Menu Button */}
            <motion.button
              whileTap={{ scale: 0.95 }}
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="xl:hidden p-2 text-[#030712] hover:text-[#d4af37] transition-colors"
              aria-label="Menüyü aç/kapat"
            >
              {isMobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
            </motion.button>
          </div>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {isMobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="xl:hidden bg-white border-t border-gray-100 overflow-hidden"
            >
              <div className="px-6 py-6 space-y-2">
                {navLinks.slice(0, 4).map((link, index) => (
                  <motion.div
                    key={link.href}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.05 }}
                  >
                    <Link
                      href={link.href}
                      onClick={() => setIsMobileMenuOpen(false)}
                      className="block py-3 px-4 rounded-xl text-[#030712] font-medium hover:bg-[#d4af37]/10 hover:text-[#d4af37] transition-colors"
                    >
                      {link.label}
                    </Link>
                  </motion.div>
                ))}

                {/* Mobile Hesaplama Dropdown */}
                <motion.div
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.2 }}
                >
                  <button
                    onClick={() => setIsMobileHesaplamaOpen(!isMobileHesaplamaOpen)}
                    className="w-full flex items-center justify-between py-3 px-4 rounded-xl text-[#030712] font-medium hover:bg-[#d4af37]/10 hover:text-[#d4af37] transition-colors"
                  >
                    Hesaplama Araçları
                    <ChevronDown className={`w-5 h-5 transition-transform ${isMobileHesaplamaOpen ? 'rotate-180' : ''}`} />
                  </button>
                  
                  <AnimatePresence>
                    {isMobileHesaplamaOpen && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        className="overflow-hidden"
                      >
                        <div className="pl-4 py-2 space-y-1">
                          {hesaplamaLinks.map((item) => (
                            <Link
                              key={item.href}
                              href={item.href}
                              onClick={() => {
                                setIsMobileHesaplamaOpen(false);
                                setIsMobileMenuOpen(false);
                              }}
                              className="flex items-center gap-3 py-2 px-4 rounded-lg text-[#030712]/70 text-sm hover:text-[#d4af37] transition-colors"
                            >
                              <item.icon size={16} className="text-[#d4af37]" />
                              {item.label}
                            </Link>
                          ))}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>

                {navLinks.slice(4).map((link, index) => (
                  <motion.div
                    key={link.href}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.25 + index * 0.05 }}
                  >
                    <Link
                      href={link.href}
                      onClick={() => setIsMobileMenuOpen(false)}
                      className="block py-3 px-4 rounded-xl text-[#030712] font-medium hover:bg-[#d4af37]/10 hover:text-[#d4af37] transition-colors"
                    >
                      {link.label}
                    </Link>
                  </motion.div>
                ))}

                {/* Mobile CTA */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.35 }}
                  className="pt-4"
                >
                  <Link
                    href="/iletisim"
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="btn-gold w-full justify-center"
                  >
                    <Phone size={18} className="mr-2" />
                    Randevu Al
                  </Link>
                </motion.div>

                {/* Mobile Contact Info */}
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.4 }}
                  className="pt-6 border-t border-gray-100 space-y-3"
                >
                  <a href="tel:+905551234567" className="flex items-center gap-3 text-[#030712]/70 text-sm">
                    <div className="w-10 h-10 rounded-lg bg-[#d4af37]/10 flex items-center justify-center">
                      <Phone size={16} className="text-[#d4af37]" />
                    </div>
                    <span>+90 555 123 45 67</span>
                  </a>
                  <a href="mailto:info@bucakhukuk.com" className="flex items-center gap-3 text-[#030712]/70 text-sm">
                    <div className="w-10 h-10 rounded-lg bg-[#d4af37]/10 flex items-center justify-center">
                      <Mail size={16} className="text-[#d4af37]" />
                    </div>
                    <span>info@bucakhukuk.com</span>
                  </a>
                </motion.div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.nav>
    </>
  );
}
