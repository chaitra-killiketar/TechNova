import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight, RotateCcw, Check, X, Trophy, Brain } from 'lucide-react';
import Section from '@/components/Section';
import SectionHeading from '@/components/SectionHeading';
import { quizQuestions } from '@/data/quizQuestions';
import useSeo from '@/hooks/useSeo';

function getResult(score) {
  if (score <= 5) return { title: 'Keep Exploring!', message: 'Every expert started somewhere. Review the topics and try again.', icon: 'Compass' };
  if (score <= 10) return { title: 'Good Job!', message: 'You have a solid foundation. A bit more practice and you will go far.', icon: 'ThumbsUp' };
  if (score <= 13) return { title: 'Great Work!', message: 'You really know your technology. Only a couple of questions away from expert.', icon: 'Star' };
  return { title: 'TechNova Expert!', message: 'Outstanding! You have a deep understanding across all five technology areas.', icon: 'Trophy' };
}

export default function QuizPage() {
  useSeo(
    'Tech Quiz | TechNova',
    'Test your technology knowledge with 15 questions across AI, cloud, cybersecurity, web development, and future tech.'
  );

  const [current, setCurrent] = useState(0);
  const [answers, setAnswers] = useState(Array(quizQuestions.length).fill(null));
  const [submitted, setSubmitted] = useState(false);

  const total = quizQuestions.length;
  const question = quizQuestions[current];
  const selected = answers[current];
  const isLast = current === total - 1;
  const score = answers.reduce((acc, ans, i) => (ans === quizQuestions[i].correct ? acc + 1 : acc), 0);
  const percentage = Math.round((score / total) * 100);
  const allAnswered = answers.every((a) => a !== null);

  const selectAnswer = (idx) => {
    if (submitted) return;
    setAnswers((prev) => {
      const next = [...prev];
      next[current] = idx;
      return next;
    });
  };

  const next = () => {
    if (current < total - 1) setCurrent((c) => c + 1);
  };
  const prev = () => {
    if (current > 0) setCurrent((c) => c - 1);
  };
  const restart = () => {
    setAnswers(Array(total).fill(null));
    setCurrent(0);
    setSubmitted(false);
  };

  // Results screen
  if (submitted) {
    const result = getResult(score);
    return (
      <Section>
        <SectionHeading eyebrow="Quiz Complete" title="Your Results" description="Here is how you did on the TechNova technology quiz." />
        <div className="mx-auto max-w-xl">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.4 }}
            className="rounded-3xl border border-slate-200 bg-white p-8 text-center shadow-sm dark:border-slate-800 dark:bg-slate-900/60"
          >
            <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-2xl bg-gradient-to-br from-brand-500 to-accent-500 text-white shadow-lg shadow-brand-500/30">
              <Trophy size={36} />
            </div>
            <h2 className="mt-6 font-display text-3xl font-bold gradient-text">{result.title}</h2>
            <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">{result.message}</p>

            {/* Score */}
            <div className="mt-8 flex items-center justify-center gap-6">
              <div>
                <div className="font-display text-4xl font-bold text-slate-900 dark:text-white">{score}/{total}</div>
                <div className="text-xs text-slate-400">Correct</div>
              </div>
              <div className="h-12 w-px bg-slate-200 dark:bg-slate-700" />
              <div>
                <div className="font-display text-4xl font-bold text-slate-900 dark:text-white">{percentage}%</div>
                <div className="text-xs text-slate-400">Score</div>
              </div>
            </div>

            {/* Review */}
            <div className="mt-8 space-y-3 text-left">
              {quizQuestions.map((q, i) => {
                const correct = answers[i] === q.correct;
                return (
                  <div key={q.id} className={`rounded-xl border p-3 ${correct ? 'border-emerald-200 bg-emerald-50/50 dark:border-emerald-500/20 dark:bg-emerald-500/5' : 'border-rose-200 bg-rose-50/50 dark:border-rose-500/20 dark:bg-rose-500/5'}`}>
                    <div className="flex items-start gap-2">
                      {correct ? <Check size={16} className="mt-0.5 flex-shrink-0 text-emerald-500" /> : <X size={16} className="mt-0.5 flex-shrink-0 text-rose-500" />}
                      <div className="min-w-0">
                        <p className="text-sm font-medium text-slate-800 dark:text-slate-200">{q.question}</p>
                        {!correct && (
                          <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                            Correct answer: {q.options[q.correct]}
                          </p>
                        )}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            <button
              type="button"
              onClick={restart}
              className="mt-8 inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-brand-500 to-accent-500 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-brand-500/30 transition-transform hover:scale-105"
            >
              <RotateCcw size={16} /> Restart Quiz
            </button>
          </motion.div>
        </div>
      </Section>
    );
  }

  // Quiz screen
  const progress = ((current + 1) / total) * 100;

  return (
    <Section>
      <SectionHeading eyebrow="Quiz" title="TechNova Technology Quiz" description="15 questions across AI, cloud, cybersecurity, web development, and future tech." />

      <div className="mx-auto max-w-2xl">
        {/* Progress */}
        <div className="mb-6">
          <div className="flex items-center justify-between text-sm text-slate-500 dark:text-slate-400">
            <span>Question {current + 1} of {total}</span>
            <span className="rounded-full bg-brand-500/10 px-2.5 py-0.5 text-xs font-medium text-brand-600 dark:text-brand-400">{question.category}</span>
          </div>
          <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-slate-200 dark:bg-slate-800">
            <motion.div
              className="h-full rounded-full bg-gradient-to-r from-brand-500 to-accent-500"
              animate={{ width: `${progress}%` }}
              transition={{ duration: 0.3 }}
            />
          </div>
        </div>

        {/* Question */}
        <AnimatePresence mode="wait">
          <motion.div
            key={current}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.25 }}
            className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900/60"
          >
            <h2 className="font-display text-xl font-semibold text-slate-900 dark:text-white">{question.question}</h2>
            <div className="mt-6 space-y-3">
              {question.options.map((opt, i) => {
                const isSelected = selected === i;
                return (
                  <button
                    key={i}
                    type="button"
                    onClick={() => selectAnswer(i)}
                    className={`flex w-full items-center gap-3 rounded-xl border p-4 text-left text-sm transition-all ${
                      isSelected
                        ? 'border-brand-500 bg-brand-500/10 text-brand-700 dark:text-brand-300'
                        : 'border-slate-200 bg-white text-slate-700 hover:border-brand-300 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800/40 dark:text-slate-300 dark:hover:border-brand-500/40 dark:hover:bg-slate-800'
                    }`}
                  >
                    <span className={`flex h-7 w-7 flex-shrink-0 items-center justify-center rounded-full text-xs font-bold ${isSelected ? 'bg-brand-500 text-white' : 'bg-slate-100 text-slate-500 dark:bg-slate-700 dark:text-slate-400'}`}>
                      {String.fromCharCode(65 + i)}
                    </span>
                    <span>{opt}</span>
                  </button>
                );
              })}
            </div>
          </motion.div>
        </AnimatePresence>

        {/* Controls */}
        <div className="mt-6 flex items-center justify-between">
          <button
            type="button"
            onClick={prev}
            disabled={current === 0}
            className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-medium text-slate-700 transition-colors disabled:opacity-40 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
          >
            <ChevronLeft size={16} /> Previous
          </button>

          {isLast ? (
            <button
              type="button"
              onClick={() => setSubmitted(true)}
              disabled={!allAnswered}
              className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-brand-500 to-accent-500 px-6 py-2.5 text-sm font-semibold text-white shadow-lg shadow-brand-500/30 transition-transform hover:scale-105 disabled:opacity-40 disabled:hover:scale-100"
            >
              <Brain size={16} /> Submit Quiz
            </button>
          ) : (
            <button
              type="button"
              onClick={next}
              disabled={selected === null}
              className="inline-flex items-center gap-1.5 rounded-xl bg-brand-500 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-brand-600 disabled:opacity-40"
            >
              Next <ChevronRight size={16} />
            </button>
          )}
        </div>
        {!allAnswered && isLast && (
          <p className="mt-3 text-center text-xs text-amber-500">Answer all questions to submit the quiz.</p>
        )}
      </div>
    </Section>
  );
}
