'use client';

import { motion, useInView } from 'framer-motion';
import { useRef, useState } from 'react';
import Link from 'next/link';
import { Phone, MessageCircle, Calendar, ArrowRight, Mail, Send, CheckCircle, Sparkles } from 'lucide-react';

export default function CTASection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });
  const [formState, setFormState] = useState({ name: '', phone: '', email: '', subject: '', message: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    // Simulate form submission
    await new Promise(resolve => setTimeout(resolve, 1500));
    setIsSubmitting(false);
    setIsSubmitted(true);
  };

  return (
    <section ref={ref} className="relative py-32 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#030712] via-[#0a0f1a] to-[#111827]">
        {/* Animated Grid */}
        <div 
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage: `linear-gradient(rgba(212,175,55,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(212,175,55,0.5) 1px, transparent 1px)`,
            backgroundSize: '60px 60px',
          }}
        />
        
        {/* Gradient Orbs */}
        <motion.div 
          animate={{ 
            scale: [1, 1.3, 1],
            opacity: [0.15, 0.25, 0.15],
          }}
          transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-1/4 left-0 w-[600px] h-[600px] bg-[#d4af37]/20 rounded-full blur-[180px]"
        />
        <motion.div 
          animate={{ 
            scale: [1.2, 1, 1.2],
            opacity: [0.1, 0.2, 0.1],
          }}
          transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
          className="absolute bottom-0 right-1/4 w-[500px] h-[500px] bg-[#d4af37]/10 rounded-full blur-[150px]"
        />
      </div>

      <div className="relative max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, x: -60 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8 }}
          >
            <div className="inline-flex items-center gap-2 bg-[#d4af37]/10 border border-[#d4af37]/20 rounded-full px-5 py-2 mb-8">
              <Sparkles className="w-4 h-4 text-[#d4af37]" />
              <span className="text-[#d4af37] font-semibold text-sm">İletişime Geçin</span>
            </div>
            
            <h2 
              className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6 leading-tight"
              style={{ fontFamily: 'Playfair Display, serif' }}
            >
              Hukuki Sorununuzu
              <span className="block text-gradient-gold">Birlikte Çözelim</span>
            </h2>
            
            <p className="text-white/60 text-xl mb-10 leading-relaxed">
              İlk görüşmemiz <span className="text-[#d4af37] font-semibold">ücretsizdir</span>. 
              Hukuki durumunuzu değerlendirelim ve size en uygun çözüm yolunu birlikte belirleyelim.
            </p>

            {/* Contact Options */}
            <div className="space-y-4">
              {[
                { 
                  icon: Phone, 
                  title: 'Hemen Arayın', 
                  desc: '+90 555 123 45 67', 
                  href: 'tel:+905551234567',
                  highlight: true 
                },
                { 
                  icon: MessageCircle, 
                  title: 'WhatsApp', 
                  desc: 'Hızlı mesaj gönderin', 
                  href: 'https://wa.me/905551234567' 
                },
                { 
                  icon: Mail, 
                  title: 'E-posta', 
                  desc: 'info@bucakhukuk.com', 
                  href: 'mailto:info@bucakhukuk.com' 
                },
              ].map((item, index) => (
                <motion.a
                  key={index}
                  href={item.href}
                  initial={{ opacity: 0, x: -30 }}
                  animate={isInView ? { opacity: 1, x: 0 } : {}}
                  transition={{ duration: 0.6, delay: 0.3 + index * 0.1 }}
                  whileHover={{ x: 10 }}
                  className={`flex items-center gap-5 p-5 rounded-2xl transition-all duration-300 group ${
                    item.highlight
                      ? 'bg-gradient-to-r from-[#d4af37] via-[#f0d77a] to-[#d4af37] text-[#030712] shadow-lg shadow-[#d4af37]/30'
                      : 'bg-white/[0.05] border border-white/10 hover:border-[#d4af37]/30 text-white'
                  }`}
                >
                  <div className={`w-14 h-14 rounded-xl flex items-center justify-center ${
                    item.highlight ? 'bg-[#030712]/20' : 'bg-[#d4af37]/10'
                  }`}>
                    <item.icon className={`w-7 h-7 ${item.highlight ? 'text-[#030712]' : 'text-[#d4af37]'}`} />
                  </div>
                  <div className="flex-1">
                    <h4 className="font-bold text-lg">{item.title}</h4>
                    <p className={`text-sm ${item.highlight ? 'text-[#030712]/70' : 'text-white/50'}`}>
                      {item.desc}
                    </p>
                  </div>
                  <ArrowRight className={`w-6 h-6 group-hover:translate-x-2 transition-transform ${
                    item.highlight ? 'text-[#030712]' : 'text-[#d4af37]'
                  }`} />
                </motion.a>
              ))}
            </div>

            {/* Trust Badge */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.7 }}
              className="mt-10 flex items-center gap-4 p-4 bg-white/[0.03] rounded-xl border border-white/[0.05]"
            >
              <div className="flex -space-x-3">
                {[1, 2, 3, 4].map((i) => (
                  <div key={i} className="w-10 h-10 rounded-full bg-gradient-to-br from-[#d4af37]/30 to-[#d4af37]/10 border-2 border-[#030712] flex items-center justify-center">
                    <span className="text-[#d4af37] text-xs font-bold">M{i}</span>
                  </div>
                ))}
              </div>
              <div>
                <p className="text-white font-semibold">500+ Mutlu Müvekkil</p>
                <p className="text-white/40 text-sm">Güvenilir hizmet garantisi</p>
              </div>
            </motion.div>
          </motion.div>

          {/* Right - Form */}
          <motion.div
            initial={{ opacity: 0, x: 60 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8 }}
          >
            <div className="relative">
              {/* Form Glow */}
              <div className="absolute -inset-4 bg-gradient-to-r from-[#d4af37]/20 to-transparent rounded-3xl blur-2xl" />
              
              <div className="relative bg-white rounded-3xl p-8 md:p-10 shadow-2xl">
                {isSubmitted ? (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="text-center py-12"
                  >
                    <div className="w-20 h-20 mx-auto mb-6 bg-green-100 rounded-full flex items-center justify-center">
                      <CheckCircle className="w-10 h-10 text-green-600" />
                    </div>
                    <h3 className="text-2xl font-bold text-[#030712] mb-2" style={{ fontFamily: 'Playfair Display, serif' }}>
                      Teşekkürler!
                    </h3>
                    <p className="text-[#030712]/60 mb-6">
                      Mesajınız başarıyla gönderildi. En kısa sürede size dönüş yapacağız.
                    </p>
                    <button 
                      onClick={() => setIsSubmitted(false)}
                      className="text-[#d4af37] font-semibold hover:underline"
                    >
                      Yeni mesaj gönder
                    </button>
                  </motion.div>
                ) : (
                  <>
                    <div className="mb-8">
                      <h3 
                        className="text-2xl font-bold text-[#030712] mb-2"
                        style={{ fontFamily: 'Playfair Display, serif' }}
                      >
                        Ücretsiz Ön Görüşme
                      </h3>
                      <p className="text-[#030712]/60">
                        Formu doldurun, <span className="text-[#d4af37] font-semibold">24 saat</span> içinde size dönelim.
                      </p>
                    </div>

                    <form onSubmit={handleSubmit} className="space-y-5">
                      <div className="grid sm:grid-cols-2 gap-5">
                        <div>
                          <label className="block text-sm font-semibold text-[#030712] mb-2">
                            Adınız Soyadınız *
                          </label>
                          <input
                            type="text"
                            value={formState.name}
                            onChange={(e) => setFormState({...formState, name: e.target.value})}
                            className="w-full px-4 py-3.5 bg-[#faf9f7] border border-gray-200 rounded-xl text-[#030712] placeholder:text-[#030712]/40 focus:outline-none focus:ring-2 focus:ring-[#d4af37]/50 focus:border-[#d4af37] transition-all"
                            placeholder="Adınız Soyadınız"
                            required
                          />
                        </div>
                        <div>
                          <label className="block text-sm font-semibold text-[#030712] mb-2">
                            Telefon *
                          </label>
                          <input
                            type="tel"
                            value={formState.phone}
                            onChange={(e) => setFormState({...formState, phone: e.target.value})}
                            className="w-full px-4 py-3.5 bg-[#faf9f7] border border-gray-200 rounded-xl text-[#030712] placeholder:text-[#030712]/40 focus:outline-none focus:ring-2 focus:ring-[#d4af37]/50 focus:border-[#d4af37] transition-all"
                            placeholder="0555 123 45 67"
                            required
                          />
                        </div>
                      </div>

                      <div>
                        <label className="block text-sm font-semibold text-[#030712] mb-2">
                          E-posta
                        </label>
                        <input
                          type="email"
                          value={formState.email}
                          onChange={(e) => setFormState({...formState, email: e.target.value})}
                          className="w-full px-4 py-3.5 bg-[#faf9f7] border border-gray-200 rounded-xl text-[#030712] placeholder:text-[#030712]/40 focus:outline-none focus:ring-2 focus:ring-[#d4af37]/50 focus:border-[#d4af37] transition-all"
                          placeholder="ornek@email.com"
                        />
                      </div>

                      <div>
                        <label className="block text-sm font-semibold text-[#030712] mb-2">
                          Konu *
                        </label>
                        <select
                          value={formState.subject}
                          onChange={(e) => setFormState({...formState, subject: e.target.value})}
                          className="w-full px-4 py-3.5 bg-[#faf9f7] border border-gray-200 rounded-xl text-[#030712] focus:outline-none focus:ring-2 focus:ring-[#d4af37]/50 focus:border-[#d4af37] transition-all"
                          required
                        >
                          <option value="">Konu Seçiniz</option>
                          <option value="ceza">Ceza Hukuku</option>
                          <option value="ticaret">Ticaret Hukuku</option>
                          <option value="aile">Aile Hukuku</option>
                          <option value="is">İş Hukuku</option>
                          <option value="gayrimenkul">Gayrimenkul Hukuku</option>
                          <option value="diger">Diğer</option>
                        </select>
                      </div>

                      <div>
                        <label className="block text-sm font-semibold text-[#030712] mb-2">
                          Mesajınız *
                        </label>
                        <textarea
                          value={formState.message}
                          onChange={(e) => setFormState({...formState, message: e.target.value})}
                          rows={4}
                          className="w-full px-4 py-3.5 bg-[#faf9f7] border border-gray-200 rounded-xl text-[#030712] placeholder:text-[#030712]/40 focus:outline-none focus:ring-2 focus:ring-[#d4af37]/50 focus:border-[#d4af37] transition-all resize-none"
                          placeholder="Hukuki durumunuzu kısaca anlatın..."
                          required
                        />
                      </div>

                      <button
                        type="submit"
                        disabled={isSubmitting}
                        className="w-full btn-gold py-4 text-base disabled:opacity-70"
                      >
                        {isSubmitting ? (
                          <span className="flex items-center justify-center gap-2">
                            <svg className="animate-spin h-5 w-5" viewBox="0 0 24 24">
                              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                            </svg>
                            Gönderiliyor...
                          </span>
                        ) : (
                          <span className="flex items-center justify-center gap-2">
                            <Send className="w-5 h-5" />
                            Gönder
                          </span>
                        )}
                      </button>
                    </form>

                    <p className="text-center text-[#030712]/40 text-xs mt-6">
                      Bilgileriniz gizlilik politikamız kapsamında korunmaktadır.
                    </p>
                  </>
                )}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
