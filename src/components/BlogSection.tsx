'use client';

import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import Link from 'next/link';
import { ArrowRight, Clock, Calendar, ArrowUpRight, Sparkles } from 'lucide-react';

const articles = [
  {
    slug: 'bosanma-davalarinda-mal-paylasimi',
    title: 'Boşanma Davalarında Mal Paylaşımı Nasıl Yapılır?',
    excerpt: 'Boşanma sürecinde mal paylaşımının nasıl yapıldığını, edinilmiş mallara katılma rejimini ve haklarınızı detaylı olarak açıklıyoruz.',
    category: 'Aile Hukuku',
    readTime: '8 dk',
    date: '15 Aralık 2025',
    gradient: 'from-pink-500/20 to-rose-500/20',
    iconBg: 'bg-gradient-to-br from-pink-500 to-rose-500',
  },
  {
    slug: 'is-kazasi-tazminati-hesaplama',
    title: 'İş Kazası Tazminatı Nasıl Hesaplanır?',
    excerpt: 'İş kazası sonrası hak edebileceğiniz tazminat türlerini ve hesaplama yöntemlerini öğrenin. Haklarınızı bilin.',
    category: 'İş Hukuku',
    readTime: '6 dk',
    date: '10 Aralık 2025',
    gradient: 'from-orange-500/20 to-amber-500/20',
    iconBg: 'bg-gradient-to-br from-orange-500 to-amber-500',
  },
  {
    slug: 'sirket-kurulusu-rehberi',
    title: '2026 Yılında Şirket Kuruluşu: Tam Rehber',
    excerpt: 'Limited ve anonim şirket kuruluş süreçleri, gerekli belgeler, maliyetler ve dikkat edilmesi gereken noktalar hakkında kapsamlı rehber.',
    category: 'Ticaret Hukuku',
    readTime: '12 dk',
    date: '5 Aralık 2025',
    gradient: 'from-blue-500/20 to-cyan-500/20',
    iconBg: 'bg-gradient-to-br from-blue-500 to-cyan-500',
  },
];

export default function BlogSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section ref={ref} className="relative py-32 overflow-hidden bg-[#faf9f7]">
      {/* Background */}
      <div className="absolute inset-0">
        <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-[#d4af37]/5 rounded-full blur-3xl translate-x-1/2 -translate-y-1/2" />
        <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-[#030712]/5 rounded-full blur-3xl -translate-x-1/2 translate-y-1/2" />
      </div>

      <div className="relative max-w-7xl mx-auto px-6">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between mb-16 gap-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8 }}
            className="max-w-2xl"
          >
            <div className="inline-flex items-center gap-2 bg-[#030712]/5 rounded-full px-5 py-2 mb-6">
              <Sparkles className="w-4 h-4 text-[#d4af37]" />
              <span className="text-[#030712]/70 font-semibold text-sm">Blog & Makaleler</span>
            </div>
            
            <h2 
              className="text-4xl md:text-5xl lg:text-6xl font-bold text-[#030712] mb-6"
              style={{ fontFamily: 'Playfair Display, serif' }}
            >
              Hukuki <span className="text-[#d4af37]">Bilgiler</span>
            </h2>
            
            <p className="text-lg text-[#030712]/60">
              Güncel hukuki gelişmeler, haklarınız ve dava süreçleri hakkında 
              bilgilendirici makalelerimizi okuyun.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            <Link
              href="/makaleler"
              className="group inline-flex items-center gap-3 bg-[#030712] text-white px-8 py-4 rounded-full font-semibold hover:bg-[#0a1628] transition-all duration-300"
            >
              Tüm Makaleler
              <motion.span
                className="w-8 h-8 rounded-full bg-white/20 flex items-center justify-center"
                whileHover={{ scale: 1.1, rotate: 45 }}
              >
                <ArrowUpRight className="w-4 h-4" />
              </motion.span>
            </Link>
          </motion.div>
        </div>

        {/* Articles Grid */}
        <div className="grid lg:grid-cols-3 gap-8">
          {articles.map((article, index) => (
            <motion.article
              key={article.slug}
              initial={{ opacity: 0, y: 40 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: index * 0.15 }}
              className="group"
            >
              <Link href={`/makaleler/${article.slug}`}>
                <div className="relative bg-white rounded-3xl overflow-hidden border border-[#030712]/5 hover:border-[#d4af37]/30 transition-all duration-500 hover:shadow-2xl hover:shadow-[#d4af37]/10">
                  {/* Gradient Header */}
                  <div className={`relative h-48 bg-gradient-to-br ${article.gradient} overflow-hidden`}>
                    <div className="absolute inset-0 bg-[url('/pattern.svg')] opacity-30" />
                    
                    {/* Category Badge */}
                    <div className="absolute top-6 left-6">
                      <span className={`${article.iconBg} text-white px-4 py-2 rounded-full text-sm font-semibold shadow-lg`}>
                        {article.category}
                      </span>
                    </div>

                    {/* Decorative Circle */}
                    <motion.div
                      className="absolute -bottom-16 -right-16 w-48 h-48 rounded-full bg-white/10"
                      whileHover={{ scale: 1.2 }}
                      transition={{ duration: 0.5 }}
                    />
                    
                    {/* Arrow Icon */}
                    <div className="absolute bottom-6 right-6">
                      <motion.div
                        className="w-12 h-12 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center text-white group-hover:bg-white group-hover:text-[#030712] transition-all duration-300"
                        whileHover={{ scale: 1.1, rotate: 45 }}
                      >
                        <ArrowRight className="w-5 h-5" />
                      </motion.div>
                    </div>
                  </div>

                  {/* Content */}
                  <div className="p-8">
                    <h3 
                      className="text-xl font-bold text-[#030712] mb-4 line-clamp-2 group-hover:text-[#d4af37] transition-colors"
                      style={{ fontFamily: 'Playfair Display, serif' }}
                    >
                      {article.title}
                    </h3>
                    
                    <p className="text-[#030712]/60 mb-6 line-clamp-2">
                      {article.excerpt}
                    </p>

                    {/* Meta */}
                    <div className="flex items-center justify-between pt-6 border-t border-[#030712]/5">
                      <div className="flex items-center gap-2 text-sm text-[#030712]/50">
                        <Calendar className="w-4 h-4" />
                        <span>{article.date}</span>
                      </div>
                      <div className="flex items-center gap-2 text-sm text-[#030712]/50">
                        <Clock className="w-4 h-4" />
                        <span>{article.readTime} okuma</span>
                      </div>
                    </div>
                  </div>
                </div>
              </Link>
            </motion.article>
          ))}
        </div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="text-center mt-16"
        >
          <p className="text-[#030712]/60">
            Hukuki haklarınız hakkında bilgi edinmek mi istiyorsunuz?{' '}
            <Link href="/iletisim" className="text-[#d4af37] font-semibold hover:underline">
              Ücretsiz danışmanlık alın →
            </Link>
          </p>
        </motion.div>
      </div>
    </section>
  );
}
