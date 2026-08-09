// Technology categories — used across Home, Explorer, navigation, and filters.
export const categories = [
  {
    id: 'ai',
    name: 'Artificial Intelligence',
    shortName: 'AI',
    icon: 'Brain',
    color: 'blue',
    description:
      'Explore machine learning, generative AI, computer vision, natural language processing, and AI agents.',
    route: '/ai',
  },
  {
    id: 'cloud',
    name: 'Cloud Computing',
    shortName: 'Cloud',
    icon: 'Cloud',
    color: 'cyan',
    description:
      'Understand cloud infrastructure, service models, deployment models, and major cloud platforms.',
    route: '/cloud',
  },
  {
    id: 'cybersecurity',
    name: 'Cybersecurity',
    shortName: 'Cybersecurity',
    icon: 'Shield',
    color: 'emerald',
    description:
      'Learn how systems, networks, applications, and users are protected from cyber threats.',
    route: '/cybersecurity',
  },
  {
    id: 'web',
    name: 'Web Development',
    shortName: 'Web Development',
    icon: 'Code',
    color: 'amber',
    description:
      'Understand frontend, backend, databases, frameworks, and the modern web development process.',
    route: '/web-development',
  },
  {
    id: 'future',
    name: 'Future Technologies',
    shortName: 'Future Tech',
    icon: 'Rocket',
    color: 'teal',
    description:
      'Discover quantum computing, robotics, AR/VR, 6G, AI agents, and other emerging technologies.',
    route: '/future-tech',
  },
];

// Stats are computed dynamically from actual site data in src/utils/stats.js.

// Featured topics on the home page.
export const featuredTopics = [
  {
    id: 'gen-ai',
    icon: 'Sparkles',
    category: 'AI',
    title: 'Generative AI',
    description: 'Systems that create text, images, audio, and code by learning patterns from data.',
    link: '/ai',
  },
  {
    id: 'cloud',
    icon: 'Cloud',
    category: 'Cloud',
    title: 'Cloud Computing',
    description: 'On-demand computing services over the internet — from storage to full applications.',
    link: '/cloud',
  },
  {
    id: 'cyber',
    icon: 'Shield',
    category: 'Cybersecurity',
    title: 'Cybersecurity',
    description: 'Protecting systems, networks, and data from digital attacks and threats.',
    link: '/cybersecurity',
  },
  {
    id: 'react',
    icon: 'Atom',
    category: 'Web Development',
    title: 'React',
    description: 'A component-based JavaScript library for building modern user interfaces.',
    link: '/web-development',
  },
  {
    id: 'ai-agents',
    icon: 'Bot',
    category: 'AI',
    title: 'AI Agents',
    description: 'AI systems that can plan, reason, and use tools to accomplish tasks autonomously.',
    link: '/ai',
  },
  {
    id: 'quantum',
    icon: 'Atom',
    category: 'Future Tech',
    title: 'Quantum Computing',
    description: 'A new computing paradigm using quantum bits to solve problems intractable for classical computers.',
    link: '/future-tech',
  },
];

// "Why Technology Matters" impact areas.
export const impactAreas = [
  { icon: 'GraduationCap', title: 'Education', description: 'Online learning platforms, AI tutors, and digital classrooms make knowledge accessible to everyone.' },
  { icon: 'HeartPulse', title: 'Healthcare', description: 'AI diagnostics, telemedicine, and electronic records improve patient care and save lives.' },
  { icon: 'Landmark', title: 'Finance', description: 'Digital banking, fraud detection, and algorithmic trading transform how money moves.' },
  { icon: 'Briefcase', title: 'Business', description: 'Automation, analytics, and cloud tools help businesses operate efficiently at scale.' },
  { icon: 'Car', title: 'Transportation', description: 'GPS navigation, ride-sharing, and autonomous vehicles reshape how people and goods move.' },
  { icon: 'MessageSquare', title: 'Communication', description: 'Instant messaging, video calls, and social networks connect people across the globe.' },
  { icon: 'Clapperboard', title: 'Entertainment', description: 'Streaming, gaming, and AI-generated content create new forms of media and storytelling.' },
  { icon: 'FlaskConical', title: 'Scientific Research', description: 'Supercomputers, simulations, and AI accelerate discoveries across every scientific field.' },
];

// FAQ items used on the home page.
export const faqItems = [
  {
    question: 'What is artificial intelligence?',
    answer: 'Artificial intelligence (AI) is a field of computer science focused on building systems that can perform tasks normally requiring human intelligence — such as understanding language, recognizing images, making decisions, and learning from data. Unlike traditional software that follows fixed rules, AI systems learn patterns from data to improve their performance over time.',
  },
  {
    question: 'What is cloud computing?',
    answer: 'Cloud computing means delivering computing services — servers, storage, databases, networking, software, and more — over the internet ("the cloud") instead of running them on your own local machines. You typically pay only for what you use, and the cloud provider handles the underlying infrastructure.',
  },
  {
    question: 'What is cybersecurity?',
    answer: 'Cybersecurity is the practice of protecting computers, servers, networks, applications, and data from unauthorized access, attacks, and damage. It covers a wide range of threats including malware, phishing, ransomware, and data breaches, and it is guided by the principles of confidentiality, integrity, and availability (the CIA triad).',
  },
  {
    question: 'What is frontend development?',
    answer: 'Frontend development is the part of web development that builds what users see and interact with in their browser. It involves HTML (structure), CSS (styling), and JavaScript (behavior), often organized using frameworks like React. The frontend communicates with the backend through APIs to display and send data.',
  },
  {
    question: 'What is React?',
    answer: 'React is an open-source JavaScript library for building user interfaces, originally created by Meta. It uses a component-based architecture and a virtual DOM to efficiently update and render UI elements when data changes. React is widely used for building single-page web applications.',
  },
  {
    question: 'What is an AI agent?',
    answer: 'An AI agent is a system that can perceive its environment, reason about goals, plan a sequence of actions, and use tools to accomplish tasks — often with some degree of autonomy. Modern AI agents combine large language models with the ability to call functions, browse information, and take actions in software environments.',
  },
  {
    question: 'What is quantum computing?',
    answer: 'Quantum computing is a computing paradigm that uses quantum-mechanical phenomena — especially superposition and entanglement — to process information. Instead of classical bits (0 or 1), it uses quantum bits (qubits) which can represent multiple states at once, potentially solving certain problems far faster than classical computers.',
  },
];

export default categories;
