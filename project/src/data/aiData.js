// Page-specific data for the AI page.

export const aiTopics = [
  {
    id: 'machine-learning',
    icon: 'Brain',
    title: 'Machine Learning',
    short: 'Systems that learn patterns from data.',
    details: [
      'Supervised learning: trained on labeled data (answers provided) to predict outcomes for new data.',
      'Unsupervised learning: finds structure in unlabeled data, such as grouping similar items.',
      'Reinforcement learning: an agent learns by trial and error, receiving rewards or penalties for its actions.',
    ],
  },
  {
    id: 'deep-learning',
    icon: 'Network',
    title: 'Deep Learning',
    short: 'Multi-layered neural networks.',
    details: [
      'Deep learning uses artificial neural networks with many layers ("deep") to model complex patterns.',
      'It excels at tasks like image and speech recognition where patterns are too complex for hand-written rules.',
      'Deep learning requires large datasets and significant computing power to train effectively.',
    ],
  },
  {
    id: 'generative-ai',
    icon: 'Sparkles',
    title: 'Generative AI',
    short: 'AI that creates new content.',
    details: [
      'Generative AI produces new text, images, audio, video, or code by learning patterns from training data.',
      'Large language models generate text by predicting the next word in a sequence.',
      'Image diffusion models generate pictures by refining random noise toward a target described by a prompt.',
    ],
  },
  {
    id: 'nlp',
    icon: 'Languages',
    title: 'Natural Language Processing',
    short: 'Understanding human language.',
    details: [
      'NLP enables computers to understand, interpret, and generate human language.',
      'Applications include translation, sentiment analysis, chatbots, and voice assistants.',
      'Modern NLP is largely powered by transformer-based large language models.',
    ],
  },
  {
    id: 'computer-vision',
    icon: 'Eye',
    title: 'Computer Vision',
    short: 'Interpreting images and video.',
    details: [
      'Computer vision lets machines identify objects, people, and actions in images and video.',
      'It powers face recognition, medical image analysis, and self-driving car perception.',
      'Deep learning, especially convolutional neural networks, drove major progress in this field.',
    ],
  },
  {
    id: 'ai-agents',
    icon: 'Bot',
    title: 'AI Agents',
    short: 'Systems that plan and use tools.',
    details: [
      'AI agents can perceive their environment, reason about goals, and plan a sequence of actions.',
      'They can use tools — calling functions, searching, running code — to accomplish tasks.',
      'Agents loop through plan, act, observe, and reflect until a goal is reached.',
    ],
  },
  {
    id: 'robotics',
    icon: 'Bot',
    title: 'Robotics',
    short: 'AI combined with physical machines.',
    details: [
      'Robotics combines AI with physical machines that can sense, plan, and act in the real world.',
      'Applications include manufacturing robots, autonomous drones, and assistive robots.',
      'Robotics integrates perception, decision-making, and mechanical control.',
    ],
  },
];

export const aiWorkflow = [
  { icon: 'Database', label: 'Data', description: 'Raw information collected for training.' },
  { icon: 'Cpu', label: 'Training', description: 'The model learns patterns from data.' },
  { icon: 'Brain', label: 'AI Model', description: 'The trained model ready to make predictions.' },
  { icon: 'Zap', label: 'Inference', description: 'Using the model on new, unseen inputs.' },
  { icon: 'CheckCircle', label: 'Result', description: 'A prediction, classification, or generated output.' },
];

export const aiApplications = [
  { icon: 'HeartPulse', title: 'Healthcare', description: 'Disease detection, drug discovery, and personalized treatment.' },
  { icon: 'GraduationCap', title: 'Education', description: 'Personalized learning, AI tutors, and automated grading.' },
  { icon: 'Landmark', title: 'Finance', description: 'Fraud detection, credit scoring, and algorithmic trading.' },
  { icon: 'Car', title: 'Transportation', description: 'Route optimization and autonomous vehicle perception.' },
  { icon: 'Headphones', title: 'Customer Support', description: 'Chatbots and assistants that resolve common questions.' },
  { icon: 'Clapperboard', title: 'Entertainment', description: 'Content recommendations and AI-generated media.' },
  { icon: 'FlaskConical', title: 'Scientific Research', description: 'Accelerating discoveries through simulation and analysis.' },
];

export const aiTimeline = [
  { era: '1950s', title: 'Early AI Research', description: 'Researchers explore the concept of machines that think; the term "Artificial Intelligence" is coined.', type: 'historical' },
  { era: '1980s', title: 'Expert Systems', description: 'Rule-based systems that mimic human experts become commercially used in specific domains.', type: 'historical' },
  { era: '2000s', title: 'Machine Learning Growth', description: 'Improved algorithms and more data drive practical applications like search and recommendations.', type: 'historical' },
  { era: '2010s', title: 'Deep Learning', description: 'Deep neural networks deliver major advances in image and speech recognition.', type: 'historical' },
  { era: '2020s', title: 'Generative AI', description: 'Large language and image models bring generative AI to everyday use.', type: 'historical' },
  { era: 'Emerging', title: 'AI Agents & Autonomous Systems', description: 'Agents that plan and use tools, and more autonomous systems, are active areas of research.', type: 'emerging' },
];

export default { aiTopics, aiWorkflow, aiApplications, aiTimeline };
