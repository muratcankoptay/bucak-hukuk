'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { Scale, Phone, Mail, MapPin, Clock, ChevronRight, Facebook, Twitter, Linkedin, Instagram, ArrowUpRight, Heart } from 'lucide-react';

const footerLinks = {
  hizmetler: [
    { label: 'Ceza Hukuku', href: '/hizmetlerimiz#ceza' },
    { label: 'Ticaret Hukuku', href: '/hizmetlerimiz#ticaret' },
    { label: 'Aile Hukuku', href: '/hizmetlerimiz#aile' },
    { label: 'İş Hukuku', href: '/hizmetlerimiz#is' },
    { label: 'Gayrimenkul Hukuku', href: '/hizmetlerimiz#gayrimenkul' },
  ],
  hizli: [
    { label: 'Hakkımızda', href: '/hakkimizda' },
    { label: 'Makaleler', href: '/makaleler' },
    { label: 'SSS', href: '/sss' },
    { label: 'İletişim', href: '/iletisim' },
    { label: 'Gizlilik Politikası', href: '/gizlilik' },
  ],
};

const socialLinks = [
  { icon: Facebook, href: '#', label: 'Facebook' },
  { icon: Twitter, href: '#', label: 'Twitter' },
  { icon: Linkedin, href: '#', label: 'LinkedIn' },
  { icon: Instagram, href: '#', label: 'Instagram' },
];

