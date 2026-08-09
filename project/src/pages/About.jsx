import { Link } from 'react-router-dom';
import { ArrowRight, GraduationCap, Lightbulb, Globe, BookOpen, Target, Heart } from 'lucide-react';
import PageHeader from '@/components/PageHeader';
import Section, { Reveal } from '@/components/Section';
import SectionHeading from '@/components/SectionHeading';
import InfoCard from '@/components/InfoCard';
import FAQ from '@/components/FAQ';
import { faqItems } from '@/data/categories';
import useSeo from '@/hooks/useSeo';

const values = [
  { icon: 'GraduationCap', title: 'Education First', description: 'Every explanation is designed for beginners — clear, simple, and free of unnecessary jargon.' },
  { icon: 'Lightbulb', title: 'Practical Understanding', description: 'We focus on what a technology is, how it works, and where it is used in the real world.' },
  { icon: 'Globe', title: 'Free & Accessible', description: 'TechNova is a free educational resource accessible to anyone with an internet connection.' },
  { icon: 'BookOpen', title: 'Separate Content from Code', description: 'All content lives in editable data files, so it can be updated without touching the application.' },
];

export default function About() {
  useSeo(
    'About | TechNova',
    'TechNova is a free educational platform helping students and technology enthusiasts understand modern technology.'
  );

  return (
    <>
      <PageHeader
        icon="Rocket"
        title="About TechNova"
        subtitle="An interactive educational platform for exploring modern technology."
        gradient="from-brand-500 to-accent-500"
      />

      {/* Mission */}
      <Section>
        <div className="grid gap-8 lg:grid-cols-3">
          <Reveal className="lg:col-span-1">
            <h2 className="font-display text-2xl font-bold text-slate-900 dark:text-white">Our Mission</h2>
          </Reveal>
          <Reveal delay={0.1} className="space-y-4 lg:col-span-2">
            <p className="text-base leading-relaxed text-slate-600 dark:text-slate-400">
              TechNova was created to help students and technology enthusiasts understand modern technologies — artificial intelligence, cloud computing, cybersecurity, web development, and emerging future tech — through simple explanations, real-world examples, and interactive learning tools.
            </p>
            <p className="text-base leading-relaxed text-slate-600 dark:text-slate-400">
              We believe technology education should be accessible to everyone. Whether you are a student just starting out or a curious learner exploring a new field, TechNova breaks down complex topics into approachable, bite-sized explanations.
            </p>
            <p className="text-base leading-relaxed text-slate-600 dark:text-slate-400">
              This is an educational project. It is not affiliated with, endorsed by, or sponsored by any company or organization mentioned on the site.
            </p>
          </Reveal>
        </div>
      </Section>

      {/* Values */}
      <section className="border-y border-slate-200 bg-slate-50/50 py-16 dark:border-slate-800 dark:bg-slate-900/30">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading eyebrow="What We Value" title="Our Approach" description="The principles behind how TechNova is built." />
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {values.map((v, i) => (
              <InfoCard key={v.title} icon={v.icon} title={v.title} description={v.description} index={i} color="blue" />
            ))}
          </div>
        </div>
      </section>

      {/* What's Inside */}
      <Section>
        <SectionHeading eyebrow="What's Inside" title="Explore Five Technology Areas" description="Each area has a dedicated page with detailed explanations, interactive tools, and resources." />
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-5">
          {[
            { title: 'AI', desc: 'Machine learning, generative AI, NLP, computer vision, and agents.', to: '/ai', color: 'from-blue-500 to-cyan-500' },
            { title: 'Cloud', desc: 'IaaS, PaaS, SaaS, deployment models, and major platforms.', to: '/cloud', color: 'from-cyan-500 to-teal-500' },
            { title: 'Cybersecurity', desc: 'Threats, the CIA triad, best practices, and a password checker.', to: '/cybersecurity', color: 'from-emerald-500 to-green-500' },
            { title: 'Web Dev', desc: 'Frontend, backend, databases, and a learning roadmap.', to: '/web-development', color: 'from-amber-500 to-orange-500' },
            { title: 'Future Tech', desc: 'Quantum, robotics, AR/VR, 6G, and green technology.', to: '/future-tech', color: 'from-teal-500 to-cyan-500' },
          ].map((area, i) => (
            <Reveal key={area.title} delay={i * 0.08}>
              <Link
                to={area.to}
                className="group flex h-full flex-col rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition-all hover:shadow-lg dark:border-slate-800 dark:bg-slate-900/60"
              >
                <div className={`mb-4 h-2 w-12 rounded-full bg-gradient-to-r ${area.color}`} />
                <h3 className="font-display text-base font-semibold text-slate-900 dark:text-white">{area.title}</h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-slate-600 dark:text-slate-400">{area.desc}</p>
                <span className="mt-3 inline-flex items-center gap-1 text-sm font-medium text-brand-600 dark:text-brand-400">
                  Explore <ArrowRight size={14} className="transition-transform group-hover:translate-x-1" />
                </span>
              </Link>
            </Reveal>
          ))}
        </div>
      </Section>

      {/* FAQ */}
      <section className="border-t border-slate-200 bg-slate-50/50 py-16 dark:border-slate-800 dark:bg-slate-900/30">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading eyebrow="FAQ" title="Quick Questions & Answers" description="Common questions about the technologies covered here." />
          <FAQ items={faqItems} />
        </div>
      </section>
    </>
  );
}
