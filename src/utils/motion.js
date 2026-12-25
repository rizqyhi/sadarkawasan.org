// One set of timings, so everything on the site moves the same way.
// Visitors who ask their device for less motion are served by <MotionConfig> in App.vue and by shouldAnimate().
export const settle = { type: 'spring', visualDuration: 0.35, bounce: 0.15 }
export const slide = { type: 'spring', visualDuration: 0.25, bounce: 0.1 }
export const land = { type: 'spring', visualDuration: 0.35, bounce: 0.4 }
export const leave = { duration: 0.12, ease: 'easeIn' }

// For animate(), which does not know about <MotionConfig>
export const shouldAnimate = () => !window.matchMedia('(prefers-reduced-motion: reduce)').matches
