import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Lock, Check, X } from 'lucide-react';
import PageHeader from '@/components/PageHeader';
import Section, { Reveal } from '@/components/Section';
import SectionHeading from '@/components/SectionHeading';
import ExpandableCard from '@/components/ExpandableCard';
import InfoCard from '@/components/InfoCard';
import ResourceList from '@/components/ResourceList';
import { getIcon } from '@/utils/iconMap';
import { cyberThreats, ciaTriad, securityBestPractices } from '@/data/cyberData';
import { cybersecurityResources } from '@/data/resources';
import useSeo from '@/hooks/useSeo';

// Password strength logic — computed locally, never sent anywhere.
function evaluatePassword(pw) {
  const checks = [
    { label: 'At least 8 characters', passed: pw.length >= 8 },
    { label: 'Uppercase letter', passed: /[A-Z]/.test(pw) },
    { label: 'Lowercase letter', passed: /[a-z]/.test(pw) },
    { label: 'Number', passed: /\d/.test(pw) },
    { label: 'Special character', passed: /[^A-Za-z0-9]/.test(pw) },
  ];
  const score = checks.filter((c) => c.passed).length;
  let level = 'Weak';
  let levelColor = 'bg-rose-500';
  let textColor = 'text-rose-600 dark:text-rose-400';
  if (pw.length === 0) { level = '—'; levelColor = 'bg-slate-300 dark:bg-slate-700'; textColor = 'text-slate-400'; }
  else if (score <= 2) { level = 'Weak'; levelColor = 'bg-rose-500'; textColor = 'text-rose-600 dark:text-rose-400'; }
  else if (score <= 3) { level = 'Medium'; levelColor = 'bg-amber-500'; textColor = 'text-amber-600 dark:text-amber-400'; }
  else { level = 'Strong'; levelColor = 'bg-emerald-500'; textColor = 'text-emerald-600 dark:text-emerald-400'; }
  return { checks, score, level, levelColor, textColor, percent: (score / checks.length) * 100 };
}

