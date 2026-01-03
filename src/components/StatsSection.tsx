'use client';

import { motion, useInView, useReducedMotion } from 'framer-motion';
import { useRef, useState, useEffect, memo, useCallback } from 'react';
import { Scale, Users, Trophy, TrendingUp } from 'lucide-react';

const stats = [
  { icon: Scale, number: 6, suffix: '', label: 'Uzmanlık Alanı', description: 'Farklı hukuk dalı' },
  { icon: Users, number: 500, suffix: '+', label: 'Mutlu Müvekkil', description: 'Başarılı temsil' },
  { icon: Trophy, number: 15, suffix: '+', label: 'Yıllık Deneyim', description: 'Profesyonel hizmet' },
  { icon: TrendingUp, number: 98, suffix: '%', label: 'Başarı Oranı', description: 'Kazanılan davalar' },
];

// Memoized counter component
const AnimatedCounter = memo(function AnimatedCounter({ target, suffix }: { target: number; suffix: string }) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.3 });
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    if (!isInView) return;
    
    // Skip animation if user prefers reduced motion
    if (prefersReducedMotion) {
      setCount(target);
      return;
    }

    const duration = 1500; // Reduced from 2000
    const steps = 30; // Reduced from 60
    const stepValue = target / steps;
    let current = 0;
    
    const timer = setInterval(() => {
      current += stepValue;
      if (current >= target) {
        setCount(target);
        clearInterval(timer);
      } else {
        setCount(Math.floor(current));
      }
    }, duration / steps);

    return () => clearInterval(timer);
  }, [isInView, target, prefersReducedMotion]);

  return <span ref={ref}>{count}{suffix}</span>;
});

export default function StatsSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-50px', amount: 0.2 });

  return (
    <section ref={ref} className="relative py-24 overflow-hidden">
      {/* Background - CSS only, no JS animation */}
      <div className="absolute inset-0 bg-[#030712]">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(212,175,55,0.1)_0%,transparent_70%)]" />
        
        {/* Static Gradient Orbs with CSS animation */}
        <div className="absolute top-0 left-1/4 w-[400px] h-[400px] bg-[#d4af37]/10 rounded-full blur-[120px] animate-pulse-slow" />
        <div className="absolute bottom-0 right-1/4 w-[300px] h-[300px] bg-[#d4af37]/10 rounded-full blur-[100px] animate-pulse-slow animation-delay-2000" />
      </div>

      <div className="relative max-w-7xl mx-auto px-6">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4" style={{ fontFamily: 'Playfair Display, serif' }}>
            Rakamlarla <span className="text-gradient-gold">Buçak Hukuk</span>
          </h2>
          <p className="text-white/50 max-w-xl mx-auto">
            Güvenilir hizmet anlayışımızla müvekkillerimize değer katıyoruz
          </p>
        </motion.div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          {stats.map((stat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 40 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: index * 0.15 }}
              className="relative group"
            >
              <div className="relative text-center p-8 rounded-3xl bg-gradient-to-b from-white/[0.08] to-transparent border border-white/[0.08] hover:border-[#d4af37]/30 transition-all duration-500 overflow-hidden">
                {/* Hover Glow */}
                <div className="absolute inset-0 bg-gradient-to-b from-[#d4af37]/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                
                {/* Icon */}
                <motion.div 
                  whileHover={{ scale: 1.1, rotate: -10 }}
                  className="relative w-20 h-20 mx-auto mb-6 rounded-2xl bg-gradient-to-br from-[#d4af37]/20 to-[#d4af37]/5 border border-[#d4af37]/20 flex items-center justify-center group-hover:border-[#d4af37]/40 transition-colors"
                >
                  <stat.icon className="w-10 h-10 text-[#d4af37]" />
                </motion.div>
                
                {/* Number */}
                <div className="text-5xl md:text-6xl font-bold mb-3 bg-gradient-to-r from-[#d4af37] via-[#f0d77a] to-[#d4af37] bg-clip-text text-transparent" style={{ fontFamily: 'Playfair Display, serif' }}>
                  <AnimatedCounter target={stat.number} suffix={stat.suffix} />
                </div>
                
                {/* Label */}
                <h3 className="text-white font-semibold text-lg mb-1">{stat.label}</h3>
                <p className="text-white/40 text-sm">{stat.description}</p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Bottom Decorative Line */}
        <motion.div
          initial={{ scaleX: 0 }}
          animate={isInView ? { scaleX: 1 } : {}}
          transition={{ duration: 1, delay: 0.8 }}
          className="mt-16 h-px bg-gradient-to-r from-transparent via-[#d4af37]/50 to-transparent"
        />
      </div>
    </section>
  );
}
