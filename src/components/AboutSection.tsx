'use client';

import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import Link from 'next/link';
import { Award, BookOpen, Scale, Shield, ArrowRight, CheckCircle2, Quote } from 'lucide-react';

const stats = [
  { value: '15+', label: 'Yıllık Deneyim' },
  { value: '500+', label: 'Mutlu Müvekkil' },
  { value: '%98', label: 'Başarı Oranı' },
  { value: '1000+', label: 'Tamamlanan Dava' },
];

const features = [
  { icon: Scale, title: 'Adil Yaklaşım', desc: 'Her davaya tarafsız ve adil bakış açısı' },
  { icon: BookOpen, title: 'Sürekli Gelişim', desc: 'Güncel mevzuat takibi ve eğitimler' },
  { icon: Award, title: 'Profesyonel Hizmet', desc: 'Titiz ve özverili çalışma anlayışı' },
  { icon: Shield, title: 'Gizlilik İlkesi', desc: 'Müvekkil bilgilerinde tam gizlilik' },
];

export default function AboutSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section ref={ref} className="relative py-32 bg-white overflow-hidden">
      {/* Background Decoration */}
      <div className="absolute inset-0">
        <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-[#faf9f7] to-transparent" />
        <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-[#d4af37]/5 rounded-full blur-[150px]" />
      </div>
      
      <div className="relative max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-20 items-center">
          {/* Left - Visual Section */}
          <motion.div
            initial={{ opacity: 0, x: -60 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            {/* Main Image Container */}
            <div className="relative">
              {/* Background Shape */}
              <div className="absolute -inset-4 bg-gradient-to-br from-[#d4af37]/20 to-transparent rounded-3xl transform rotate-3" />
              
              {/* Main Card */}
              <div className="relative aspect-[4/5] bg-gradient-to-br from-[#030712] via-[#0a0f1a] to-[#111827] rounded-3xl overflow-hidden shadow-2xl">
                {/* Inner Glow */}
                <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-1/2 bg-gradient-to-b from-[#d4af37]/10 to-transparent" />
                
                {/* Content */}
                <div className="relative h-full flex flex-col items-center justify-center p-12">
                  {/* Logo */}
                  <motion.div
                    animate={{ 
                      boxShadow: [
                        '0 0 40px rgba(212,175,55,0.2)',
                        '0 0 80px rgba(212,175,55,0.4)',
                        '0 0 40px rgba(212,175,55,0.2)',
                      ]
                    }}
                    transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                    className="w-40 h-40 mb-8 bg-gradient-to-br from-[#d4af37] via-[#f0d77a] to-[#d4af37] rounded-3xl flex items-center justify-center"
                  >
                    <Scale className="w-20 h-20 text-[#030712]" />
                  </motion.div>
                  
                  <h3 className="text-white text-2xl font-bold mb-2 text-center" style={{ fontFamily: 'Playfair Display, serif' }}>
                    Av. Mehmet Burak Buçak
                  </h3>
                  <p className="text-[#d4af37] text-sm tracking-[0.3em] uppercase mb-8">Kurucu Ortak</p>
                  
                  {/* Quote */}
                  <div className="relative mt-4">
                    <Quote className="w-8 h-8 text-[#d4af37]/30 mb-2" />
                    <p className="text-white/60 text-center text-sm italic leading-relaxed">
                      "Adalet, toplumun temelidir. Her bireyin haklarını savunmak, 
                      bizim en önemli görevimizdir."
                    </p>
                  </div>
                </div>
              </div>

              {/* Floating Stats Card */}
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.4 }}
                className="absolute -bottom-8 -right-8 bg-white rounded-2xl shadow-2xl p-6 border border-[#d4af37]/20"
              >
                <div className="flex items-center gap-5">
                  <div className="w-16 h-16 bg-gradient-to-br from-[#d4af37] to-[#f0d77a] rounded-2xl flex items-center justify-center shadow-lg shadow-[#d4af37]/30">
                    <Award className="w-8 h-8 text-[#030712]" />
                  </div>
                  <div>
                    <div className="text-4xl font-bold text-[#030712]" style={{ fontFamily: 'Playfair Display, serif' }}>
                      15+
                    </div>
                    <div className="text-[#030712]/60 text-sm">Yıllık Deneyim</div>
                  </div>
                </div>
              </motion.div>

              {/* Decorative Elements */}
              <div className="absolute -top-6 -left-6 w-24 h-24 border-l-4 border-t-4 border-[#d4af37] rounded-tl-3xl" />
              <div className="absolute -bottom-6 -right-6 w-24 h-24 border-r-4 border-b-4 border-[#d4af37]/30 rounded-br-3xl" />
            </div>
          </motion.div>

          {/* Right - Content */}
          <motion.div
            initial={{ opacity: 0, x: 60 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8 }}
          >
            <span className="inline-flex items-center gap-2 bg-[#d4af37]/10 border border-[#d4af37]/20 rounded-full px-4 py-2 mb-6">
              <span className="w-2 h-2 bg-[#d4af37] rounded-full animate-pulse" />
              <span className="text-[#d4af37] font-semibold text-sm">Hakkımızda</span>
            </span>
            
            <h2 
              className="text-4xl md:text-5xl font-bold text-[#030712] mb-6 leading-tight"
              style={{ fontFamily: 'Playfair Display, serif' }}
            >
              Hukuki Süreçlerinizde
              <span className="block text-gradient-gold">Güvenilir Ortağınız</span>
            </h2>
            
            <div className="divider-gold mb-8"></div>

            <p className="text-[#030712]/70 mb-6 text-lg leading-relaxed">
              Av. Mehmet Burak Buçak tarafından kurulan <strong className="text-[#030712]">Buçak Hukuk Bürosu</strong>, 
              müvekkillerine en yüksek standartlarda hukuki danışmanlık ve 
              avukatlık hizmeti sunmaktadır.
            </p>

            <p className="text-[#030712]/70 mb-10 leading-relaxed">
              Ceza hukuku, ticaret hukuku, aile hukuku ve iş hukuku başta olmak üzere 
              pek çok alanda uzmanlaşmış kadromuzla, her davaya özgü stratejiler 
              geliştirerek müvekkillerimizin haklarını en etkin şekilde savunuyoruz.
            </p>

            {/* Features Grid */}
            <div className="grid sm:grid-cols-2 gap-6 mb-10">
              {features.map((feature, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.5, delay: 0.3 + index * 0.1 }}
                  className="flex items-start gap-4 p-4 rounded-xl hover:bg-[#faf9f7] transition-colors group"
                >
                  <div className="w-12 h-12 rounded-xl bg-[#d4af37]/10 flex items-center justify-center flex-shrink-0 group-hover:bg-[#d4af37] transition-colors">
                    <feature.icon className="w-6 h-6 text-[#d4af37] group-hover:text-[#030712] transition-colors" />
                  </div>
                  <div>
                    <h4 className="font-bold text-[#030712] mb-1">{feature.title}</h4>
                    <p className="text-sm text-[#030712]/60">{feature.desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Stats Row */}
            <div className="grid grid-cols-4 gap-4 p-6 bg-gradient-to-r from-[#030712] to-[#111827] rounded-2xl mb-10">
              {stats.map((stat, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={isInView ? { opacity: 1, scale: 1 } : {}}
                  transition={{ duration: 0.5, delay: 0.5 + index * 0.1 }}
                  className="text-center"
                >
                  <div className="text-2xl md:text-3xl font-bold text-[#d4af37]" style={{ fontFamily: 'Playfair Display, serif' }}>
                    {stat.value}
                  </div>
                  <div className="text-white/50 text-xs mt-1">{stat.label}</div>
                </motion.div>
              ))}
            </div>

            <Link
              href="/hakkimizda"
              className="btn-gold group inline-flex items-center"
            >
              Daha Fazla Bilgi
              <ArrowRight size={20} className="ml-2 group-hover:translate-x-1 transition-transform" />
            </Link>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
