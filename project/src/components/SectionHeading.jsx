import { motion } from 'framer-motion';

// Reusable section heading with optional eyebrow label and centered or left alignment.
export default function SectionHeading({ eyebrow, title, description, align = 'center', gradient = false }) {
  const alignment = align === 'center' ? 'text-center mx-auto' : 'text-left';
  return (
    <div className={`max-w-2xl ${alignment} mb-12`}>
      {eyebrow && (
        <span className="mb-3 inline-block rounded-full bg-brand-500/10 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-brand-600 dark:text-brand-500">
          {eyebrow}
        </span>
      )}
      <motion.h2
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-80px' }}
        transition={{ duration: 0.4 }}
        className={`font-display text-3xl font-bold tracking-tight sm:text-4xl ${gradient ? 'gradient-text' : 'text-slate-900 dark:text-white'}`}
      >
        {title}
      </motion.h2>
      {description && (
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.4, delay: 0.1 }}
          className="mt-4 text-base leading-relaxed text-slate-600 dark:text-slate-400"
        >
          {description}
        </motion.p>
      )}
    </div>
  );
}
