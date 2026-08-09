import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { getIcon } from '@/utils/iconMap';
import { getColor } from '@/utils/colors';

// Large interactive technology category card (used on the home page).
export default function TechnologyCard({ category, index = 0 }) {
  const Icon = getIcon(category.icon);
  const color = getColor(category.color);

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.4, delay: index * 0.08 }}
      whileHover={{ y: -6 }}
    >
      <Link
        to={category.route}
        className={`group relative flex h-full flex-col overflow-hidden rounded-2xl border ${color.border} bg-white p-6 shadow-sm transition-all hover:shadow-xl dark:bg-slate-900/60 dark:backdrop-blur`}
      >
        <div className={`absolute -right-12 -top-12 h-32 w-32 rounded-full bg-gradient-to-br ${color.gradient} opacity-10 blur-2xl transition-opacity group-hover:opacity-20`} />
        <div className={`mb-5 flex h-14 w-14 items-center justify-center rounded-xl ${color.bg} ${color.text}`}>
          <Icon size={26} />
        </div>
        <h3 className="font-display text-xl font-semibold text-slate-900 dark:text-white">
          {category.name}
        </h3>
        <p className="mt-3 flex-1 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
          {category.description}
        </p>
        <span className={`mt-5 inline-flex items-center gap-1.5 text-sm font-medium ${color.text}`}>
          Explore {category.shortName}
          <ArrowRight size={15} className="transition-transform group-hover:translate-x-1" />
        </span>
      </Link>
    </motion.div>
  );
}