export default function Footer() {
  return (
    <footer className="relative bg-[#030712] text-white overflow-hidden">
      {/* Decorative Top Border */}
      <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-[#d4af37] to-transparent" />
      
      {/* Background Elements */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-40 right-20 w-[500px] h-[500px] bg-[#d4af37]/5 rounded-full blur-[150px]" />
        <div className="absolute bottom-40 left-20 w-[400px] h-[400px] bg-[#d4af37]/3 rounded-full blur-[120px]" />
      </div>
      
      {/* CTA Section */}
      <div className="relative border-b border-white/10">
        <div className="max-w-7xl mx-auto px-6 py-20">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="relative bg-gradient-to-br from-[#0a0f1a] to-[#111827] rounded-3xl p-10 md:p-16 overflow-hidden"
          >
            {/* Inner Glow */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-1/2 bg-gradient-to-b from-[#d4af37]/10 to-transparent" />
            
            <div className="relative flex flex-col lg:flex-row items-center justify-between gap-10">
              <div className="text-center lg:text-left">
                <h3 className="text-3xl md:text-4xl font-bold mb-4" style={{ fontFamily: 'Playfair Display, serif' }}>
                  Hukuki Desteğe mi İhtiyacınız Var?
                </h3>
                <p className="text-white/60 text-lg max-w-xl">
                  Ücretsiz ön görüşme için hemen bizimle iletişime geçin. 
                  <span className="text-[#d4af37]"> 7/24 destek</span> hattımızla yanınızdayız.
                </p>
              </div>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link href="/iletisim" className="btn-gold whitespace-nowrap group">
                  Randevu Al
                  <ArrowUpRight className="w-5 h-5 ml-2 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                </Link>
                <a href="tel:+905551234567" className="btn-outline text-white border-white/30 hover:border-[#d4af37] hover:text-[#d4af37] whitespace-nowrap">
                  <Phone className="w-5 h-5 mr-2" />
                  +90 555 123 45 67
                </a>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Main Footer Content */}
      <div className="relative max-w-7xl mx-auto px-6 py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8">
          {/* Brand Column */}
          <div className="lg:col-span-1">
            <Link href="/" className="flex items-center gap-4 mb-8 group">
              <motion.div 
                whileHover={{ scale: 1.05, rotate: -5 }}
                className="w-14 h-14 bg-gradient-to-br from-[#d4af37] via-[#f0d77a] to-[#d4af37] rounded-xl flex items-center justify-center shadow-lg shadow-[#d4af37]/20"
              >
                <Scale className="w-8 h-8 text-[#030712]" />
              </motion.div>
              <div className="flex flex-col">
                <span className="text-xl font-bold tracking-tight" style={{ fontFamily: 'Playfair Display, serif' }}>
                  BUÇAK HUKUK
                </span>
                <span className="text-[10px] text-[#d4af37] font-semibold tracking-[0.2em] uppercase">
                  Hukuk Bürosu
                </span>
              </div>
            </Link>
            <p className="text-white/50 mb-8 leading-relaxed">
              Av. Mehmet Burak Buçak önderliğinde, müvekkillerimize en yüksek standartlarda 
              hukuki danışmanlık ve avukatlık hizmeti sunuyoruz.
            </p>
            <div className="flex gap-3">
              {socialLinks.map((social, index) => (
                <motion.a
                  key={index}
                  href={social.href}
                  whileHover={{ scale: 1.1, y: -3 }}
                  className="w-11 h-11 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center hover:bg-[#d4af37] hover:border-[#d4af37] hover:text-[#030712] transition-all duration-300 group"
                  aria-label={social.label}
                >
                  <social.icon size={18} />
                </motion.a>
              ))}
            </div>
          </div>

          {/* Services Column */}
          <div>
            <h4 className="text-lg font-bold mb-8 flex items-center gap-3">
              <span className="w-10 h-1 bg-gradient-to-r from-[#d4af37] to-[#f0d77a] rounded-full"></span>
              Hizmetlerimiz
            </h4>
            <ul className="space-y-4">
              {footerLinks.hizmetler.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-white/50 hover:text-[#d4af37] transition-colors flex items-center gap-2 group"
                  >
                    <ChevronRight size={14} className="text-[#d4af37]/50 group-hover:text-[#d4af37] group-hover:translate-x-1 transition-all" />
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Quick Links Column */}
          <div>
            <h4 className="text-lg font-bold mb-8 flex items-center gap-3">
              <span className="w-10 h-1 bg-gradient-to-r from-[#d4af37] to-[#f0d77a] rounded-full"></span>
              Hızlı Erişim
            </h4>
            <ul className="space-y-4">
              {footerLinks.hizli.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-white/50 hover:text-[#d4af37] transition-colors flex items-center gap-2 group"
                  >
                    <ChevronRight size={14} className="text-[#d4af37]/50 group-hover:text-[#d4af37] group-hover:translate-x-1 transition-all" />
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Column */}
          <div>
            <h4 className="text-lg font-bold mb-8 flex items-center gap-3">
              <span className="w-10 h-1 bg-gradient-to-r from-[#d4af37] to-[#f0d77a] rounded-full"></span>
              İletişim
            </h4>
            <ul className="space-y-5">
              <li>
                <a href="tel:+905551234567" className="flex items-start gap-4 text-white/50 hover:text-white transition-colors group">
                  <div className="w-11 h-11 rounded-xl bg-[#d4af37]/10 flex items-center justify-center flex-shrink-0 group-hover:bg-[#d4af37]/20 transition-colors">
                    <Phone size={18} className="text-[#d4af37]" />
                  </div>
                  <div>
                    <div className="font-semibold text-white mb-0.5">+90 555 123 45 67</div>
                    <div className="text-sm">7/24 Acil Hukuki Destek</div>
                  </div>
                </a>
              </li>
              <li>
                <a href="mailto:info@bucakhukuk.com" className="flex items-start gap-4 text-white/50 hover:text-white transition-colors group">
                  <div className="w-11 h-11 rounded-xl bg-[#d4af37]/10 flex items-center justify-center flex-shrink-0 group-hover:bg-[#d4af37]/20 transition-colors">
                    <Mail size={18} className="text-[#d4af37]" />
                  </div>
                  <div>
                    <div className="font-semibold text-white mb-0.5">info@bucakhukuk.com</div>
                    <div className="text-sm">E-posta ile iletişim</div>
                  </div>
                </a>
              </li>
              <li>
                <div className="flex items-start gap-4 text-white/50">
                  <div className="w-11 h-11 rounded-xl bg-[#d4af37]/10 flex items-center justify-center flex-shrink-0">
                    <MapPin size={18} className="text-[#d4af37]" />
                  </div>
                  <div>
                    <div className="font-semibold text-white mb-0.5">Adres</div>
                    <div className="text-sm">Merkez Mah. Adalet Cad. No:123<br />Kat:5 Daire:10, İstanbul</div>
                  </div>
                </div>
              </li>
              <li>
                <div className="flex items-start gap-4 text-white/50">
                  <div className="w-11 h-11 rounded-xl bg-[#d4af37]/10 flex items-center justify-center flex-shrink-0">
                    <Clock size={18} className="text-[#d4af37]" />
                  </div>
                  <div>
                    <div className="font-semibold text-white mb-0.5">Çalışma Saatleri</div>
                    <div className="text-sm">Pzt - Cum: 09:00 - 18:00<br />Cmt: 10:00 - 14:00</div>
                  </div>
                </div>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="relative border-t border-white/10">
        <div className="max-w-7xl mx-auto px-6 py-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <p className="text-white/40 text-sm text-center md:text-left">
              © {new Date().getFullYear()} Buçak Hukuk Bürosu. Tüm hakları saklıdır.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-6 text-sm text-white/40">
              <Link href="/gizlilik" className="hover:text-[#d4af37] transition-colors">
                Gizlilik Politikası
              </Link>
              <Link href="/kvkk" className="hover:text-[#d4af37] transition-colors">
                KVKK Aydınlatma
              </Link>
              <Link href="/cerez" className="hover:text-[#d4af37] transition-colors">
                Çerez Politikası
              </Link>
            </div>
            <p className="text-white/30 text-sm flex items-center gap-1">
              Made with <Heart size={14} className="text-[#d4af37]" /> in Turkey
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
