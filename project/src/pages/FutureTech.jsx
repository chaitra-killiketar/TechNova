import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, Check } from 'lucide-react';
import PageHeader from '@/components/PageHeader';
import Section, { Reveal } from '@/components/Section';
import SectionHeading from '@/components/SectionHeading';
import Timeline from '@/components/Timeline';
import ResourceList from '@/components/ResourceList';
import { getIcon } from '@/utils/iconMap';
import { futureTechnologies, futureTimeline } from '@/data/futureData';
import { futureTechResources } from '@/data/resources';
import useSeo from '@/hooks/useSeo';

function FutureTechCard({ tech, index }) {
  const [open, setOpen] = useState(false);
  const Icon = getIcon(tech.icon);
  const rows = [
    { label: 'What it is', value: tech.what },
    { label: 'Current status', value: tech.status },
    { label: 'Current applications', value: tech.currentApplications },
    { label: 'Potential future applications', value: tech.futureApplications },
    { label: 'Challenges', value: tech.challenges },
  ];

  return (
    <Reveal delay={index * 0.05}>
      <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm dark:border-slate-800 dark:bg-slate-900/60">
        <button
          type="button"
          onClick={() => setOpen((o) => !o)}
          aria-expanded={open}
          className="flex w-full items-center gap-4 p-5 text-left"
        >
          <div className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-xl bg-teal-500/10 text-teal-600 dark:text-teal-400">
            <Icon size={22} />
          </div>
          <h3 className="flex-1 font-display text-base font-semibold text-slate-900 dark:text-white">{tech.name}</h3>
          <motion.span animate={{ rotate: open ? 180 : 0 }} transition={{ duration: 0.2 }}>
            <ChevronDown size={20} className="text-slate-400" />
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
              <div className="space-y-3 px-5 pb-5 pl-21">
                {rows.map((row, i) => (
                  <div key={i} className="border-l-2 border-teal-500/30 pl-3">
                    <p className="text-xs font-semibold uppercase tracking-wide text-teal-600 dark:text-teal-400">{row.label}</p>
                    <p className="mt-0.5 text-sm leading-relaxed text-slate-600 dark:text-slate-400">{row.value}</p>
                  </div>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </Reveal>
  );
}

export default function FutureTech() {
  useSeo(
    'Future Technologies | TechNova',
    'Explore quantum computing, robotics, AR/VR, 6G, brain-computer interfaces, green technology, and other emerging technologies.'
  );

  return (
    <>
      <PageHeader
        icon="Rocket"
        title="Future Technologies"
        subtitle="Discover quantum computing, robotics, AR/VR, 6G, AI agents, and other emerging technologies."
        gradient="from-teal-500 to-cyan-500"
      />

      {/* Intro */}
      <Section>
        <Reveal>
          <div className="mx-auto max-w-3xl rounded-2xl border border-teal-200 bg-teal-50/50 p-6 text-center dark:border-teal-500/20 dark:bg-teal-500/5">
            <p className="text-sm leading-relaxed text-slate-700 dark:text-slate-300">
              These technologies are at different stages — some are in use today, some are emerging, and others are still in research. We separate current status from future possibilities, and we avoid presenting speculation as guaranteed fact.
            </p>
          </div>
        </Reveal>
      </Section>

      {/* Future Technologies */}
      <section className="border-y border-slate-200 bg-slate-50/50 py-16 dark:border-slate-800 dark:bg-slate-900/30">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Technologies"
            title="Emerging & Future Technologies"
            description="Click any card to see what it is, its current status, applications, future possibilities, and challenges."
          />
          <div className="grid gap-5 md:grid-cols-2">
            {futureTechnologies.map((tech, i) => (
              <FutureTechCard key={tech.id} tech={tech} index={i} />
            ))}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <Section>
        <SectionHeading
          eyebrow="Timeline"
          title="Where These Technologies Stand"
          description="A rough map of where each technology is today — not exact predictions about the future."
        />
        <Timeline items={futureTimeline} />
      </Section>

      {/* Resources */}
      <section className="border-t border-slate-200 bg-slate-50/50 py-16 dark:border-slate-800 dark:bg-slate-900/30">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading eyebrow="Learn More" title="Future Tech Resources" description="Reputable sources for further exploration." align="left" />
          <ResourceList resources={futureTechResources} />
        </div>
      </section>
    </>
  );
}
