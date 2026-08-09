import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Rocket, ArrowLeft, Home } from 'lucide-react';
import useSeo from '@/hooks/useSeo';

export default function NotFound() {
  useSeo('404 | TechNova', 'The page you were looking for does not exist.');

  return (
    <section className="relative flex min-h-[70vh] items-center justify-center overflow-hidden">
      <div className="absolute inset-0 grid-bg" />
      <div className="absolute left-1/2 top-1/2 h-72 w-72 -translate-x-1/2 -translate-y-1/2 rounded-full bg-brand-500/20 blur-3xl animate-glow" />
      <div className="relative px-4 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <div className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-2xl bg-gradient-to-br from-brand-500 to-accent-500 text-white shadow-lg shadow-brand-500/30">
            <Rocket size={36} />
          </div>
          <h1 className="font-display text-7xl font-bold gradient-text sm:text-8xl">404</h1>
          <p className="mt-4 font-display text-xl font-semibold text-slate-900 dark:text-white">
            Looks like this technology doesn't exist yet.
          </p>
          <p className="mx-auto mt-3 max-w-md text-sm text-slate-600 dark:text-slate-400">
            The page you were looking for could not be found. Let's get you back to exploring real technology.
          </p>
          <Link
            to="/"
            className="mt-8 inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-brand-500 to-accent-500 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-brand-500/30 transition-transform hover:scale-105"
          >
            <Home size={16} /> Back to TechNova
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
