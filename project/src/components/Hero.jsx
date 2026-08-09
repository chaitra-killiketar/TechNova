import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight, Brain, Cloud, Shield, Code, Rocket, Sparkles } from 'lucide-react';

// Animated futuristic hero for the home page.
export default function Hero() {
  const floating = [
    { icon: Brain, className: 'left-[6%] top-[18%]', delay: 0, color: 'text-blue-400' },
    { icon: Cloud, className: 'right-[8%] top-[14%]', delay: 0.4, color: 'text-cyan-400' },
    { icon: Shield, className: 'left-[12%] bottom-[16%]', delay: 0.8, color: 'text-emerald-400' },
    { icon: Code, className: 'right-[10%] bottom-[20%]', delay: 1.2, color: 'text-amber-400' },
    { icon: Rocket, className: 'left-[44%] top-[8%]', delay: 1.6, color: 'text-teal-400' },
    { icon: Sparkles, className: 'right-[40%] bottom-[8%]', delay: 2.0, color: 'text-brand-400' },
  ];

  return (
    <section className="relative overflow-hidden">
      {/* background */}
      <div className="absolute inset-0 grid-bg" />
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-white dark:to-slate-950" />
      <div className="absolute left-1/2 top-0 h-[400px] w-[600px] -translate-x-1/2 rounded-full bg-brand-500/20 blur-3xl animate-glow" />
      <div className="absolute right-[10%] bottom-0 h-[300px] w-[300px] rounded-full bg-accent-500/20 blur-3xl animate-glow" style={{ animationDelay: '2s' }} />

      {/* floating icons */}
      {floating.map((f, i) => (
        <motion.div
          key={i}
          className={`pointer-events-none absolute hidden ${f.className} ${f.color} opacity-30 md:block`}
          animate={{ y: [0, -18, 0] }}
          transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut', delay: f.delay }}
        >
          <f.icon size={40} />
        </motion.div>
      ))}

      <div className="relative mx-auto max-w-7xl px-4 py-24 sm:px-6 sm:py-32 lg:px-8 lg:py-40">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mx-auto max-w-3xl text-center"
        >
          <span className="mb-6 inline-flex items-center gap-2 rounded-full border border-brand-200 bg-brand-500/10 px-4 py-1.5 text-xs font-semibold text-brand-600 dark:border-brand-500/30 dark:text-brand-400">
            <Sparkles size={13} /> Interactive Technology Platform
          </span>
          <h1 className="font-display text-4xl font-bold leading-tight tracking-tight text-slate-900 sm:text-5xl lg:text-6xl dark:text-white">
            Explore the{' '}
            <span className="gradient-text">Technology</span>{' '}
            Shaping Tomorrow
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-slate-600 sm:text-lg dark:text-slate-400">
            Discover artificial intelligence, cloud computing, cybersecurity, web development, and emerging technologies through simple explanations, real-world examples, and interactive learning.
          </p>
          <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Link
              to="/ai"
              className="group inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-brand-500 to-accent-500 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-brand-500/30 transition-transform hover:scale-105"
            >
              Explore Technologies
              <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
            </Link>
            <Link
              to="/quiz"
              className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white/70 px-6 py-3 text-sm font-semibold text-slate-700 backdrop-blur transition-colors hover:bg-white dark:border-slate-700 dark:bg-slate-800/70 dark:text-slate-200 dark:hover:bg-slate-800"
            >
              Take the Quiz
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
