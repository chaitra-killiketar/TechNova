import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { getIcon } from '@/utils/iconMap';
import { getCategoryColor, getColor, getDifficultyClass } from '@/utils/colors';

// Technology card used in the Tech Explorer.
export default function ExplorerCard({ tech, index = 0 }) {
  const Icon = getIcon(tech.icon);
  const color = getColor(getCategoryColor(tech.category));

  return (
    <motion.div
      layout
      initial={{ opacity: 0, scale: 0.96 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.96 }}
      transition={{ duration: 0.3, delay: index * 0.03 }}
      whileHover={{ y: -6 }}
      className="group flex h-full flex-col rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition-all hover:shadow-xl dark:border-slate-800 dark:bg-slate-900/60"
    >
      <div className="flex items-center justify-between">
        <div className={`flex h-11 w-11 items-center justify-center rounded-xl ${color.bg} ${color.text}`}>
          <Icon size={20} />
        </div>
        <span className={`rounded-full px-2.5 py-1 text-xs font-medium ${getDifficultyClass(tech.difficulty)}`}>
          {tech.difficulty}
        </span>
      </div>
      <h3 className="mt-4 font-display text-base font-semibold text-slate-900 dark:text-white">
        {tech.name}
      </h3>
      <span className="mt-1 text-xs font-medium text-slate-400 dark:text-slate-500">
        {tech.category}
      </span>
      <p className="mt-2 flex-1 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
        {tech.description}
      </p>
      <Link
        to={tech.link}
        className={`mt-4 inline-flex items-center gap-1.5 text-sm font-medium ${color.text}`}
      >
        Learn More
        <ArrowRight size={15} className="transition-transform group-hover:translate-x-1" />
      </Link>
    </motion.div>
  );
}
