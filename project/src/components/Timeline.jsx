import { motion } from 'framer-motion';

// Vertical interactive timeline.
// items: [{ era, title, description, type }]
// type: 'historical' | 'emerging' (or any label) controls color.
export default function Timeline({ items }) {
  return (
    <div className="relative mx-auto max-w-3xl">
      <div className="absolute left-4 top-2 h-full w-0.5 bg-gradient-to-b from-brand-500 via-accent-500 to-transparent sm:left-1/2 sm:-translate-x-1/2" />
      <div className="space-y-8">
        {items.map((item, i) => {
          const isEmerging = item.type === 'emerging' || item.type === 'research' || item.type === 'longterm';
          const dotColor = isEmerging
            ? 'bg-accent-500 ring-accent-500/30'
            : 'bg-brand-500 ring-brand-500/30';
          const left = i % 2 === 0;
          return (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.4, delay: i * 0.08 }}
              className="relative flex items-start gap-6 sm:gap-0"
            >
              {/* dot */}
              <div className={`absolute left-4 top-2 z-10 h-3.5 w-3.5 -translate-x-1/2 rounded-full ring-4 ${dotColor} sm:left-1/2`} />
              {/* card */}
              <div className={`ml-12 w-full sm:ml-0 sm:w-1/2 ${left ? 'sm:pr-10 sm:text-right' : 'sm:ml-auto sm:pl-10'}`}>
                <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900/60">
                  <span className={`inline-block rounded-full px-2.5 py-1 text-xs font-semibold ${isEmerging ? 'bg-accent-500/15 text-accent-600 dark:text-accent-400' : 'bg-brand-500/15 text-brand-600 dark:text-brand-500'}`}>
                    {item.era}
                  </span>
                  <h3 className="mt-2 font-display text-base font-semibold text-slate-900 dark:text-white">{item.title}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-slate-600 dark:text-slate-400">{item.description}</p>
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
