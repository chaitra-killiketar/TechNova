import { motion } from 'framer-motion';
import { getIcon } from '@/utils/iconMap';

// Vertical animated workflow / flow diagram.
// steps: [{ icon, label, description }]
export default function Workflow({ steps, title }) {
  return (
    <div className="mx-auto max-w-2xl">
      {title && <p className="mb-8 text-center text-sm font-medium uppercase tracking-wider text-slate-400">{title}</p>}
      <div className="relative">
        {steps.map((step, i) => {
          const Icon = getIcon(step.icon);
          const isLast = i === steps.length - 1;
          return (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.4, delay: i * 0.12 }}
              className="relative flex items-center gap-5"
            >
              <div className="flex flex-col items-center">
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-brand-500 to-accent-500 text-white shadow-lg shadow-brand-500/20">
                  <Icon size={24} />
                </div>
                {!isLast && <div className="h-12 w-0.5 bg-gradient-to-b from-brand-500/60 to-transparent" />}
              </div>
              <div className={isLast ? 'pb-0' : 'pb-12'}>
                <h3 className="font-display text-lg font-semibold text-slate-900 dark:text-white">{step.label}</h3>
                <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">{step.description}</p>
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
