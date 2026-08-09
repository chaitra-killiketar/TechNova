import { motion } from 'framer-motion';
import { getIcon } from '@/utils/iconMap';

// Reusable info card with an icon, title, and description.
// Used for impact areas, applications, benefits, best practices, etc.
export default function InfoCard({ icon, title, description, index = 0, color = 'blue' }) {
  const Icon = getIcon(icon);
  const colorMap = {
    blue: 'text-blue-600 dark:text-blue-400 bg-blue-500/10 dark:bg-blue-500/15',
    cyan: 'text-cyan-600 dark:text-cyan-400 bg-cyan-500/10 dark:bg-cyan-500/15',
    emerald: 'text-emerald-600 dark:text-emerald-400 bg-emerald-500/10 dark:bg-emerald-500/15',
    amber: 'text-amber-600 dark:text-amber-400 bg-amber-500/10 dark:bg-amber-500/15',
    teal: 'text-teal-600 dark:text-teal-400 bg-teal-500/10 dark:bg-teal-500/15',
    slate: 'text-slate-600 dark:text-slate-300 bg-slate-500/10 dark:bg-slate-500/15',
  };
  const c = colorMap[color] || colorMap.blue;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.35, delay: index * 0.05 }}
      whileHover={{ y: -4 }}
      className="group flex h-full flex-col rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition-all hover:shadow-lg dark:border-slate-800 dark:bg-slate-900/60"
    >
      <div className={`mb-4 flex h-12 w-12 items-center justify-center rounded-xl ${c}`}>
        <Icon size={22} />
      </div>
      <h3 className="font-display text-base font-semibold text-slate-900 dark:text-white">{title}</h3>
      <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">{description}</p>
    </motion.div>
  );
}
