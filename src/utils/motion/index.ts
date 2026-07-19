import { Variants, Transition } from 'framer-motion';

export const EASE_LUXURY = [0.16, 1, 0.3, 1] as const;
export const DURATION_STANDARD = 0.35;

export const transitionStandard: Transition = {
  duration: DURATION_STANDARD,
  ease: EASE_LUXURY,
};

export const fadeIn: Variants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: transitionStandard },
  exit: { opacity: 0, transition: { duration: 0.2, ease: EASE_LUXURY } },
};

export const slideUp: Variants = {
  hidden: { opacity: 0, y: 16 },
  visible: { opacity: 1, y: 0, transition: transitionStandard },
  exit: { opacity: 0, y: 8, transition: { duration: 0.2, ease: EASE_LUXURY } },
};

export const scaleIn: Variants = {
  hidden: { opacity: 0, scale: 0.96 },
  visible: { opacity: 1, scale: 1, transition: transitionStandard },
  exit: { opacity: 0, scale: 0.96, transition: { duration: 0.2, ease: EASE_LUXURY } },
};

export const drawerSlideRight: Variants = {
  hidden: { x: '100%' },
  visible: { x: 0, transition: { duration: 0.35, ease: EASE_LUXURY } },
  exit: { x: '100%', transition: { duration: 0.3, ease: EASE_LUXURY } },
};

export const modalFadeScale: Variants = {
  hidden: { opacity: 0, scale: 0.98, y: 10 },
  visible: { opacity: 1, scale: 1, y: 0, transition: transitionStandard },
  exit: { opacity: 0, scale: 0.98, y: 10, transition: { duration: 0.2, ease: EASE_LUXURY } },
};

export const toastSlide: Variants = {
  hidden: { opacity: 0, y: 20, scale: 0.95 },
  visible: { opacity: 1, y: 0, scale: 1, transition: transitionStandard },
  exit: { opacity: 0, y: 10, scale: 0.95, transition: { duration: 0.2, ease: EASE_LUXURY } },
};

export const staggerContainer = (staggerChildren: number = 0.08): Variants => ({
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren,
    },
  },
});
