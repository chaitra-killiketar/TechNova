import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import { getIcon } from '@/utils/iconMap';

// Card with a short summary that expands to reveal detailed bullet points.
export default function ExpandableCard({ item, index = 0, color = 'blue' }) {
  const [open, setOpen] = useState(false);
  const Icon = getIcon(item.icon);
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
      className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm dark:border-slate-800 dark:bg-slate-900/60"
    >
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        className="flex w-full items-center gap-4 p-5 text-left"
      >
        <div className={`flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-xl ${c}`}>
          <Icon size={22} />
        </div>
        <div className="flex-1">
          <h3 className="font-display text-base font-semibold text-slate-900 dark:text-white">{item.title}</h3>
          <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">{item.short}</p>
        </div>
        <motion.span animate={{ rotate: open ? 180 : 0 }} transition={{ duration: 0.2 }} className="text-slate-400">
          <ChevronDown size={20} />
        </motion.span>
      </button>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: 'easeInOut' }}
          >
            <ul className="space-y-2 px-5 pb-5 pl-20">
              {item.details.map((d, i) => (
                <li key={i} className="flex gap-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                  <span className={`mt-1.5 h-1.5 w-1.5 flex-shrink-0 rounded-full ${c.split(' ')[0]}`} />
                  <span>{d}</span>
                </li>
              ))}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
