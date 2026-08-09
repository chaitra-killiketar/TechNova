import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import Hero from '@/components/Hero';
import Section, { Reveal } from '@/components/Section';
import SectionHeading from '@/components/SectionHeading';
import TechnologyCard from '@/components/TechnologyCard';
import FeaturedCard from '@/components/FeaturedCard';
import InfoCard from '@/components/InfoCard';
import AnimatedCounter from '@/components/AnimatedCounter';
import FAQ from '@/components/FAQ';
import { getIcon } from '@/utils/iconMap';
import { categories, featuredTopics, impactAreas, faqItems } from '@/data/categories';
import { siteStats } from '@/utils/stats';
import useSeo from '@/hooks/useSeo';

export default function Home() {
  useSeo(
    'TechNova | Explore the Technology Shaping Tomorrow',
    'TechNova is an interactive educational platform that helps students and technology enthusiasts understand modern technologies through simple explanations, real-world examples, and interactive learning.'
  );

  return (
    <>
      <Hero />

      {/* Technology Categories */}
      <Section id="categories">
        <SectionHeading
          eyebrow="Technology Categories"
          title="Five Core Areas of Modern Technology"
          description="Explore the five major fields shaping our digital world. Each area connects to a dedicated page with detailed explanations and real-world examples."
        />
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {categories.map((cat, i) => (
            <TechnologyCard key={cat.id} category={cat} index={i} />
          ))}
        </div>
      </Section>

      {/* Stats */}
      <section className="border-y border-slate-200 bg-slate-50/50 py-16 dark:border-slate-800 dark:bg-slate-900/30">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {siteStats.map((stat, i) => {
              const Icon = getIcon(stat.icon);
              return (
                <Reveal key={i} delay={i * 0.08}>
                  <div className="flex flex-col items-center rounded-2xl border border-slate-200 bg-white p-8 text-center shadow-sm dark:border-slate-800 dark:bg-slate-900/60">
                    <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-brand-500/15 to-accent-500/15 text-brand-600 dark:text-brand-400">
                      <Icon size={26} />
                    </div>
                    <div className="font-display text-4xl font-bold text-slate-900 dark:text-white">
                      <AnimatedCounter value={stat.value} suffix={stat.suffix || ''} />
                    </div>
                    <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">{stat.label}</p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* Featured Topics */}
      <Section id="featured">
        <SectionHeading
          eyebrow="Featured Topics"
          title="Start Exploring Popular Technologies"
          description="Hand-picked topics to begin your learning journey across AI, cloud, cybersecurity, web development, and future tech."
        />
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {featuredTopics.map((topic, i) => (
            <FeaturedCard key={topic.id} topic={topic} index={i} />
          ))}
        </div>
      </Section>

      {/* Why Technology Matters */}
      <section className="border-y border-slate-200 bg-slate-50/50 py-16 dark:border-slate-800 dark:bg-slate-900/30">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Why It Matters"
            title="How Technology Shapes Our World"
            description="Technology touches nearly every part of modern life. Here are some of the areas it transforms most."
          />
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {impactAreas.map((area, i) => (
              <InfoCard
                key={area.title}
                icon={area.icon}
                title={area.title}
                description={area.description}
                index={i}
                color="blue"
              />
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <Section id="faq">
        <SectionHeading
          eyebrow="FAQ"
          title="Frequently Asked Questions"
          description="Quick answers to common questions about the technologies covered on TechNova."
        />
        <FAQ items={faqItems} />
      </Section>

      {/* CTA */}
      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-brand-600 via-brand-500 to-accent-500 p-10 text-center text-white shadow-2xl shadow-brand-500/30 sm:p-16">
              <div className="absolute inset-0 grid-bg opacity-20" />
              <div className="relative">
                <h2 className="font-display text-3xl font-bold sm:text-4xl">Ready to Test Your Knowledge?</h2>
                <p className="mx-auto mt-4 max-w-xl text-white/90">
                  Take the TechNova quiz with 15 questions across AI, cloud, cybersecurity, web development, and future tech.
                </p>
                <Link
                  to="/quiz"
                  className="mt-8 inline-flex items-center gap-2 rounded-xl bg-white px-6 py-3 text-sm font-semibold text-brand-600 transition-transform hover:scale-105"
                >
                  Take the Quiz
                  <ArrowRight size={16} />
                </Link>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
