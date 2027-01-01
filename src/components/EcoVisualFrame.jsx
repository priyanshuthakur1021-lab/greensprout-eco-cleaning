'use client';

import Image from 'next/image';
import { motion, useReducedMotion } from 'framer-motion';

const RATIO_CLASSES = {
  hero: 'aspect-[4/3] sm:aspect-[16/11]',
  card: 'aspect-[4/3]',
  wide: 'aspect-[16/10]',
};

export default function EcoVisualFrame({
  src,
  alt,
  ratio = 'card',
  priority = false,
  sizes = '(max-width: 768px) 100vw, 50vw',
  className = '',
}) {
  const prefersReducedMotion = useReducedMotion();
  const hasCustomSizing = /\b(aspect-auto|h-\[|h-full)\b/.test(className);
  const ratioClass = hasCustomSizing
    ? ''
    : RATIO_CLASSES[ratio] || RATIO_CLASSES.card;

  return (
    <motion.div
      initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
      whileInView={prefersReducedMotion ? undefined : { opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 'some' }}
      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
      className={`group relative w-full overflow-hidden rounded-2xl border border-[#1B4332]/10 bg-[#F1F5F2] dark:border-[#52B788]/20 dark:bg-[#16261D] ${ratioClass} ${className}`}
    >
      <Image
        src={src}
        alt={alt}
        fill
        priority={priority}
        sizes={sizes}
        className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.02]"
      />
    </motion.div>
  );
}