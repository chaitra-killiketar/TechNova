import { Link } from 'react-router-dom';
import { Hexagon, Github, Twitter, Linkedin } from 'lucide-react';
import { footerResources } from '@/data/resources';

const navLinks = [
  { to: '/', label: 'Home' },
  { to: '/ai', label: 'AI' },
  { to: '/cloud', label: 'Cloud' },
  { to: '/cybersecurity', label: 'Cybersecurity' },
  { to: '/web-development', label: 'Web Development' },
  { to: '/future-tech', label: 'Future Tech' },
  { to: '/articles', label: 'Articles' },
  { to: '/quiz', label: 'Quiz' },
  { to: '/about', label: 'About' },
];

export default function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-950">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-3">
          {/* Brand */}
          <div>
            <Link to="/" className="flex items-center gap-2">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-brand-500 to-accent-500 text-white">
                <Hexagon size={18} />
              </span>
              <span className="font-display text-lg font-bold text-slate-900 dark:text-white">TechNova</span>
            </Link>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-slate-600 dark:text-slate-400">
              Explore the Technology Shaping Tomorrow.
            </p>
            <div className="mt-5 flex gap-2">
              {[Github, Twitter, Linkedin].map((Icon, i) => (
                <span key={i} className="flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 text-slate-400 dark:border-slate-700">
                  <Icon size={16} />
                </span>
              ))}
            </div>
          </div>

          {/* Navigation */}
          <div>
            <h3 className="font-display text-sm font-semibold uppercase tracking-wider text-slate-900 dark:text-white">Navigation</h3>
            <ul className="mt-4 grid grid-cols-2 gap-x-4 gap-y-2.5">
              {navLinks.map((link) => (
                <li key={link.to}>
                  <Link to={link.to} className="text-sm text-slate-600 transition-colors hover:text-brand-600 dark:text-slate-400 dark:hover:text-brand-400">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h3 className="font-display text-sm font-semibold uppercase tracking-wider text-slate-900 dark:text-white">Resources</h3>
            <ul className="mt-4 space-y-2.5">
              {footerResources.map((r) => (
                <li key={r.url}>
                  <a href={r.url} target="_blank" rel="noopener noreferrer" className="text-sm text-slate-600 transition-colors hover:text-brand-600 dark:text-slate-400 dark:hover:text-brand-400">
                    {r.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-4 border-t border-slate-200 pt-6 sm:flex-row dark:border-slate-800">
          <p className="text-sm text-slate-500 dark:text-slate-400">© 2026 TechNova</p>
          <p className="text-sm text-slate-400 dark:text-slate-500">Educational technology project.</p>
        </div>
      </div>
    </footer>
  );
}
