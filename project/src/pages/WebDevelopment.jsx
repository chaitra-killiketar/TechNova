import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ExternalLink, ChevronDown, ArrowDown, Check } from 'lucide-react';
import PageHeader from '@/components/PageHeader';
import Section, { Reveal } from '@/components/Section';
import SectionHeading from '@/components/SectionHeading';
import InfoCard from '@/components/InfoCard';
import { getIcon } from '@/utils/iconMap';
import { getDifficultyClass } from '@/utils/colors';
import { frontendTechnologies, backendTechnologies, databaseTechnologies, frontendBackendComparison, webRoadmap } from '@/data/webData';
import { webResources } from '@/data/resources';
import ResourceList from '@/components/ResourceList';
import useSeo from '@/hooks/useSeo';

function TechCard({ tech, index, color = 'amber' }) {
  const Icon = getIcon(tech.icon);
  const colorMap = {
    amber: 'bg-amber-500/10 text-amber-600 dark:text-amber-400',
    blue: 'bg-blue-500/10 text-blue-600 dark:text-blue-400',
    cyan: 'bg-cyan-500/10 text-cyan-600 dark:text-cyan-400',
  };
  const c = colorMap[color] || colorMap.amber;
  return (
    <Reveal delay={index * 0.05}>
      <div className="flex h-full flex-col rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900/60">
        <div className="flex items-center justify-between">
          <div className={`flex h-11 w-11 items-center justify-center rounded-xl ${c}`}>
            <Icon size={20} />
          </div>
          <span className={`rounded-full px-2.5 py-1 text-xs font-medium ${getDifficultyClass(tech.difficulty)}`}>
            {tech.difficulty}
          </span>
        </div>
        <h3 className="mt-4 font-display text-base font-semibold text-slate-900 dark:text-white">{tech.name}</h3>
        <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">{tech.what}</p>
        <p className="mt-2 text-xs text-slate-500 dark:text-slate-400">
          <span className="font-semibold">Used for:</span> {tech.usedFor}
        </p>
        <a
          href={tech.resource.url}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-4 inline-flex items-center gap-1.5 text-sm font-medium text-amber-600 dark:text-amber-400"
        >
          {tech.resource.label} <ExternalLink size={13} />
        </a>
      </div>
    </Reveal>
  );
}

function Roadmap() {
  const [openStep, setOpenStep] = useState(null);
  return (
    <div className="mx-auto max-w-2xl">
      {webRoadmap.map((step, i) => {
        const isOpen = openStep === step.step - 1;
        const isLast = i === webRoadmap.length - 1;
        return (
          <div key={step.step} className="relative flex items-start gap-4">
            <div className="flex flex-col items-center">
              <button
                type="button"
                onClick={() => setOpenStep(isOpen ? null : step.step - 1)}
                aria-expanded={isOpen}
                className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-amber-500 to-orange-500 text-sm font-bold text-white shadow-lg shadow-amber-500/20"
              >
                {step.step}
              </button>
              {!isLast && <div className="h-10 w-0.5 bg-gradient-to-b from-amber-500/50 to-transparent" />}
            </div>
            <div className={isLast ? 'pb-0' : 'pb-10'}>
              <button
                type="button"
                onClick={() => setOpenStep(isOpen ? null : step.step - 1)}
                className="flex w-full items-center justify-between gap-2 rounded-xl border border-slate-200 bg-white px-4 py-3 text-left dark:border-slate-800 dark:bg-slate-900/60"
              >
                <span className="font-display text-base font-semibold text-slate-900 dark:text-white">{step.label}</span>
                <motion.span animate={{ rotate: isOpen ? 180 : 0 }} transition={{ duration: 0.2 }}>
                  <ChevronDown size={18} className="text-slate-400" />
                </motion.span>
              </button>
              <AnimatePresence initial={false}>
                {isOpen && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.25 }}
                    className="overflow-hidden"
                  >
                    <p className="mt-2 rounded-xl bg-amber-500/5 p-4 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                      {step.description}
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        );
      })}
    </div>
  );
}

