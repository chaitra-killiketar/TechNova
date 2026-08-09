import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, Clock, ExternalLink, Check, ArrowRight } from 'lucide-react';
import Section, { Reveal } from '@/components/Section';
import ArticleCard from '@/components/ArticleCard';
import { getIcon } from '@/utils/iconMap';
import { getCategoryColor, getColor } from '@/utils/colors';
import { articles } from '@/data/articles';
import useSeo from '@/hooks/useSeo';
import NotFound from './NotFound';

export default function ArticleDetail() {
  const { id } = useParams();
  const article = articles.find((a) => a.id === id);

  // SEO title set below once we know the article exists.
  useSeo(
    article ? `${article.title} | TechNova` : 'Article Not Found | TechNova',
    article ? article.description : 'The requested article could not be found.'
  );

  if (!article) return <NotFound />;

  const Icon = getIcon(article.icon);
  const color = getColor(getCategoryColor(article.category));
  const related = articles
    .filter((a) => a.category === article.category && a.id !== article.id)
    .slice(0, 3);

  return (
    <article>
      {/* Header */}
      <section className="relative overflow-hidden border-b border-slate-200 dark:border-slate-800">
        <div className="absolute inset-0 grid-bg" />
        <div className={`absolute -left-20 top-0 h-64 w-64 rounded-full bg-gradient-to-br ${color.gradient} opacity-20 blur-3xl`} />
        <div className="relative mx-auto max-w-4xl px-4 py-14 sm:px-6 lg:px-8">
          <Link
            to="/articles"
            className="mb-6 inline-flex items-center gap-2 text-sm font-medium text-slate-600 transition-colors hover:text-brand-600 dark:text-slate-400 dark:hover:text-brand-400"
          >
            <ArrowLeft size={16} /> Back to Articles
          </Link>
          <div className="flex items-center gap-3">
            <div className={`flex h-12 w-12 items-center justify-center rounded-xl ${color.bg} ${color.text}`}>
              <Icon size={22} />
            </div>
            <span className={`rounded-full px-3 py-1 text-xs font-medium ${color.bg} ${color.text}`}>{article.category}</span>
          </div>
          <h1 className="mt-5 font-display text-3xl font-bold leading-tight tracking-tight text-slate-900 sm:text-4xl dark:text-white">
            {article.title}
          </h1>
          <p className="mt-3 text-base text-slate-600 dark:text-slate-400">{article.description}</p>
          <span className="mt-4 inline-flex items-center gap-1.5 text-sm text-slate-400">
            <Clock size={14} /> {article.readingTime}
          </span>
        </div>
      </section>

      {/* Body */}
      <Section>
        <div className="mx-auto max-w-3xl">
          {article.content.map((section, i) => (
            <Reveal key={i} delay={i * 0.05}>
              <section className="mb-8">
                <h2 className="font-display text-xl font-semibold text-slate-900 dark:text-white">{section.heading}</h2>
                {section.paragraphs.map((p, j) => (
                  <p key={j} className="mt-3 text-base leading-relaxed text-slate-600 dark:text-slate-400">{p}</p>
                ))}
              </section>
            </Reveal>
          ))}

          {/* Key points */}
          <Reveal>
            <div className="my-8 rounded-2xl border border-slate-200 bg-slate-50/50 p-6 dark:border-slate-800 dark:bg-slate-900/60">
              <h2 className="font-display text-lg font-semibold text-slate-900 dark:text-white">Key Points</h2>
              <ul className="mt-4 space-y-2.5">
                {article.keyPoints.map((point, i) => (
                  <li key={i} className="flex gap-2.5 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                    <Check size={18} className={`mt-0.5 flex-shrink-0 ${color.text}`} />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>

          {/* Related technologies */}
          {article.relatedTechnologies?.length > 0 && (
            <Reveal>
              <div className="my-8">
                <h2 className="font-display text-lg font-semibold text-slate-900 dark:text-white">Related Technologies</h2>
                <div className="mt-3 flex flex-wrap gap-2">
                  {article.relatedTechnologies.map((t) => (
                    <span key={t} className="rounded-full bg-slate-100 px-3 py-1.5 text-sm text-slate-600 dark:bg-slate-800 dark:text-slate-300">
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </Reveal>
          )}

          {/* External resources */}
          {article.resources?.length > 0 && (
            <Reveal>
              <div className="my-8">
                <h2 className="font-display text-lg font-semibold text-slate-900 dark:text-white">External Resources</h2>
                <div className="mt-3 flex flex-wrap gap-3">
                  {article.resources.map((r) => (
                    <a
                      key={r.url}
                      href={r.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-medium text-slate-700 transition-colors hover:border-brand-300 hover:text-brand-600 dark:border-slate-700 dark:bg-slate-800/60 dark:text-slate-200 dark:hover:text-brand-400"
                    >
                      {r.label} <ExternalLink size={13} className="text-slate-400" />
                    </a>
                  ))}
                </div>
              </div>
            </Reveal>
          )}
        </div>
      </Section>

      {/* Related articles */}
      {related.length > 0 && (
        <section className="border-t border-slate-200 bg-slate-50/50 py-16 dark:border-slate-800 dark:bg-slate-900/30">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="mb-8 flex items-center justify-between">
              <h2 className="font-display text-2xl font-bold text-slate-900 dark:text-white">Related Articles</h2>
              <Link to="/articles" className="inline-flex items-center gap-1.5 text-sm font-medium text-brand-600 dark:text-brand-400">
                All Articles <ArrowRight size={15} />
              </Link>
            </div>
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {related.map((a, i) => (
                <ArticleCard key={a.id} article={a} index={i} />
              ))}
            </div>
          </div>
        </section>
      )}
    </article>
  );
}
