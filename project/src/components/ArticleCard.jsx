import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Clock, ArrowRight } from 'lucide-react';
import { getIcon } from '@/utils/iconMap';
import { getCategoryColor, getColor } from '@/utils/colors';

// Article card used in the articles list and related-articles sections.
export default function ArticleCard({ article, index = 0 }) {
  const Icon = getIcon(article.icon);
  const color = getColor(getCategoryColor(article.category));

  return (
    <motion.article
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.4, delay: index * 0.05 }}
      whileHover={{ y: -6 }}
      className="group flex h-full flex-col rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition-all hover:shadow-xl dark:border-slate-800 dark:bg-slate-900/60"
    >
      <div className="flex items-center justify-between">
        <div className={`flex h-11 w-11 items-center justify-center rounded-xl ${color.bg} ${color.text}`}>
          <Icon size={20} />
        </div>
        <span className={`rounded-full px-2.5 py-1 text-xs font-medium ${color.bg} ${color.text}`}>
          {article.category}
        </span>
      </div>
      <h3 className="mt-4 font-display text-lg font-semibold leading-snug text-slate-900 dark:text-white">
        {article.title}
      </h3>
      <p className="mt-2 flex-1 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
        {article.description}
      </p>
      <div className="mt-5 flex items-center justify-between">
        <span className="inline-flex items-center gap-1.5 text-xs text-slate-400 dark:text-slate-500">
          <Clock size={13} /> {article.readingTime}
        </span>
        <Link
          to={`/articles/${article.id}`}
          className={`inline-flex items-center gap-1.5 text-sm font-medium ${color.text}`}
        >
          Read Article
          <ArrowRight size={15} className="transition-transform group-hover:translate-x-1" />
        </Link>
      </div>
    </motion.article>
  );
}
