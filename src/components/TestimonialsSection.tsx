'use client';

import { motion, useInView, AnimatePresence, useReducedMotion } from 'framer-motion';
import { useRef, useState, useEffect, useCallback, useMemo } from 'react';
import { Star, Quote, ChevronLeft, ChevronRight, Sparkles } from 'lucide-react';

const testimonials = [
  {
    id: 1,
    name: 'Mehmet Yılmaz',
    role: 'İşadamı',
    content: 'Ticari davamda gösterdikleri profesyonel yaklaşım ve başarılı sonuç için Buçak Hukuk ekibine minnettarım. Her aşamada bilgilendirildim ve kendimi güvende hissettim.',
    rating: 5,
    caseType: 'Ticaret Davası',
  },
  {
    id: 2,
    name: 'Ayşe Kaya',
    role: 'Öğretmen',
    content: 'Boşanma sürecimde hem hukuki hem de insani anlamda büyük destek aldım. Zorlu bir dönemde yanımda olduğunuz için teşekkür ederim.',
    rating: 5,
    caseType: 'Aile Hukuku',
  },
  {
    id: 3,
    name: 'Ali Demir',
    role: 'Mühendis',
    content: 'İş kazası sonrası haklarımı öğrenmek için başvurduğumda, tüm süreci titizlikle yönettiler. Hak ettiğim tazminatı aldım.',
    rating: 5,
    caseType: 'İş Hukuku',
  },
  {
    id: 4,
    name: 'Fatma Şahin',
    role: 'Esnaf',
    content: 'Kira anlaşmazlığımda hızlı ve etkili bir çözüm sağladılar. Profesyonellik ve güven bir arada. Kesinlikle tavsiye ederim.',
    rating: 5,
    caseType: 'Gayrimenkul Hukuku',
  },
  {
    id: 5,
    name: 'Hasan Özkan',
    role: 'Şirket Müdürü',
    content: 'Ceza davamda gösterdikleri savunma stratejisi gerçekten etkileyiciydi. Sonuç beklentilerimin çok üzerindeydi.',
    rating: 5,
    caseType: 'Ceza Hukuku',
  },
];

