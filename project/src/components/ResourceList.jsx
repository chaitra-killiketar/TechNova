import { ExternalLink } from 'lucide-react';

// Small reusable list of external resource links.
export default function ResourceList({ resources }) {
  return (
    <div className="flex flex-wrap gap-3">
      {resources.map((r) => (
        <a
          key={r.url}
          href={r.url}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-medium text-slate-700 transition-colors hover:border-brand-300 hover:text-brand-600 dark:border-slate-700 dark:bg-slate-800/60 dark:text-slate-200 dark:hover:border-brand-500/40 dark:hover:text-brand-400"
        >
          {r.label}
          <ExternalLink size={14} className="text-slate-400" />
        </a>
      ))}
    </div>
  );
}
