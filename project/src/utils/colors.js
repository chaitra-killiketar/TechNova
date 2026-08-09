// Color class maps used by cards to keep category colors consistent.
// Returns Tailwind class fragments for the given color key.

export const colorClasses = {
  blue: {
    text: 'text-blue-600 dark:text-blue-400',
    bg: 'bg-blue-500/10 dark:bg-blue-500/15',
    border: 'border-blue-200 dark:border-blue-500/20',
    gradient: 'from-blue-500 to-cyan-500',
    ring: 'group-hover:ring-blue-400/40',
    glow: 'group-hover:shadow-blue-500/20',
  },
  cyan: {
    text: 'text-cyan-600 dark:text-cyan-400',
    bg: 'bg-cyan-500/10 dark:bg-cyan-500/15',
    border: 'border-cyan-200 dark:border-cyan-500/20',
    gradient: 'from-cyan-500 to-teal-500',
    ring: 'group-hover:ring-cyan-400/40',
    glow: 'group-hover:shadow-cyan-500/20',
  },
  emerald: {
    text: 'text-emerald-600 dark:text-emerald-400',
    bg: 'bg-emerald-500/10 dark:bg-emerald-500/15',
    border: 'border-emerald-200 dark:border-emerald-500/20',
    gradient: 'from-emerald-500 to-green-500',
    ring: 'group-hover:ring-emerald-400/40',
    glow: 'group-hover:shadow-emerald-500/20',
  },
  amber: {
    text: 'text-amber-600 dark:text-amber-400',
    bg: 'bg-amber-500/10 dark:bg-amber-500/15',
    border: 'border-amber-200 dark:border-amber-500/20',
    gradient: 'from-amber-500 to-orange-500',
    ring: 'group-hover:ring-amber-400/40',
    glow: 'group-hover:shadow-amber-500/20',
  },
  teal: {
    text: 'text-teal-600 dark:text-teal-400',
    bg: 'bg-teal-500/10 dark:bg-teal-500/15',
    border: 'border-teal-200 dark:border-teal-500/20',
    gradient: 'from-teal-500 to-cyan-500',
    ring: 'group-hover:ring-teal-400/40',
    glow: 'group-hover:shadow-teal-500/20',
  },
};

export function getColor(color) {
  return colorClasses[color] || colorClasses.blue;
}

// Difficulty badge classes
export const difficultyClasses = {
  Beginner: 'bg-emerald-100 text-emerald-700 dark:bg-emerald-500/15 dark:text-emerald-300',
  Intermediate: 'bg-amber-100 text-amber-700 dark:bg-amber-500/15 dark:text-amber-300',
  Advanced: 'bg-rose-100 text-rose-700 dark:bg-rose-500/15 dark:text-rose-300',
};

export function getDifficultyClass(level) {
  return difficultyClasses[level] || difficultyClasses.Beginner;
}

// Category → color mapping for non-category-driven components
export const categoryColors = {
  AI: 'blue',
  Cloud: 'cyan',
  Cybersecurity: 'emerald',
  'Web Development': 'amber',
  'Future Tech': 'teal',
};

export function getCategoryColor(category) {
  return categoryColors[category] || 'blue';
}

export default { getColor, getDifficultyClass, getCategoryColor };
