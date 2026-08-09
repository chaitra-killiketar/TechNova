import { motion } from 'framer-motion';
import { ExternalLink } from 'lucide-react';
import PageHeader from '@/components/PageHeader';
import Section, { Reveal } from '@/components/Section';
import SectionHeading from '@/components/SectionHeading';
import Workflow from '@/components/Workflow';
import InfoCard from '@/components/InfoCard';
import { getIcon } from '@/utils/iconMap';
import { serviceModels, deploymentModels, cloudPlatforms, cloudArchitecture, cloudBenefits } from '@/data/cloudData';
import useSeo from '@/hooks/useSeo';

export default function Cloud() {
  useSeo(
    'Cloud Computing | TechNova',
    'Understand cloud infrastructure, service models (IaaS, PaaS, SaaS), deployment models, and major cloud platforms.'
  );

  return (
    <>
      <PageHeader
        icon="Cloud"
        title="Cloud Computing"
        subtitle="Understand cloud infrastructure, service models, deployment models, and major cloud platforms."
        gradient="from-cyan-500 to-teal-500"
      />

      {/* What is Cloud */}
      <Section>
        <div className="grid gap-8 lg:grid-cols-3">
          <Reveal className="lg:col-span-1">
            <h2 className="font-display text-2xl font-bold text-slate-900 dark:text-white">What is Cloud Computing?</h2>
          </Reveal>
          <Reveal delay={0.1} className="space-y-4 lg:col-span-2">
            <p className="text-base leading-relaxed text-slate-600 dark:text-slate-400">
              Cloud computing means delivering computing services — servers, storage, databases, networking, software, and more — over the internet ("the cloud") instead of running them on your own local machines.
            </p>
            <p className="text-base leading-relaxed text-slate-600 dark:text-slate-400">
              A <strong className="text-slate-800 dark:text-slate-200">cloud provider</strong> owns and maintains the physical infrastructure, and you access the services you need on demand. You typically pay only for what you use, which makes it easy to start small and scale up as you grow.
            </p>
            <p className="text-base leading-relaxed text-slate-600 dark:text-slate-400">
              This model powers everything from startups to global enterprises, and it is the backbone of most modern web and mobile applications.
            </p>
          </Reveal>
        </div>
      </Section>

      {/* Service Models */}
      <section className="border-y border-slate-200 bg-slate-50/50 py-16 dark:border-slate-800 dark:bg-slate-900/30">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Service Models"
            title="IaaS, PaaS, and SaaS"
            description="The three main ways cloud services are delivered — each offers a different level of control."
          />
          <div className="grid gap-6 lg:grid-cols-3">
            {serviceModels.map((model, i) => {
              const Icon = getIcon(model.icon);
              return (
                <Reveal key={model.id} delay={i * 0.1}>
                  <div className="flex h-full flex-col rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900/60">
                    <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-cyan-500/10 text-cyan-600 dark:text-cyan-400">
                      <Icon size={22} />
                    </div>
                    <h3 className="font-display text-lg font-semibold text-slate-900 dark:text-white">{model.name}</h3>
                    <p className="text-xs font-medium text-slate-400">{model.fullName}</p>
                    <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-400">{model.definition}</p>
                    <div className="mt-4 space-y-2 border-t border-slate-100 pt-4 dark:border-slate-800">
                      <p className="text-sm text-slate-600 dark:text-slate-400"><span className="font-semibold text-slate-800 dark:text-slate-200">Example:</span> {model.example}</p>
                      <p className="text-sm text-slate-600 dark:text-slate-400"><span className="font-semibold text-slate-800 dark:text-slate-200">Best for:</span> {model.useCase}</p>
                    </div>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* Deployment Models */}
      <Section>
        <SectionHeading
          eyebrow="Deployment Models"
          title="Public, Private, and Hybrid Cloud"
          description="Different ways cloud infrastructure can be owned and accessed."
        />
        <div className="grid gap-6 md:grid-cols-3">
          {deploymentModels.map((model, i) => (
            <InfoCard key={model.id} icon={model.icon} title={model.name} description={model.description} index={i} color="cyan" />
          ))}
        </div>
      </Section>

      {/* Major Cloud Platforms */}
      <section className="border-y border-slate-200 bg-slate-50/50 py-16 dark:border-slate-800 dark:bg-slate-900/30">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Platforms"
            title="Major Cloud Platforms"
            description="The three largest cloud providers, each with a global network of data centers."
          />
          <div className="grid gap-6 lg:grid-cols-3">
            {cloudPlatforms.map((p, i) => {
              const Icon = getIcon(p.icon);
              return (
                <Reveal key={p.id} delay={i * 0.1}>
                  <div className="flex h-full flex-col rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900/60">
                    <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-cyan-500/10 text-cyan-600 dark:text-cyan-400">
                      <Icon size={22} />
                    </div>
                    <h3 className="font-display text-lg font-semibold text-slate-900 dark:text-white">{p.name}</h3>
                    <p className="text-xs font-medium text-slate-400">{p.fullName}</p>
                    <p className="mt-3 flex-1 text-sm leading-relaxed text-slate-600 dark:text-slate-400">{p.description}</p>
                    <a
                      href={p.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-4 inline-flex items-center gap-2 text-sm font-medium text-cyan-600 dark:text-cyan-400"
                    >
                      Official Website <ExternalLink size={14} />
                    </a>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* Cloud Architecture */}
      <Section>
        <SectionHeading
          eyebrow="Architecture"
          title="How a Cloud Request Flows"
          description="From a user's click to the compute, storage, database, and networking services that handle it."
        />
        <Workflow steps={cloudArchitecture} />
      </Section>

      {/* Benefits */}
      <section className="border-t border-slate-200 bg-slate-50/50 py-16 dark:border-slate-800 dark:bg-slate-900/30">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Benefits"
            title="Why Use the Cloud?"
            description="The core advantages that make cloud computing so widely adopted."
          />
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-5">
            {cloudBenefits.map((b, i) => (
              <InfoCard key={b.title} icon={b.icon} title={b.title} description={b.description} index={i} color="cyan" />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
