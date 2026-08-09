import PageHeader from '@/components/PageHeader';
import Section, { Reveal } from '@/components/Section';
import SectionHeading from '@/components/SectionHeading';
import ExpandableCard from '@/components/ExpandableCard';
import Workflow from '@/components/Workflow';
import InfoCard from '@/components/InfoCard';
import Timeline from '@/components/Timeline';
import ResourceList from '@/components/ResourceList';
import { aiTopics, aiWorkflow, aiApplications, aiTimeline } from '@/data/aiData';
import { aiResources } from '@/data/resources';
import useSeo from '@/hooks/useSeo';

export default function AI() {
  useSeo(
    'Artificial Intelligence | TechNova',
    'Understand how machines learn, reason, generate content, and assist humans through simple explanations of AI topics.'
  );

  return (
    <>
      <PageHeader
        icon="Brain"
        title="Artificial Intelligence"
        subtitle="Understand how machines learn, reason, generate content, and assist humans."
        gradient="from-blue-500 to-cyan-500"
      />

      {/* What is AI */}
      <Section>
        <div className="grid gap-8 lg:grid-cols-3">
          <Reveal className="lg:col-span-1">
            <h2 className="font-display text-2xl font-bold text-slate-900 dark:text-white">What is AI?</h2>
          </Reveal>
          <Reveal delay={0.1} className="space-y-4 lg:col-span-2">
            <p className="text-base leading-relaxed text-slate-600 dark:text-slate-400">
              Artificial Intelligence (AI) is a field of computer science focused on building systems that can perform tasks normally requiring human intelligence — like understanding language, recognizing images, making decisions, and learning from data.
            </p>
            <p className="text-base leading-relaxed text-slate-600 dark:text-slate-400">
              Unlike traditional software, which follows fixed rules written by a programmer, AI systems learn patterns from <strong className="text-slate-800 dark:text-slate-200">data</strong>. The process of learning is called <strong className="text-slate-800 dark:text-slate-200">training</strong>, which produces a <strong className="text-slate-800 dark:text-slate-200">model</strong>. Using that model to make predictions on new data is called <strong className="text-slate-800 dark:text-slate-200">inference</strong>.
            </p>
            <p className="text-base leading-relaxed text-slate-600 dark:text-slate-400">
              This data-driven approach lets AI handle tasks that are too complex or messy to solve with hand-written rules — such as understanding a spoken sentence or identifying a cat in a photo.
            </p>
          </Reveal>
        </div>
      </Section>

      {/* AI Topics */}
      <section className="border-y border-slate-200 bg-slate-50/50 py-16 dark:border-slate-800 dark:bg-slate-900/30">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="AI Topics"
            title="Key Areas of Artificial Intelligence"
            description="Click any card to learn more about that branch of AI."
          />
          <div className="grid gap-5 md:grid-cols-2">
            {aiTopics.map((topic, i) => (
              <ExpandableCard key={topic.id} item={topic} index={i} color="blue" />
            ))}
          </div>
        </div>
      </section>

      {/* AI Workflow */}
      <Section>
        <SectionHeading
          eyebrow="How AI Works"
          title="The AI Workflow"
          description="From raw data to a useful result — the basic pipeline behind most AI systems."
          align="center"
        />
        <Workflow steps={aiWorkflow} />
      </Section>

      {/* Real-World Applications */}
      <section className="border-y border-slate-200 bg-slate-50/50 py-16 dark:border-slate-800 dark:bg-slate-900/30">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Applications"
            title="AI in the Real World"
            description="Where AI is already making a difference across industries."
          />
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {aiApplications.map((app, i) => (
              <InfoCard key={app.title} icon={app.icon} title={app.title} description={app.description} index={i} color="blue" />
            ))}
          </div>
        </div>
      </section>

      {/* AI Timeline */}
      <Section>
        <SectionHeading
          eyebrow="History & Future"
          title="AI Through the Decades"
          description="How AI evolved from early research to today's generative models — and what's emerging next."
        />
        <Timeline items={aiTimeline} />
      </Section>

      {/* Resources */}
      <section className="border-t border-slate-200 bg-slate-50/50 py-16 dark:border-slate-800 dark:bg-slate-900/30">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Learn More"
            title="AI Resources"
            description="Reputable external resources to continue learning about AI."
            align="left"
          />
          <ResourceList resources={aiResources} />
        </div>
      </section>
    </>
  );
}
