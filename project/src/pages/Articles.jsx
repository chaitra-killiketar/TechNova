import { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { Search } from 'lucide-react';
import Section, { Reveal } from '@/components/Section';
import SectionHeading from '@/components/SectionHeading';
import ArticleCard from '@/components/ArticleCard';
import { articles } from '@/data/articles';
import { getCategoryColor, getColor } from '@/utils/colors';
import useSeo from '@/hooks/useSeo';

const categories = ['All', 'AI', 'Cloud', 'Cybersecurity', 'Web Development', 'Future Tech'];

export default function Articles() {
  useSeo(
    'Articles | TechNova',
    'Browse and search TechNova articles across AI, cloud, cybersecurity, web development, and future tech.'
  );

  const [query, setQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState('All');

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return articles.filter((a) => {
      const matchesCategory = activeCategory === 'All' || a.category === activeCategory;
      const matchesQuery = !q || a.title.toLowerCase().includes(q) || a.description.toLowerCase().includes(q);
      return matchesCategory && matchesQuery;
    });
  }, [query, activeCategory]);

  return (
    <Section>
      <SectionHeading
        eyebrow="Articles"
        title="TechNova Article Library"
        description="Searchable, beginner-friendly articles across all five technology areas."
      />

      {/* Search + filters */}
      <div className="mx-auto mb-10 max-w-3xl">
        <div className="relative">
          <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search articles..."
            aria-label="Search articles"
            className="w-full rounded-xl border border-slate-200 bg-white py-3 pl-11 pr-4 text-sm text-slate-900 placeholder-slate-400 focus:border-brand-400 focus:outline-none focus:ring-2 focus:ring-brand-500/20 dark:border-slate-700 dark:bg-slate-800 dark:text-white"
          />
        </div>
        <div className="mt-4 flex flex-wrap gap-2">
          {categories.map((cat) => {
            const isActive = activeCategory === cat;
            const color = cat !== 'All' ? getColor(getCategoryColor(cat)) : null;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setActiveCategory(cat)}
                className={`rounded-full px-4 py-2 text-sm font-medium transition-colors ${
                  isActive
                    ? 'bg-brand-500 text-white shadow-sm'
                    : 'border border-slate-200 bg-white text-slate-600 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700'
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>
      </div>

      {/* Results */}
      {filtered.length === 0 ? (
        <p className="py-12 text-center text-slate-400">No articles found. Try a different search or category.</p>
      ) : (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((article, i) => (
            <ArticleCard key={article.id} article={article} index={i} />
          ))}
        </div>
      )}
      <p className="mt-8 text-center text-sm text-slate-400">{filtered.length} article{filtered.length !== 1 ? 's' : ''}</p>
    </Section>
  );
}
