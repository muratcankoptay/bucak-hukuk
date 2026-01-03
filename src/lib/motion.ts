// Performans optimize edilmiş motion ayarları
export const reducedMotion = {
  initial: { opacity: 0 },
  animate: { opacity: 1 },
  exit: { opacity: 0 },
};

// Lazy animation variants - daha hafif animasyonlar
export const fadeInUp = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.5 },
};

export const fadeIn = {
  initial: { opacity: 0 },
  animate: { opacity: 1 },
  transition: { duration: 0.4 },
};

export const staggerContainer = {
  animate: {
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.1,
    },
  },
};

export const staggerItem = {
  initial: { opacity: 0, y: 15 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.4 },
};

// Viewport ayarları - daha geç tetikleme
export const viewportConfig = {
  once: true,
  margin: '-50px',
  amount: 0.1,
};

// Performans optimize edilmiş transition
export const smoothTransition = {
  type: 'tween',
  ease: [0.25, 0.1, 0.25, 1],
  duration: 0.4,
};

// GPU hızlandırma için will-change
export const gpuAccelerated = {
  style: { willChange: 'transform, opacity' },
};
