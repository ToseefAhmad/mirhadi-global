export const animationConfig = {
  duration: {
    fast: 0.3,
    normal: 0.5,
    slow: 0.8,
    hero: 1.2,
  },
  ease: {
    smooth: [0.25, 0.1, 0.25, 1] as const,
    out: [0.16, 1, 0.3, 1] as const,
    inOut: [0.65, 0, 0.35, 1] as const,
  },
  stagger: {
    children: 0.08,
    cards: 0.1,
    words: 0.06,
  },
  viewport: {
    once: true,
    margin: "-60px",
    amount: 0.15 as const,
  },
  reducedMotion: {
    transition: { duration: 0.01 },
  },
} as const;

export const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0 },
};

export const fadeIn = {
  hidden: { opacity: 0 },
  visible: { opacity: 1 },
};

export const scaleIn = {
  hidden: { opacity: 0, scale: 0.95 },
  visible: { opacity: 1, scale: 1 },
};

export const slideInLeft = {
  hidden: { opacity: 0, x: -24 },
  visible: { opacity: 1, x: 0 },
};

export const slideInRight = {
  hidden: { opacity: 0, x: 24 },
  visible: { opacity: 1, x: 0 },
};
