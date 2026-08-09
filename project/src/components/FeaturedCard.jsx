import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { getIcon } from '@/utils/iconMap';
import { getCategoryColor, getColor } from '@/utils/colors';

// Featured topic card for the home page.
export default function FeaturedCard({ topic, index = 0 }) {
  const Icon = getIcon(topic.icon);
  const color = getColor(getCategoryColor(topic.category));

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.4, delay: index * 0.06 }}
      whileHover={{ y: -6 }}
      className="group h-full"
    >
      <Link
        to={topic.link}
        className={`flex h-full flex-col rounded-2xl border ${color.border} bg-white p-6 shadow-sm transition-all hover:shadow-xl dark:bg-slate-900/60 dark:backdrop-blur`}
      >
        <div className="flex items-center justify-between">
          <div className={`flex h-12 w-12 items-center justify-center rounded-xl ${color.bg} ${color.text}`}>
            <Icon size={22} />
          </div>
          <span className="rounded-full bg-slate-100 px-2.5 py-1 text-xs font-medium text-slate-500 dark:bg-slate-800 dark:text-slate-400">
            {topic.category}
          </span>
        </div>
        <h3 className="mt-4 font-display text-lg font-semibold text-slate-900 dark:text-white">
          {topic.title}
        </h3>
        <p className="mt-2 flex-1 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
          {topic.description}
        </p>
        <span className={`mt-4 inline-flex items-center gap-1.5 text-sm font-medium ${color.text}`}>
          Learn More
          <ArrowRight size={15} className="transition-transform group-hover:translate-x-1" />
        </span>
      </Link>
    </motion.div>
  );
}
