'use client';

import { motion, useScroll, useTransform, useReducedMotion } from 'framer-motion';
import Link from 'next/link';
import { useRef, useMemo } from 'react';
import { ArrowRight, Shield, Award, Users, Phone } from 'lucide-react';

// Sabit parçacık pozisyonları - her render'da yeniden hesaplanmaz
const PARTICLE_POSITIONS = [
  { left: '10%', top: '20%', delay: 0, duration: 4 },
  { left: '25%', top: '40%', delay: 0.5, duration: 3.5 },
  { left: '40%', top: '15%', delay: 1, duration: 4.5 },
  { left: '55%', top: '60%', delay: 0.3, duration: 3.8 },
  { left: '70%', top: '30%', delay: 0.8, duration: 4.2 },
  { left: '85%', top: '50%', delay: 0.2, duration: 3.6 },
  { left: '15%', top: '70%', delay: 1.2, duration: 4.1 },
  { left: '60%', top: '80%', delay: 0.7, duration: 3.9 },
];

export default function HeroSection() {
  const containerRef = useRef(null);
  const prefersReducedMotion = useReducedMotion();
  
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"]
  });

  const y = useTransform(scrollYProgress, [0, 1], ['0%', '30%']);
  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);

  // Memoize particles to prevent re-renders
  const particles = useMemo(() => {
    if (prefersReducedMotion) return null;
    return PARTICLE_POSITIONS.map((particle, i) => (
      <motion.div
        key={i}
        className="absolute w-1 h-1 bg-[#d4af37]/40 rounded-full will-change-transform"
        style={{ left: particle.left, top: particle.top }}
        animate={{ y: [0, -20, 0], opacity: [0.3, 0.7, 0.3] }}
        transition={{
          duration: particle.duration,
          repeat: Infinity,
          delay: particle.delay,
          ease: "easeInOut",
        }}
      />
    ));
  }, [prefersReducedMotion]);

  return (
    <section ref={containerRef} className="relative min-h-screen flex items-center overflow-hidden bg-[#030712]">
      {/* Static Background */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_80%_at_50%_-20%,rgba(212,175,55,0.15),transparent)]" />
        
        {/* Simplified Orbs - CSS only, no JS animation */}
        <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-[#d4af37]/10 rounded-full blur-[100px] animate-pulse-slow" />
        <div className="absolute bottom-0 right-1/4 w-[600px] h-[600px] bg-[#d4af37]/5 rounded-full blur-[120px] animate-pulse-slow animation-delay-2000" />

        {/* Grid Pattern - Static */}
        <div 
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage: `linear-gradient(rgba(212,175,55,0.3) 1px, transparent 1px), linear-gradient(90deg, rgba(212,175,55,0.3) 1px, transparent 1px)`,
            backgroundSize: '100px 100px',
            maskImage: 'radial-gradient(ellipse at center, black 20%, transparent 70%)',
          }}
        />

        {/* Reduced Particles */}
        {particles}
      </div>

      <motion.div 
        style={prefersReducedMotion ? {} : { y, opacity }} 
        className="relative max-w-7xl mx-auto px-6 py-32 w-full"
      >
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left Content */}
          <div className="text-center lg:text-left">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              {/* Badge */}
              <div className="inline-flex items-center gap-2 bg-[#d4af37]/10 border border-[#d4af37]/20 rounded-full px-5 py-2.5 mb-8">
                <Shield className="w-4 h-4 text-[#d4af37]" />
                <span className="text-[#d4af37] text-sm font-medium">20+ Yıllık Tecrübe</span>
              </div>

              <h1 
                className="text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold text-white leading-[1.1] mb-8"
                style={{ fontFamily: 'Playfair Display, serif' }}
              >
                Hukuki Haklarınız{' '}
                <span className="relative">
                  <span className="text-gradient-gold">Güvende</span>
                </span>
              </h1>

              <p className="text-lg md:text-xl text-white/70 mb-10 max-w-xl mx-auto lg:mx-0 leading-relaxed">
                Av. Mehmet Burak Buçak ve deneyimli ekibiyle ceza, ticaret, aile ve iş hukuku alanlarında 
                <strong className="text-white"> profesyonel hukuki danışmanlık</strong> hizmeti.
              </p>

              {/* CTA Buttons */}
              <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start mb-12">
                <Link
                  href="/iletisim"
                  className="group relative px-8 py-4 bg-gradient-to-r from-[#d4af37] to-[#f0d77a] text-[#030712] rounded-full font-bold text-lg overflow-hidden transition-transform hover:scale-105"
                >
                  <span className="relative z-10 flex items-center justify-center gap-2">
                    Ücretsiz Danışmanlık
                    <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                  </span>
                </Link>

                <a
                  href="tel:+905557269903"
                  className="group flex items-center justify-center gap-3 px-8 py-4 border-2 border-white/20 text-white rounded-full font-semibold hover:border-[#d4af37] hover:text-[#d4af37] transition-colors"
                >
                  <Phone className="w-5 h-5" />
                  <span>Hemen Arayın</span>
                </a>
              </div>

              {/* Trust Stats */}
              <div className="grid grid-cols-3 gap-6">
                {[
                  { icon: Award, value: '500+', label: 'Başarılı Dava' },
                  { icon: Users, value: '1000+', label: 'Mutlu Müvekkil' },
                  { icon: Shield, value: '%98', label: 'Başarı Oranı' },
                ].map((stat, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.4, delay: 0.3 + index * 0.1 }}
                    className="text-center"
                  >
                    <stat.icon className="w-6 h-6 text-[#d4af37] mx-auto mb-2" />
                    <div className="text-2xl font-bold text-white">{stat.value}</div>
                    <div className="text-sm text-white/50">{stat.label}</div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>

          {/* Right Visual */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="hidden lg:block"
          >
            <div className="relative w-[450px] h-[450px] mx-auto">
              {/* Simple rotating ring - CSS animation */}
              <div className="absolute inset-0 rounded-full border border-[#d4af37]/20 animate-spin-slow" />
              <div className="absolute inset-8 rounded-full border border-dashed border-[#d4af37]/10 animate-spin-reverse" />
              
              {/* Center Content */}
              <div className="absolute inset-16 rounded-3xl bg-gradient-to-br from-[#0a0f1a] via-[#111827] to-[#0a0f1a] border border-[#d4af37]/20 shadow-2xl shadow-black/50 flex items-center justify-center overflow-hidden">
                <div className="absolute top-0 left-1/2 -translate-x-1/2 w-3/4 h-1/2 bg-[#d4af37]/10 blur-2xl" />
                
                <div className="relative text-center p-8">
                  <div className="w-24 h-24 mx-auto mb-6 bg-gradient-to-br from-[#d4af37] via-[#f0d77a] to-[#d4af37] rounded-2xl flex items-center justify-center shadow-lg shadow-[#d4af37]/30">
                    <span className="text-4xl">⚖️</span>
                  </div>
                  <h3 className="text-white text-xl font-bold mb-2" style={{ fontFamily: 'Playfair Display, serif' }}>
                    Buçak Hukuk
                  </h3>
                  <p className="text-[#d4af37] text-sm">Est. 2005</p>
                  <div className="mt-4 w-16 h-1 mx-auto bg-gradient-to-r from-transparent via-[#d4af37] to-transparent" />
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </motion.div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
      >
        <div className="flex flex-col items-center gap-2 text-white/40">
          <span className="text-xs tracking-widest uppercase">Keşfet</span>
          <div className="w-6 h-10 rounded-full border border-white/20 flex justify-center pt-2">
            <motion.div
              animate={{ y: [0, 12, 0] }}
              transition={{ duration: 1.5, repeat: Infinity }}
              className="w-1 h-2 bg-[#d4af37] rounded-full"
            />
          </div>
        </div>
      </motion.div>
    </section>
  );
}