function PasswordChecker() {
  const [pw, setPw] = useState('');
  const evalResult = useMemo(() => evaluatePassword(pw), [pw]);

  return (
    <div className="mx-auto max-w-xl rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900/60">
      <div className="relative">
        <Lock size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
        <input
          type="text"
          value={pw}
          onChange={(e) => setPw(e.target.value)}
          placeholder="Type a password to check its strength"
          aria-label="Password to check"
          autoComplete="off"
          spellCheck={false}
          className="w-full rounded-xl border border-slate-200 bg-slate-50 py-3 pl-11 pr-4 text-sm text-slate-900 placeholder-slate-400 focus:border-emerald-400 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 dark:border-slate-700 dark:bg-slate-800 dark:text-white"
        />
      </div>

      {/* strength bar */}
      <div className="mt-4 h-2 w-full overflow-hidden rounded-full bg-slate-200 dark:bg-slate-800">
        <motion.div
          className={`h-full rounded-full ${evalResult.levelColor}`}
          initial={{ width: 0 }}
          animate={{ width: `${evalResult.percent}%` }}
          transition={{ duration: 0.3 }}
        />
      </div>
      <div className="mt-2 flex items-center justify-between">
        <span className="text-xs text-slate-400">Your password is never stored or sent anywhere.</span>
        <span className={`text-sm font-semibold ${evalResult.textColor}`}>{evalResult.level}</span>
      </div>

      {/* suggestions */}
      <AnimatePresence>
        {pw.length > 0 && (
          <motion.ul
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="mt-4 space-y-2 border-t border-slate-100 pt-4 dark:border-slate-800"
          >
            {evalResult.checks.map((c, i) => (
              <li key={i} className="flex items-center gap-2 text-sm">
                {c.passed ? (
                  <Check size={16} className="text-emerald-500" />
                ) : (
                  <X size={16} className="text-slate-300 dark:text-slate-600" />
                )}
                <span className={c.passed ? 'text-slate-500 dark:text-slate-400 line-through' : 'text-slate-700 dark:text-slate-300'}>
                  {c.label}
                </span>
              </li>
            ))}
          </motion.ul>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function Cybersecurity() {
  useSeo(
    'Cybersecurity | TechNova',
    'Learn how systems, networks, applications, and users are protected from cyber threats — including a working password strength checker.'
  );

  return (
    <>
      <PageHeader
        icon="Shield"
        title="Cybersecurity"
        subtitle="Learn how systems, networks, applications, and users are protected from cyber threats."
        gradient="from-emerald-500 to-green-500"
      />

      {/* What is Cybersecurity */}
      <Section>
        <div className="grid gap-8 lg:grid-cols-3">
          <Reveal className="lg:col-span-1">
            <h2 className="font-display text-2xl font-bold text-slate-900 dark:text-white">What is Cybersecurity?</h2>
          </Reveal>
          <Reveal delay={0.1} className="space-y-4 lg:col-span-2">
            <p className="text-base leading-relaxed text-slate-600 dark:text-slate-400">
              Cybersecurity is the practice of protecting computers, servers, networks, applications, and data from unauthorized access, attacks, and damage. It covers a wide range of threats and defenses.
            </p>
            <p className="text-base leading-relaxed text-slate-600 dark:text-slate-400">
              Every day, billions of people rely on digital systems for banking, healthcare, communication, and work. A single breach can expose personal data, disrupt critical services, and cause significant harm — which is why cybersecurity matters for everyone, not just specialists.
            </p>
            <p className="text-base leading-relaxed text-slate-600 dark:text-slate-400">
              Good cybersecurity is guided by three core principles — the <strong className="text-slate-800 dark:text-slate-200">CIA triad</strong> — and supported by simple habits like strong passwords, multi-factor authentication, and software updates.
            </p>
          </Reveal>
        </div>
      </Section>

      {/* Common Threats */}
      <section className="border-y border-slate-200 bg-slate-50/50 py-16 dark:border-slate-800 dark:bg-slate-900/30">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Threats"
            title="Common Cyber Threats"
            description="Click any card to see what it is, an example, and how to reduce the risk."
          />
          <div className="grid gap-5 md:grid-cols-2">
            {cyberThreats.map((threat, i) => (
              <ExpandableCard
                key={threat.id}
                item={{
                  icon: threat.icon,
                  title: threat.name,
                  short: threat.what,
                  details: [
                    `Example: ${threat.example}`,
                    `Reduce the risk: ${threat.prevention}`,
                  ],
                }}
                index={i}
                color="emerald"
              />
            ))}
          </div>
        </div>
      </section>

      {/* CIA Triad */}
      <Section>
        <SectionHeading
          eyebrow="Core Principles"
          title="The CIA Triad"
          description="The three foundational principles that guide cybersecurity decisions."
        />
        <div className="grid gap-6 md:grid-cols-3">
          {ciaTriad.map((item, i) => {
            const Icon = getIcon(item.icon);
            return (
              <Reveal key={item.id} delay={i * 0.1}>
                <div className="flex h-full flex-col items-center rounded-2xl border border-slate-200 bg-white p-8 text-center shadow-sm dark:border-slate-800 dark:bg-slate-900/60">
                  <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-emerald-500 to-green-500 text-white shadow-lg shadow-emerald-500/20">
                    <Icon size={28} />
                  </div>
                  <h3 className="font-display text-lg font-semibold text-slate-900 dark:text-white">{item.name}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">{item.description}</p>
                </div>
              </Reveal>
            );
          })}
        </div>
      </Section>

      {/* Best Practices */}
      <section className="border-y border-slate-200 bg-slate-50/50 py-16 dark:border-slate-800 dark:bg-slate-900/30">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Best Practices"
            title="Security Best Practices"
            description="Simple habits that dramatically reduce your risk online."
          />
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {securityBestPractices.map((p, i) => (
              <InfoCard key={p.title} icon={p.icon} title={p.title} description={p.description} index={i} color="emerald" />
            ))}
          </div>
        </div>
      </section>

      {/* Password Strength Checker */}
      <Section>
        <SectionHeading
          eyebrow="Interactive Tool"
          title="Password Strength Checker"
          description="Type a password to see how strong it is. It is checked entirely in your browser — nothing is stored or sent."
        />
        <PasswordChecker />
      </Section>

      {/* Resources */}
      <section className="border-t border-slate-200 bg-slate-50/50 py-16 dark:border-slate-800 dark:bg-slate-900/30">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Learn More"
            title="Cybersecurity Resources"
            description="Trusted organizations for deeper cybersecurity knowledge."
            align="left"
          />
          <ResourceList resources={cybersecurityResources} />
        </div>
      </section>
    </>
  );
}