export default function WebDevelopment() {
  useSeo(
    'Web Development | TechNova',
    'Understand frontend, backend, databases, frameworks, and the modern web development process with an interactive roadmap.'
  );

  return (
    <>
      <PageHeader
        icon="Code"
        title="Web Development"
        subtitle="Understand frontend, backend, databases, frameworks, and the modern web development process."
        gradient="from-amber-500 to-orange-500"
      />

      {/* What is Web Development */}
      <Section>
        <div className="grid gap-8 lg:grid-cols-3">
          <Reveal className="lg:col-span-1">
            <h2 className="font-display text-2xl font-bold text-slate-900 dark:text-white">What is Web Development?</h2>
          </Reveal>
          <Reveal delay={0.1} className="space-y-4 lg:col-span-2">
            <p className="text-base leading-relaxed text-slate-600 dark:text-slate-400">
              Web development is the process of building websites and web applications that run in a browser. A <strong className="text-slate-800 dark:text-slate-200">website</strong> mostly presents information (like a blog or company site), while a <strong className="text-slate-800 dark:text-slate-200">web application</strong> is interactive and lets users perform tasks (like email, shopping, or a dashboard).
            </p>
            <p className="text-base leading-relaxed text-slate-600 dark:text-slate-400">
              It is usually split into two halves: the <strong className="text-slate-800 dark:text-slate-200">frontend</strong> (what users see and interact with) and the <strong className="text-slate-800 dark:text-slate-200">backend</strong> (the server logic and data behind the scenes).
            </p>
          </Reveal>
        </div>
      </Section>

      {/* Frontend */}
      <section className="border-y border-slate-200 bg-slate-50/50 py-16 dark:border-slate-800 dark:bg-slate-900/30">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading eyebrow="Frontend" title="Frontend Technologies" description="The tools used to build what users see and interact with in the browser." align="left" />
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {frontendTechnologies.map((tech, i) => (
              <TechCard key={tech.id} tech={tech} index={i} color="amber" />
            ))}
          </div>
        </div>
      </section>

      {/* Backend */}
      <Section>
        <SectionHeading eyebrow="Backend" title="Backend Technologies" description="The tools used to build server logic, APIs, and data handling." align="left" />
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {backendTechnologies.map((tech, i) => (
            <TechCard key={tech.id} tech={tech} index={i} color="blue" />
          ))}
        </div>
      </Section>

      {/* Databases */}
      <section className="border-y border-slate-200 bg-slate-50/50 py-16 dark:border-slate-800 dark:bg-slate-900/30">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Databases"
            title="Databases"
            description="Databases store and organize application data so it can be saved, searched, and updated."
            align="left"
          />
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {databaseTechnologies.map((tech, i) => (
              <TechCard key={tech.id} tech={tech} index={i} color="cyan" />
            ))}
          </div>
        </div>
      </section>

      {/* Frontend vs Backend */}
      <Section>
        <SectionHeading
          eyebrow="Comparison"
          title="Frontend vs Backend"
          description="The two halves of a web application and what each one is responsible for."
        />
        <div className="grid gap-6 md:grid-cols-2">
          {['frontend', 'backend'].map((side) => (
            <Reveal key={side}>
              <div className={`rounded-2xl border p-6 ${side === 'frontend' ? 'border-amber-200 bg-amber-50/50 dark:border-amber-500/20 dark:bg-amber-500/5' : 'border-blue-200 bg-blue-50/50 dark:border-blue-500/20 dark:bg-blue-500/5'}`}>
                <h3 className={`font-display text-lg font-semibold ${side === 'frontend' ? 'text-amber-700 dark:text-amber-400' : 'text-blue-700 dark:text-blue-400'}`}>
                  {side === 'frontend' ? 'Frontend' : 'Backend'}
                </h3>
                <ul className="mt-4 space-y-3">
                  {frontendBackendComparison[side].map((item, i) => (
                    <li key={i} className="flex gap-3">
                      <Check size={18} className={`mt-0.5 flex-shrink-0 ${side === 'frontend' ? 'text-amber-500' : 'text-blue-500'}`} />
                      <div>
                        <p className="text-sm font-semibold text-slate-800 dark:text-slate-200">{item.label}</p>
                        <p className="text-sm text-slate-600 dark:text-slate-400">{item.description}</p>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>
      </Section>

      {/* Roadmap */}
      <section className="border-y border-slate-200 bg-slate-50/50 py-16 dark:border-slate-800 dark:bg-slate-900/30">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Learning Path"
            title="Web Development Roadmap"
            description="A suggested path from your first web page to deploying a full application. Click each step to learn more."
          />
          <Roadmap />
        </div>
      </section>

      {/* Resources */}
      <Section>
        <SectionHeading eyebrow="Learn More" title="Web Development Resources" description="Official, reputable resources to keep learning." align="left" />
        <ResourceList resources={webResources} />
      </Section>
    </>
  );
}
