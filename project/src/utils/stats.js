import { categories } from '@/data/categories';
import { technologies } from '@/data/technologies';
import { quizQuestions } from '@/data/quizQuestions';
import { aiTopics } from '@/data/aiData';
import { cyberThreats } from '@/data/cyberData';
import { webRoadmap } from '@/data/webData';
import { futureTechnologies } from '@/data/futureData';

// Interactive topics = expandable cards and interactive roadmap steps
// across the topic pages — items the user clicks to reveal more detail.
const interactiveTopicSources = [
  aiTopics,            // AI page expandable topic cards
  cyberThreats,        // Cybersecurity page expandable threat cards
  webRoadmap,          // Web Development page interactive roadmap steps
  futureTechnologies,  // Future Tech page expandable cards
];
const interactiveTopicsCount = interactiveTopicSources.reduce(
  (sum, arr) => sum + arr.length,
  0
);

export const siteStats = [
  { label: 'Major Technology Areas', value: categories.length, icon: 'Layers' },
  { label: 'Technologies Covered', value: technologies.length, suffix: '+', icon: 'Cpu' },
  { label: 'Interactive Topics', value: interactiveTopicsCount, suffix: '+', icon: 'Sparkles' },
  { label: 'Quiz Questions', value: quizQuestions.length, icon: 'HelpCircle' },
];
