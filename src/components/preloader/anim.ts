export const opacity = {
  initial: {
    opacity: 0
  },
  enter: {
    opacity: 0.75,
    transition: { duration: 0.45, delay: 0.05 }
  }
};

export const slideUp = {
  initial: {
    y: 0
  },
  exit: {
    y: "-100%",
    transition: { duration: 0.55, ease: [0.76, 0, 0.24, 1], delay: 0.05 }
  }
};