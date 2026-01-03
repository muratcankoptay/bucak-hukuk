'use client';

import { motion, useInView } from 'framer-motion';
import { useRef, memo } from 'react';
import Link from 'next/link';
import { 
  Scale, 
  Briefcase, 
  Heart, 
  Building2, 
  Home, 
  FileText,
  ArrowRight,
  Gavel,
  Sparkles
} from 'lucide-react';

const services = [
  {
    icon: Gavel,
    title: 'Ceza Hukuku',
    slug: 'ceza-hukuku',
    description: 'Ağır ceza, sulh ceza, çek davaları ve tüm cezai süreçlerde uzman savunma hizmeti.',
    features: ['Tutukluluk İtirazları', 'Temyiz Başvuruları', 'Uzlaştırma İşlemleri'],
    gradient: 'from-red-500/20 to-orange-500/20',
  },
  {
    icon: Briefcase,
    title: 'Ticaret Hukuku',
    slug: 'ticaret-hukuku',
    description: 'Şirket kuruluşu, ticari sözleşmeler, iflas ve konkordato işlemleri.',
    features: ['Şirket Kuruluşu', 'Ortaklık Anlaşmazlıkları', 'Ticari Davalar'],
    gradient: 'from-blue-500/20 to-cyan-500/20',
  },
  {
    icon: Heart,
    title: 'Aile Hukuku',
    slug: 'aile-hukuku',
    description: 'Boşanma, velayet, nafaka ve mal paylaşımı konularında hassas yaklaşım.',
    features: ['Anlaşmalı Boşanma', 'Çekişmeli Boşanma', 'Velayet Davaları'],
    gradient: 'from-pink-500/20 to-rose-500/20',
  },
  {
    icon: Building2,
    title: 'İş Hukuku',
    slug: 'is-hukuku',
    description: 'İşçi-işveren uyuşmazlıkları, tazminat talepleri ve iş sözleşmeleri.',
    features: ['İşe İade Davaları', 'Kıdem Tazminatı', 'İş Kazaları'],
    gradient: 'from-emerald-500/20 to-teal-500/20',
  },
  {
    icon: Home,
    title: 'Gayrimenkul Hukuku',
    slug: 'gayrimenkul-hukuku',
    description: 'Tapu işlemleri, kira anlaşmazlıkları, imar ve iskan davaları.',
    features: ['Tahliye Davaları', 'Tapu İptal Davaları', 'Kamulaştırma'],
    gradient: 'from-amber-500/20 to-yellow-500/20',
  },
  {
    icon: FileText,
    title: 'İcra & İflas Hukuku',
    slug: 'icra-iflas-hukuku',
    description: 'Alacak takibi, haciz işlemleri, iflas ve konkordato süreçleri.',
    features: ['İcra Takibi', 'Borca İtiraz', 'Menfi Tespit'],
    gradient: 'from-purple-500/20 to-violet-500/20',
  },
];

export default function ServicesSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-50px', amount: 0.1 });

  return (
    <section ref={ref} className="relative py-32 bg-[#faf9f7] overflow-hidden">
      {/* Background Elements - Static */}
      <div className="absolute inset-0">
        <div className="absolute top-0 left-0 w-full h-32 bg-gradient-to-b from-[#030712]/5 to-transparent" />
        <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-[#d4af37]/5 rounded-full blur-[120px]" />
        <div className="absolute top-1/2 left-0 w-[300px] h-[300px] bg-[#d4af37]/3 rounded-full blur-[80px]" />
      </div>

      <div className="relative max-w-7xl mx-auto px-6">
        {/* Section Header */}
        <div className="text-center mb-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5 }}
          >
            <div className="inline-flex items-center gap-2 bg-[#d4af37]/10 border border-[#d4af37]/20 rounded-full px-5 py-2 mb-6">
              <Sparkles className="w-4 h-4 text-[#d4af37]" />
              <span className="text-[#d4af37] font-semibold text-sm tracking-wide">Uzmanlık Alanlarımız</span>
            </div>
            
            <h2 
              className="text-4xl md:text-5xl lg:text-6xl font-bold text-[#030712] mb-6"
              style={{ fontFamily: 'Playfair Display, serif' }}
            >
              Hukuki <span className="text-gradient-gold">Hizmetlerimiz</span>
            </h2>
            
            <div className="divider-gold mx-auto mb-8"></div>
            
            <p className="text-[#030712]/60 max-w-2xl mx-auto text-lg leading-relaxed">
              Her alanda uzmanlaşmış ekibimiz ile hukuki süreçlerinizde size en iyi 
              çözümleri sunuyoruz. Tüm davalarınızda yanınızdayız.
            </p>
          </motion.div>
        </div>

        {/* Services Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={service.slug}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.4, delay: index * 0.08 }}
            >
              <Link href={`/hizmetlerimiz/${service.slug}`} className="block h-full group">
                <div className="card-premium h-full relative">
                  {/* Gradient Background on Hover */}
                  <div className={`absolute inset-0 bg-gradient-to-br ${service.gradient} opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-3xl`} />
                  
                  <div className="relative">
                    {/* Icon */}
                    <div className="service-icon">
                      <service.icon className="w-9 h-9 text-[#d4af37] transition-colors duration-300" />
                    </div>

                    {/* Content */}
                    <h3 
                      className="text-2xl font-bold text-[#030712] mb-4 group-hover:text-[#d4af37] transition-colors duration-300"
                      style={{ fontFamily: 'Playfair Display, serif' }}
                    >
                      {service.title}
                    </h3>
                    <p className="text-[#030712]/60 mb-6 leading-relaxed">
                      {service.description}
                    </p>

                    {/* Features */}
                    <ul className="space-y-3 mb-8">
                      {service.features.map((feature, idx) => (
                        <li key={idx} className="flex items-center gap-3 text-sm text-[#030712]/70">
                          <div className="w-1.5 h-1.5 bg-[#d4af37] rounded-full" />
                          {feature}
                        </li>
                      ))}
                    </ul>

                    {/* Link */}
                    <div className="flex items-center gap-2 text-[#d4af37] font-semibold text-sm group-hover:gap-4 transition-all duration-300">
                      Detaylı Bilgi
                      <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
                    </div>
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="text-center mt-16"
        >
          <Link
            href="/hizmetlerimiz"
            className="btn-gold group inline-flex items-center"
          >
            Tüm Hizmetlerimizi İnceleyin
            <ArrowRight size={20} className="ml-2 group-hover:translate-x-1 transition-transform" />
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
