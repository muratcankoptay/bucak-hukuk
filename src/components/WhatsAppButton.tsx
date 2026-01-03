'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, MessageCircle, Send, Phone, ArrowRight } from 'lucide-react';

export default function WhatsAppButton() {
  const [isOpen, setIsOpen] = useState(false);
  const [showPulse, setShowPulse] = useState(true);
  const phoneNumber = '905557269903';
  const defaultMessage = 'Merhaba, Buçak Hukuk Bürosu ile iletişime geçmek istiyorum.';

  // Hide pulse after first interaction
  useEffect(() => {
    const timer = setTimeout(() => setShowPulse(true), 3000);
    return () => clearTimeout(timer);
  }, []);

  const handleWhatsAppClick = () => {
    const encodedMessage = encodeURIComponent(defaultMessage);
    window.open(`https://wa.me/${phoneNumber}?text=${encodedMessage}`, '_blank');
  };

  const quickMessages = [
    'Ücretsiz danışmanlık almak istiyorum',
    'Dava sürecim hakkında bilgi almak istiyorum',
    'Randevu talep ediyorum',
  ];

  return (
    <div className="fixed bottom-6 right-6 z-50">
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.9 }}
            transition={{ type: 'spring', damping: 25, stiffness: 300 }}
            className="absolute bottom-20 right-0 w-[360px] bg-white rounded-3xl shadow-2xl shadow-black/20 overflow-hidden"
          >
            {/* Header */}
            <div className="relative bg-gradient-to-r from-[#25D366] to-[#128C7E] p-6">
              {/* Background Pattern */}
              <div className="absolute inset-0 opacity-10">
                <svg className="w-full h-full" viewBox="0 0 100 100">
                  <pattern id="whatsapp-pattern" x="0" y="0" width="20" height="20" patternUnits="userSpaceOnUse">
                    <circle cx="10" cy="10" r="1.5" fill="white" />
                  </pattern>
                  <rect x="0" y="0" width="100" height="100" fill="url(#whatsapp-pattern)" />
                </svg>
              </div>
              
              <div className="relative flex items-start justify-between">
                <div className="flex items-center gap-4">
                  <div className="relative">
                    <div className="w-14 h-14 bg-white rounded-2xl flex items-center justify-center shadow-lg">
                      <span className="text-2xl">⚖️</span>
                    </div>
                    <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-green-400 rounded-full border-2 border-white" />
                  </div>
                  <div>
                    <h3 className="text-white font-bold text-lg">Buçak Hukuk</h3>
                    <p className="text-white/80 text-sm flex items-center gap-1">
                      <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
                      Çevrimiçi - Hemen Yanıt
                    </p>
                  </div>
                </div>
                <button
                  onClick={() => setIsOpen(false)}
                  className="w-8 h-8 rounded-full bg-white/20 flex items-center justify-center text-white hover:bg-white/30 transition-colors"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Chat Body */}
            <div className="p-5 bg-gradient-to-b from-[#E5DDD5] to-[#d9d2c5]">
              {/* Welcome Message */}
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.2 }}
                className="flex gap-2 mb-4"
              >
                <div className="w-8 h-8 rounded-full bg-[#25D366] flex items-center justify-center flex-shrink-0">
                  <span className="text-white text-xs">⚖️</span>
                </div>
                <div className="bg-white rounded-2xl rounded-tl-md p-4 shadow-sm max-w-[85%]">
                  <p className="text-gray-800 text-sm leading-relaxed">
                    Merhaba! 👋 <strong>Buçak Hukuk Bürosu</strong>'na hoş geldiniz.
                  </p>
                  <p className="text-gray-600 text-sm mt-2">
                    Size nasıl yardımcı olabiliriz? Hemen bize yazın.
                  </p>
                  <p className="text-gray-400 text-xs mt-2 text-right">Şimdi</p>
                </div>
              </motion.div>

              {/* Quick Messages */}
              <div className="space-y-2">
                <p className="text-gray-600 text-xs font-medium mb-2">Hızlı Mesajlar:</p>
                {quickMessages.map((msg, index) => (
                  <motion.button
                    key={index}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.3 + index * 0.1 }}
                    onClick={() => {
                      const encodedMessage = encodeURIComponent(msg);
                      window.open(`https://wa.me/${phoneNumber}?text=${encodedMessage}`, '_blank');
                    }}
                    className="w-full text-left bg-white rounded-xl px-4 py-3 text-sm text-gray-700 hover:bg-[#25D366] hover:text-white transition-all duration-300 shadow-sm flex items-center justify-between group"
                  >
                    <span>{msg}</span>
                    <ArrowRight className="w-4 h-4 opacity-0 group-hover:opacity-100 transition-opacity" />
                  </motion.button>
                ))}
              </div>
            </div>

            {/* Footer */}
            <div className="p-4 bg-white border-t border-gray-100">
              <button
                onClick={handleWhatsAppClick}
                className="w-full bg-gradient-to-r from-[#25D366] to-[#128C7E] text-white rounded-xl py-4 font-semibold flex items-center justify-center gap-3 hover:shadow-lg hover:shadow-[#25D366]/30 transition-all duration-300"
              >
                <MessageCircle className="w-5 h-5" />
                <span>Sohbeti Başlat</span>
                <Send className="w-4 h-4" />
              </button>
              
              <div className="flex items-center justify-center gap-4 mt-3">
                <a
                  href="tel:+905557269903"
                  className="text-gray-500 text-xs flex items-center gap-1 hover:text-[#25D366] transition-colors"
                >
                  <Phone className="w-3 h-3" />
                  Arayın: +90 555 726 99 03
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main Button */}
      <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => {
          setIsOpen(!isOpen);
          setShowPulse(false);
        }}
        className="relative w-16 h-16 bg-gradient-to-br from-[#25D366] to-[#128C7E] rounded-full shadow-lg shadow-[#25D366]/40 flex items-center justify-center text-white"
      >
        {/* Pulse Animation */}
        {showPulse && !isOpen && (
          <>
            <span className="absolute inset-0 rounded-full bg-[#25D366] animate-ping opacity-30" />
            <span className="absolute inset-0 rounded-full bg-[#25D366] animate-pulse opacity-20" />
          </>
        )}
        
        <AnimatePresence mode="wait">
          {isOpen ? (
            <motion.div
              key="close"
              initial={{ rotate: -90, opacity: 0 }}
              animate={{ rotate: 0, opacity: 1 }}
              exit={{ rotate: 90, opacity: 0 }}
              transition={{ duration: 0.2 }}
            >
              <X className="w-7 h-7" />
            </motion.div>
          ) : (
            <motion.div
              key="open"
              initial={{ rotate: 90, opacity: 0 }}
              animate={{ rotate: 0, opacity: 1 }}
              exit={{ rotate: -90, opacity: 0 }}
              transition={{ duration: 0.2 }}
            >
              <svg viewBox="0 0 24 24" className="w-8 h-8 fill-white">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
              </svg>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Notification Badge */}
        {!isOpen && (
          <motion.span
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            className="absolute -top-1 -right-1 w-5 h-5 bg-red-500 rounded-full text-[10px] font-bold flex items-center justify-center border-2 border-white"
          >
            1
          </motion.span>
        )}
      </motion.button>

      {/* Tooltip */}
      {!isOpen && (
        <motion.div
          initial={{ opacity: 0, x: 10 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 2 }}
          className="absolute bottom-5 right-20 bg-white px-4 py-2 rounded-full shadow-lg text-sm font-medium text-gray-700 whitespace-nowrap"
        >
          Yardıma mı ihtiyacınız var? 💬
          <div className="absolute right-[-6px] top-1/2 -translate-y-1/2 w-0 h-0 border-l-[6px] border-l-white border-y-[6px] border-y-transparent" />
        </motion.div>
      )}
    </div>
  );
}
