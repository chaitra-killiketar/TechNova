import { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Search } from 'lucide-react';
import Section from '@/components/Section';
import SectionHeading from '@/components/SectionHeading';
import ExplorerCard from '@/components/ExplorerCard';
import { technologies } from '@/data/technologies';
import useSeo from '@/hooks/useSeo';

const categories = ['All', 'AI', 'Cloud', 'Cybersecurity', 'Web Development', 'Future Tech'];

export default function Explorer() {
  useSeo(
    'Tech Explorer | TechNova',
    'Search and filter technologies across AI, cloud, cybersecurity, web development, and future tech.'
  );

  const [query, setQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState('All');

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return technologies.filter((t) => {
      const matchesCategory = activeCategory === 'All' || t.category === activeCategory;
      const matchesQuery = !q || t.name.toLowerCase().includes(q) || t.description.toLowerCase().includes(q);
      return matchesCategory && matchesQuery;
    });
  }, [query, activeCategory]);

  return (
    <Section>
      <SectionHeading
        eyebrow="Tech Explorer"
        title="Explore Technology"
        description="Search and filter across every technology covered on TechNova."
      />

      {/* Search */}
      <div className="mx-auto mb-6 max-w-2xl">
        <div className="relative">
          <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search technologies..."
            aria-label="Search technologies"
            className="w-full rounded-xl border border-slate-200 bg-white py-3 pl-11 pr-4 text-sm text-slate-900 placeholder-slate-400 focus:border-brand-400 focus:outline-none focus:ring-2 focus:ring-brand-500/20 dark:border-slate-700 dark:bg-slate-800 dark:text-white"
          />
        </div>
      </div>

      {/* Filters */}
      <div className="mb-10 flex flex-wrap justify-center gap-2">
        {categories.map((cat) => (
          <button
            key={cat}
            type="button"
            onClick={() => setActiveCategory(cat)}
            className={`rounded-full px-4 py-2 text-sm font-medium transition-colors ${
              activeCategory === cat
                ? 'bg-brand-500 text-white shadow-sm'
                : 'border border-slate-200 bg-white text-slate-600 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Results */}
      {filtered.length === 0 ? (
        <p className="py-12 text-center text-slate-400">No technologies found. Try a different search or category.</p>
      ) : (
        <motion.div layout className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          <AnimatePresence mode="popLayout">
            {filtered.map((tech, i) => (
              <ExplorerCard key={tech.id} tech={tech} index={i} />
            ))}
          </AnimatePresence>
        </motion.div>
      )}
      <p className="mt-8 text-center text-sm text-slate-400">{filtered.length} technolog{filtered.length !== 1 ? 'ies' : 'y'}</p>
    </Section>
  );
}
