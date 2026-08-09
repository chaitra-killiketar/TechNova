import { motion } from 'framer-motion';
import { getIcon } from '@/utils/iconMap';

// Shared page header/hero used by topic pages (AI, Cloud, etc.)
export default function PageHeader({ icon, title, subtitle, gradient = 'from-brand-500 to-accent-500' }) {
  const Icon = getIcon(icon);
  return (
    <section className="relative overflow-hidden border-b border-slate-200 dark:border-slate-800">
      <div className="absolute inset-0 grid-bg" />
      <div className={`absolute -left-20 top-0 h-64 w-64 rounded-full bg-gradient-to-br ${gradient} opacity-20 blur-3xl`} />
      <div className="relative mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="max-w-3xl"
        >
          <div className={`mb-5 flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br ${gradient} text-white shadow-lg`}>
            <Icon size={30} />
          </div>
          <h1 className="font-display text-4xl font-bold tracking-tight text-slate-900 sm:text-5xl dark:text-white">
            {title}
          </h1>
          <p className="mt-4 max-w-2xl text-lg leading-relaxed text-slate-600 dark:text-slate-400">
            {subtitle}
          </p>
        </motion.div>
      </div>
    </section>
  );
}