export default function TestimonialsSection() {
  const ref = useRef(null);
  const prefersReducedMotion = useReducedMotion();
  const isInView = useInView(ref, { once: true, margin: '-50px', amount: 0.1 });
  const [currentIndex, setCurrentIndex] = useState(0);
  const [direction, setDirection] = useState(0);

  // Memoized callbacks
  const nextTestimonial = useCallback(() => {
    setDirection(1);
    setCurrentIndex((prev) => (prev + 1) % testimonials.length);
  }, []);

  const prevTestimonial = useCallback(() => {
    setDirection(-1);
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  }, []);

  // Auto-play with cleanup
  useEffect(() => {
    if (prefersReducedMotion) return;
    const timer = setInterval(nextTestimonial, 6000);
    return () => clearInterval(timer);
  }, [nextTestimonial, prefersReducedMotion]);

  // Memoized slide variants
  const slideVariants = useMemo(() => ({
    enter: (direction: number) => ({
      x: direction > 0 ? 200 : -200,
      opacity: 0,
    }),
    center: {
      x: 0,
      opacity: 1,
    },
    exit: (direction: number) => ({
      x: direction < 0 ? 200 : -200,
      opacity: 0,
    }),
  }), []);

  return (
    <section ref={ref} className="relative py-32 overflow-hidden">
      {/* Background - Static, no JS animation */}
      <div className="absolute inset-0 bg-[#030712]">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_60%_at_50%_40%,rgba(212,175,55,0.08)_0%,transparent_70%)]" />
        
        {/* Static Quote Icons - CSS animation only */}
        <div className="absolute top-20 left-[10%] animate-float">
          <Quote className="w-24 h-24 text-[#d4af37]/5" />
        </div>
        <div className="absolute bottom-20 right-[10%] animate-float-reverse">
          <Quote className="w-32 h-32 text-[#d4af37]/5 rotate-180" />
        </div>
      </div>

      <div className="relative max-w-7xl mx-auto px-6">
        {/* Section Header */}
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8 }}
          >
            <div className="inline-flex items-center gap-2 bg-[#d4af37]/10 border border-[#d4af37]/20 rounded-full px-5 py-2 mb-6">
              <Sparkles className="w-4 h-4 text-[#d4af37]" />
              <span className="text-[#d4af37] font-semibold text-sm">Müvekkil Yorumları</span>
            </div>
            
            <h2 
              className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6"
              style={{ fontFamily: 'Playfair Display, serif' }}
            >
              Müvekkillerimiz <span className="text-gradient-gold">Ne Diyor?</span>
            </h2>
            
            <div className="divider-gold mx-auto"></div>
          </motion.div>
        </div>

        {/* Testimonials Slider */}
        <div className="relative max-w-5xl mx-auto">
          <AnimatePresence mode="wait" custom={direction}>
            <motion.div
              key={currentIndex}
              custom={direction}
              variants={slideVariants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              className="relative"
            >
              <div className="relative bg-gradient-to-br from-white/[0.08] to-white/[0.02] backdrop-blur-sm rounded-3xl p-10 md:p-14 border border-white/10">
                {/* Large Quote */}
                <div className="absolute -top-6 left-10">
                  <div className="w-12 h-12 bg-gradient-to-br from-[#d4af37] to-[#f0d77a] rounded-xl flex items-center justify-center shadow-lg shadow-[#d4af37]/30">
                    <Quote className="w-6 h-6 text-[#030712]" />
                  </div>
                </div>

                {/* Content */}
                <div className="text-center">
                  {/* Stars */}
                  <div className="flex justify-center gap-1 mb-8">
                    {[...Array(testimonials[currentIndex].rating)].map((_, i) => (
                      <motion.div
                        key={i}
                        initial={{ opacity: 0, scale: 0 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: i * 0.1 }}
                      >
                        <Star className="w-6 h-6 fill-[#d4af37] text-[#d4af37]" />
                      </motion.div>
                    ))}
                  </div>

                  {/* Testimonial Text */}
                  <p className="text-2xl md:text-3xl text-white/90 leading-relaxed mb-10 font-light" style={{ fontFamily: 'Playfair Display, serif' }}>
                    "{testimonials[currentIndex].content}"
                  </p>

                  {/* Author */}
                  <div className="flex flex-col items-center">
                    <div className="w-20 h-20 rounded-full bg-gradient-to-br from-[#d4af37]/30 to-[#d4af37]/10 border-2 border-[#d4af37]/30 flex items-center justify-center mb-4">
                      <span className="text-2xl font-bold text-[#d4af37]">
                        {testimonials[currentIndex].name.charAt(0)}
                      </span>
                    </div>
                    <h4 className="text-xl font-bold text-white mb-1">
                      {testimonials[currentIndex].name}
                    </h4>
                    <p className="text-white/50 text-sm mb-2">{testimonials[currentIndex].role}</p>
                    <span className="inline-flex items-center gap-1 px-3 py-1 bg-[#d4af37]/10 rounded-full text-[#d4af37] text-xs font-medium">
                      {testimonials[currentIndex].caseType}
                    </span>
                  </div>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Navigation */}
          <div className="flex items-center justify-center gap-4 mt-10">
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
              onClick={prevTestimonial}
              className="w-14 h-14 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-white hover:bg-[#d4af37] hover:border-[#d4af37] hover:text-[#030712] transition-all duration-300"
            >
              <ChevronLeft className="w-6 h-6" />
            </motion.button>

            {/* Dots */}
            <div className="flex gap-2 px-4">
              {testimonials.map((_, index) => (
                <button
                  key={index}
                  onClick={() => {
                    setDirection(index > currentIndex ? 1 : -1);
                    setCurrentIndex(index);
                  }}
                  className={`h-2 rounded-full transition-all duration-300 ${
                    index === currentIndex 
                      ? 'w-8 bg-[#d4af37]' 
                      : 'w-2 bg-white/20 hover:bg-white/40'
                  }`}
                />
              ))}
            </div>

            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
              onClick={nextTestimonial}
              className="w-14 h-14 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-white hover:bg-[#d4af37] hover:border-[#d4af37] hover:text-[#030712] transition-all duration-300"
            >
              <ChevronRight className="w-6 h-6" />
            </motion.button>
          </div>

          {/* Trust Badge */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="text-center mt-12"
          >
            <div className="inline-flex items-center gap-3 px-6 py-3 bg-white/[0.03] rounded-full border border-white/[0.05]">
              <div className="flex">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-[#d4af37] text-[#d4af37]" />
                ))}
              </div>
              <span className="text-white/60 text-sm">
                <span className="text-white font-semibold">4.9/5</span> ortalama puan (500+ değerlendirme)
              </span>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
