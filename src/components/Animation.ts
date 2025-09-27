import type { Easing } from "framer-motion";


export const parentSlideUpVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.3, // each child will animate with 0.3s delay
    },
  },
};

export const childSlideUpVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.8,
     ease: [0.25, 0.1, 0.25, 1] as Easing,
    },
  },
};


export const zoomOutVariants = {
  hidden: { scale: 1.2, opacity: 0 }, // Start slightly zoomed in and invisible
  visible: {
    scale: 1, // Zoom out to normal
    opacity: 1,
    transition: {
      duration: 1,
      ease: [0.25, 0.1, 0.25, 1] as Easing, // smooth cubic easing
    },
  },
};


export const parentStaggerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.4, // delay between children
    },
  },
};

export const fadeInUpVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 1,
      ease: [0.25, 0.1, 0.25, 1] as Easing,
    },
  },
};



