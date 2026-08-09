import { useEffect, useMemo, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Search as SearchIcon, X, FileText, Cpu, Layers } from 'lucide-react';
import { technologies } from '@/data/technologies';
import { articles } from '@/data/articles';
import { categories } from '@/data/categories';

// Global search modal. Searches technologies, articles, and categories.
// Triggered from the navbar via the onOpen/onClose controlled `open` prop.
export default function SearchModal({ open, onClose }) {
  const [query, setQuery] = useState('');
  const inputRef = useRef(null);
  const navigate = useNavigate();

  useEffect(() => {
    if (open) {
      setQuery('');
      setTimeout(() => inputRef.current?.focus(), 60);
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => { document.body.style.overflow = ''; };
  }, [open]);

  useEffect(() => {
    const onKey = (e) => { if (e.key === 'Escape') onClose(); };
    if (open) window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return { technologies: [], articles: [], categories: [] };
    return {
      technologies: technologies
        .filter((t) => t.name.toLowerCase().includes(q) || t.description.toLowerCase().includes(q) || t.category.toLowerCase().includes(q))
        .slice(0, 6),
      articles: articles
        .filter((a) => a.title.toLowerCase().includes(q) || a.description.toLowerCase().includes(q) || a.category.toLowerCase().includes(q))
        .slice(0, 6),
      categories: categories
        .filter((c) => c.name.toLowerCase().includes(q) || c.shortName.toLowerCase().includes(q) || c.description.toLowerCase().includes(q))
        .slice(0, 4),
    };
  }, [query]);

  const total = results.technologies.length + results.articles.length + results.categories.length;

  const go = (path) => {
    onClose();
    navigate(path);
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-[100] flex items-start justify-center bg-slate-900/60 p-4 backdrop-blur-sm sm:pt-24"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, y: -20, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -20, scale: 0.98 }}
            transition={{ duration: 0.22 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-2xl overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl dark:border-slate-700 dark:bg-slate-900"
          >
            <div className="flex items-center gap-3 border-b border-slate-200 px-5 dark:border-slate-700">
              <SearchIcon size={20} className="flex-shrink-0 text-slate-400" />
              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search technologies, articles, categories..."
                className="flex-1 bg-transparent py-4 text-base text-slate-900 placeholder-slate-400 focus:outline-none dark:text-white"
                aria-label="Search TechNova"
              />
              <button type="button" onClick={onClose} aria-label="Close search" className="flex-shrink-0 rounded-lg p-1.5 text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800">
                <X size={20} />
              </button>
            </div>

            <div className="max-h-[60vh] overflow-y-auto p-3">
              {query.trim() === '' ? (
                <p className="px-3 py-8 text-center text-sm text-slate-400">Start typing to search across TechNova.</p>
              ) : total === 0 ? (
                <p className="px-3 py-8 text-center text-sm text-slate-400">No results for "{query}".</p>
              ) : (
                <div className="space-y-1">
                  {results.categories.map((c) => (
                    <button key={c.id} onClick={() => go(c.route)} className="flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left hover:bg-slate-100 dark:hover:bg-slate-800">
                      <Layers size={18} className="flex-shrink-0 text-brand-500" />
                      <div>
                        <p className="text-sm font-medium text-slate-900 dark:text-white">{c.name}</p>
                        <p className="text-xs text-slate-400">Category</p>
                      </div>
                    </button>
                  ))}
                  {results.technologies.map((t) => (
                    <button key={t.id} onClick={() => go(t.link)} className="flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left hover:bg-slate-100 dark:hover:bg-slate-800">
                      <Cpu size={18} className="flex-shrink-0 text-accent-500" />
                      <div className="min-w-0">
                        <p className="truncate text-sm font-medium text-slate-900 dark:text-white">{t.name}</p>
                        <p className="truncate text-xs text-slate-400">{t.category} · Technology</p>
                      </div>
                    </button>
                  ))}
                  {results.articles.map((a) => (
                    <button key={a.id} onClick={() => go(`/articles/${a.id}`)} className="flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left hover:bg-slate-100 dark:hover:bg-slate-800">
                      <FileText size={18} className="flex-shrink-0 text-amber-500" />
                      <div className="min-w-0">
                        <p className="truncate text-sm font-medium text-slate-900 dark:text-white">{a.title}</p>
                        <p className="truncate text-xs text-slate-400">{a.category} · Article</p>
                      </div>
                    </button>
                  ))}
                </div>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
