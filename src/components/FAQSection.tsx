'use client';

import { motion, useInView, AnimatePresence } from 'framer-motion';
import { useRef, useState } from 'react';
import { Plus, Minus, HelpCircle, MessageCircle, Sparkles } from 'lucide-react';
import Link from 'next/link';

const faqs = [
  {
    question: 'İlk görüşme ücreti ne kadar?',
    answer: 'İlk görüşmemiz tamamen ücretsizdir. Bu görüşmede hukuki durumunuzu değerlendirir, size en uygun çözüm yollarını anlatır ve süreç hakkında bilgilendiririz. Herhangi bir ücret veya taahhüt söz konusu değildir.',
    icon: '💰',
  },
  {
    question: 'Dava süreci ne kadar sürer?',
    answer: 'Dava süresi, davanın türüne, mahkemenin iş yoğunluğuna ve davanın karmaşıklığına göre değişir. Basit davalar 3-6 ay içinde sonuçlanabilirken, karmaşık davalar 2-3 yıl sürebilir. İlk görüşmemizde size tahmini bir süre verebiliriz.',
    icon: '⏱️',
  },
  {
    question: 'Avukatlık ücretleri nasıl belirleniyor?',
    answer: 'Avukatlık ücretlerimiz, Türkiye Barolar Birliği tarifesine uygun olarak belirlenir. Ücretler davanın türüne, karmaşıklığına ve süresine göre değişir. Taksitli ödeme seçenekleri sunuyoruz. Şeffaf bir ücret politikası izliyoruz.',
    icon: '📋',
  },
  {
    question: 'Online görüşme yapabiliyor musunuz?',
    answer: 'Evet, Zoom, Google Meet veya WhatsApp video üzerinden online görüşme yapabiliyoruz. Şehir dışından veya yurt dışından arayan müvekkillerimiz için bu seçenek oldukça kullanışlıdır.',
    icon: '💻',
  },
  {
    question: 'Acil durumlarda size nasıl ulaşabilirim?',
    answer: 'Acil hukuki durumlar için 7/24 ulaşabileceğiniz WhatsApp hattımız mevcuttur: +90 555 726 99 03. Tutuklama, gözaltı gibi acil durumlarda derhal müdahale ediyoruz.',
    icon: '🚨',
  },
  {
    question: 'Hangi şehirlerde hizmet veriyorsunuz?',
    answer: 'Ana ofisimiz İstanbul\'dadır, ancak Türkiye\'nin her yerinde dava takibi yapabiliyoruz. Online görüşme imkanı ile yurt dışındaki Türk vatandaşlarına da hizmet veriyoruz.',
    icon: '📍',
  },
];

export default function FAQSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section ref={ref} className="relative py-32 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#faf9f7] via-white to-[#faf9f7]">
        <div className="absolute inset-0 bg-[url('/pattern.svg')] opacity-5" />
      </div>

      <div className="relative max-w-6xl mx-auto px-6">
        <div className="grid lg:grid-cols-5 gap-12 items-start">
          {/* Left Side - Header */}
          <div className="lg:col-span-2 lg:sticky lg:top-32">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8 }}
            >
              <div className="inline-flex items-center gap-2 bg-[#d4af37]/10 border border-[#d4af37]/20 rounded-full px-5 py-2 mb-6">
                <HelpCircle className="w-4 h-4 text-[#d4af37]" />
                <span className="text-[#d4af37] font-semibold text-sm">Sık Sorulan Sorular</span>
              </div>
              
              <h2 
                className="text-4xl md:text-5xl font-bold text-[#030712] mb-6"
                style={{ fontFamily: 'Playfair Display, serif' }}
              >
                Merak <span className="text-[#d4af37]">Edilenler</span>
              </h2>
              
              <p className="text-lg text-[#030712]/60 mb-8">
                En çok sorulan soruların cevaplarını burada bulabilirsiniz. Farklı bir sorunuz 
                varsa bizimle iletişime geçmekten çekinmeyin.
              </p>

              {/* Contact Card */}
              <div className="bg-gradient-to-br from-[#030712] to-[#0a1628] rounded-3xl p-8 text-white">
                <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-[#d4af37] to-[#f0d77a] flex items-center justify-center mb-6">
                  <MessageCircle className="w-7 h-7 text-[#030712]" />
                </div>
                <h3 className="text-xl font-bold mb-3" style={{ fontFamily: 'Playfair Display, serif' }}>
                  Hâlâ Sorunuz mu Var?
                </h3>
                <p className="text-white/60 mb-6 text-sm">
                  Cevabını bulamadığınız sorular için bizimle iletişime geçin.
                </p>
                <Link
                  href="/iletisim"
                  className="inline-flex items-center gap-2 bg-white text-[#030712] px-6 py-3 rounded-full font-semibold hover:bg-[#d4af37] transition-colors duration-300"
                >
                  <span>İletişime Geçin</span>
                  <Sparkles className="w-4 h-4" />
                </Link>
              </div>
            </motion.div>
          </div>

          {/* Right Side - FAQ Items */}
          <div className="lg:col-span-3 space-y-4">
            {faqs.map((faq, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: 30 }}
                animate={isInView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.6, delay: index * 0.1 }}
              >
                <div
                  className={`bg-white rounded-2xl overflow-hidden transition-all duration-500 border-2 ${
                    openIndex === index 
                      ? 'border-[#d4af37] shadow-xl shadow-[#d4af37]/10' 
                      : 'border-transparent shadow-lg shadow-[#030712]/5'
                  }`}
                >
                  <button
                    onClick={() => setOpenIndex(openIndex === index ? null : index)}
                    className="w-full px-8 py-6 flex items-center gap-4 text-left"
                  >
                    {/* Icon */}
                    <span className="text-3xl">{faq.icon}</span>
                    
                    {/* Question */}
                    <h3 
                      className={`flex-1 text-lg font-semibold transition-colors ${
                        openIndex === index ? 'text-[#d4af37]' : 'text-[#030712]'
                      }`}
                    >
                      {faq.question}
                    </h3>
                    
                    {/* Toggle Icon */}
                    <motion.div
                      animate={{ rotate: openIndex === index ? 180 : 0 }}
                      transition={{ duration: 0.3 }}
                      className={`w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 transition-colors ${
                        openIndex === index 
                          ? 'bg-[#d4af37] text-white' 
                          : 'bg-[#030712]/5 text-[#030712]'
                      }`}
                    >
                      {openIndex === index ? <Minus className="w-5 h-5" /> : <Plus className="w-5 h-5" />}
                    </motion.div>
                  </button>

                  <AnimatePresence>
                    {openIndex === index && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3 }}
                        className="overflow-hidden"
                      >
                        <div className="px-8 pb-6">
                          <div className="pl-14 border-l-2 border-[#d4af37]/20 ml-2">
                            <p className="text-[#030712]/70 leading-relaxed">
                              {faq.answer}
                            </p>
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
