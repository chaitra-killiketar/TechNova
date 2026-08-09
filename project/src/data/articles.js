// Articles — content stored locally so it can be easily edited later.
// Each article has a full body (array of { heading, paragraphs[] }) for the detail page.

export const articles = [
  {
    id: 'how-generative-ai-works',
    title: 'How Generative AI Works',
    category: 'AI',
    icon: 'Sparkles',
    readingTime: '6 min read',
    description: 'A beginner-friendly look at how AI systems generate text, images, and code by learning patterns from massive datasets.',
    relatedTechnologies: ['Generative AI', 'Deep Learning', 'Machine Learning'],
    resources: [
      { label: 'Google AI', url: 'https://ai.google/' },
      { label: 'Stanford AI', url: 'https://ai.stanford.edu/' },
    ],
    content: [
      {
        heading: 'What is Generative AI?',
        paragraphs: [
          'Generative AI is a category of artificial intelligence that creates new content — text, images, audio, video, or code — instead of only classifying or analyzing existing data. Systems like large language models and image diffusion models are common examples.',
          'The key idea is that the model learns the patterns, structures, and relationships in its training data, then uses that learned knowledge to produce new, similar-looking outputs when prompted.',
        ],
      },
      {
        heading: 'Training on large datasets',
        paragraphs: [
          'Generative models are trained on enormous collections of data — for a text model, that might be billions of web pages, books, and articles. During training, the model repeatedly tries to predict the next word (or pixel, for images) and adjusts its internal parameters to reduce errors.',
          'Over many rounds, the model develops a statistical understanding of how language or images are structured, which lets it generate coherent, contextually relevant content.',
        ],
      },
      {
        heading: 'Generating new content',
        paragraphs: [
          'When you give a trained model a prompt, it uses what it learned to produce a likely continuation. For text, it predicts one word at a time, feeding each new word back into itself. For images, diffusion models start from random noise and gradually refine it into a picture that matches the prompt.',
          'The output is not copied from the training data — it is newly generated based on learned patterns, which is why the same prompt can produce different results each time.',
        ],
      },
    ],
    keyPoints: [
      'Generative AI creates new content rather than only analyzing existing data.',
      'Models learn patterns from large training datasets.',
      'Text models predict the next word; image models refine noise into pictures.',
      'Outputs are generated, not copied, from training data.',
    ],
  },
  {
    id: 'machine-learning-explained',
    title: 'Machine Learning Explained',
    category: 'AI',
    icon: 'Brain',
    readingTime: '7 min read',
    description: 'Understand the three main types of machine learning — supervised, unsupervised, and reinforcement — with simple examples.',
    relatedTechnologies: ['Machine Learning', 'Deep Learning'],
    resources: [
      { label: 'IBM AI', url: 'https://www.ibm.com/think/topics/artificial-intelligence' },
      { label: 'Stanford AI', url: 'https://ai.stanford.edu/' },
    ],
    content: [
      {
        heading: 'What is machine learning?',
        paragraphs: [
          'Machine learning is a subset of AI where systems learn from data instead of following hand-written rules. You give the model examples, and it finds patterns that let it make predictions on new, unseen data.',
          'This is fundamentally different from traditional programming, where a developer writes exact step-by-step instructions for every situation.',
        ],
      },
      {
        heading: 'Supervised learning',
        paragraphs: [
          'In supervised learning, the training data includes the correct answers (labels). For example, you might train a model on thousands of emails labeled "spam" or "not spam." The model learns which features distinguish the two and can then classify new emails.',
          'It is called "supervised" because the model is guided by known outcomes during training.',
        ],
      },
      {
        heading: 'Unsupervised learning',
        paragraphs: [
          'In unsupervised learning, the data has no labels. The model tries to find structure on its own — for instance, grouping similar customers together based on their behavior, even though no group names were provided.',
          'This is useful for discovering hidden patterns or segments in data.',
        ],
      },
      {
        heading: 'Reinforcement learning',
        paragraphs: [
          'Reinforcement learning trains an agent to make decisions by trial and error. The agent takes actions in an environment, receives rewards or penalties, and gradually learns a strategy that maximizes long-term reward.',
          'This approach is used in robotics, game-playing AI, and navigation systems.',
        ],
      },
    ],
    keyPoints: [
      'Machine learning learns patterns from data instead of fixed rules.',
      'Supervised learning uses labeled data with known answers.',
      'Unsupervised learning finds structure in unlabeled data.',
      'Reinforcement learning learns by receiving rewards and penalties.',
    ],
  },
  {
    id: 'what-is-cloud-computing',
    title: 'What is Cloud Computing?',
    category: 'Cloud',
    icon: 'Cloud',
    readingTime: '5 min read',
    description: 'A simple introduction to computing services delivered over the internet, from storage to full applications.',
    relatedTechnologies: ['IaaS', 'PaaS', 'SaaS'],
    resources: [
      { label: 'AWS', url: 'https://aws.amazon.com/' },
      { label: 'Google Cloud', url: 'https://cloud.google.com/' },
    ],
    content: [
      {
        heading: 'The basic idea',
        paragraphs: [
          'Cloud computing means delivering computing services — servers, storage, databases, networking, software, and more — over the internet ("the cloud") instead of running them on your own local machines.',
          'A cloud provider owns and maintains the physical infrastructure, and you access the services you need on demand, usually paying only for what you use.',
        ],
      },
      {
        heading: 'Why it matters',
        paragraphs: [
          'The cloud lets you scale resources up or down in minutes, avoid large upfront hardware costs, and access the same technology used by major companies. It also enables global access, automatic backups, and rapid deployment of new applications.',
        ],
      },
      {
        heading: 'The three service models',
        paragraphs: [
          'Cloud services are usually grouped into three models: IaaS (Infrastructure as a Service) provides raw computing resources, PaaS (Platform as a Service) provides a managed platform for building apps, and SaaS (Software as a Service) provides ready-to-use applications.',
        ],
      },
    ],
    keyPoints: [
      'Cloud computing delivers computing services over the internet.',
      'Providers maintain the infrastructure; you pay for what you use.',
      'It enables scalability, flexibility, and global access.',
      'The three main service models are IaaS, PaaS, and SaaS.',
    ],
  },
  {
    id: 'iaas-vs-paas-vs-saas',
    title: 'IaaS vs PaaS vs SaaS',
    category: 'Cloud',
    icon: 'Layers',
    readingTime: '6 min read',
    description: 'Understand the three main cloud service models, what each one provides, and when to use them.',
    relatedTechnologies: ['IaaS', 'PaaS', 'SaaS'],
    resources: [
      { label: 'Microsoft Azure', url: 'https://azure.microsoft.com/' },
      { label: 'AWS', url: 'https://aws.amazon.com/' },
    ],
    content: [
      {
        heading: 'IaaS — Infrastructure as a Service',
        paragraphs: [
          'IaaS provides the lowest-level cloud services: virtual machines, storage, and networking. You rent the infrastructure and are responsible for the operating system, applications, and data.',
          'Example: renting a virtual server to host your own application. Best use case: when you need full control over the environment.',
        ],
      },
      {
        heading: 'PaaS — Platform as a Service',
        paragraphs: [
          'PaaS provides a managed platform where you can build and deploy applications without worrying about the underlying servers or operating systems. The provider handles infrastructure, updates, and scaling.',
          'Example: a managed app-hosting service where you only upload your code. Best use case: focusing on development without managing infrastructure.',
        ],
      },
      {
        heading: 'SaaS — Software as a Service',
        paragraphs: [
          'SaaS delivers fully functional applications over the internet, usually on a subscription basis. The provider manages everything — infrastructure, platform, and the application itself.',
          'Example: web-based email or a cloud document editor. Best use case: ready-to-use software with no maintenance required from the user.',
        ],
      },
    ],
    keyPoints: [
      'IaaS gives you raw infrastructure and maximum control.',
      'PaaS provides a managed platform so you focus only on your code.',
      'SaaS delivers complete, ready-to-use applications.',
      'Choosing a model depends on how much control you want vs. how much the provider manages.',
    ],
  },
  {
    id: 'what-is-cybersecurity',
    title: 'What is Cybersecurity?',
    category: 'Cybersecurity',
    icon: 'Shield',
    readingTime: '5 min read',
    description: 'An introduction to protecting systems, networks, and data from digital threats.',
    relatedTechnologies: ['CIA Triad', 'Multi-Factor Authentication'],
    resources: [
      { label: 'OWASP', url: 'https://owasp.org/' },
      { label: 'CISA', url: 'https://www.cisa.gov/' },
    ],
    content: [
      {
        heading: 'Why cybersecurity matters',
        paragraphs: [
          'Every day, billions of people and organizations rely on digital systems for communication, banking, healthcare, and work. Cybersecurity is the practice of protecting these systems, networks, and data from unauthorized access, attacks, and damage.',
          'A single breach can expose personal data, disrupt critical services, and cause significant financial and reputational harm.',
        ],
      },
      {
        heading: 'The CIA Triad',
        paragraphs: [
          'Cybersecurity is often guided by three core principles: Confidentiality (only authorized people can access information), Integrity (information stays accurate and unaltered), and Availability (systems and data are available when needed).',
          'Together these are known as the CIA triad, and they help organize how defenses are designed.',
        ],
      },
      {
        heading: 'Everyone has a role',
        paragraphs: [
          'Cybersecurity is not just for specialists. Strong passwords, multi-factor authentication, software updates, and skepticism toward suspicious links are simple habits that dramatically reduce risk for individuals and organizations alike.',
        ],
      },
    ],
    keyPoints: [
      'Cybersecurity protects systems, networks, and data from attacks.',
      'The CIA triad — confidentiality, integrity, availability — guides defense.',
      'Common threats include phishing, malware, and ransomware.',
      'Simple habits like MFA and updates greatly reduce risk.',
    ],
  },
  {
    id: 'how-phishing-attacks-work',
    title: 'How Phishing Attacks Work',
    category: 'Cybersecurity',
    icon: 'Fish',
    readingTime: '5 min read',
    description: 'Learn how phishing tricks people into revealing sensitive information and how to spot the signs.',
    relatedTechnologies: ['Phishing', 'Multi-Factor Authentication'],
    resources: [
      { label: 'CISA', url: 'https://www.cisa.gov/' },
      { label: 'NIST', url: 'https://www.nist.gov/' },
    ],
    content: [
      {
        heading: 'What is phishing?',
        paragraphs: [
          'Phishing is a type of social engineering attack where an attacker sends fraudulent messages — usually email or SMS — designed to trick people into revealing sensitive information like passwords, credit card numbers, or one-time codes.',
          'The messages often impersonate a trusted organization such as a bank, a delivery service, or a workplace IT department.',
        ],
      },
      {
        heading: 'Common warning signs',
        paragraphs: [
          'Phishing messages frequently create a sense of urgency ("your account will be closed in 24 hours"), use slight misspellings in sender addresses, contain unexpected attachments or links, and ask for sensitive data that legitimate organizations would never request by email.',
        ],
      },
      {
        heading: 'How to reduce the risk',
        paragraphs: [
          'Never click suspicious links or download unexpected attachments. Verify requests through a separate, trusted channel. Enable multi-factor authentication so a stolen password alone is not enough to access your account. Report suspicious messages instead of engaging with them.',
        ],
      },
    ],
    keyPoints: [
      'Phishing uses fraudulent messages to steal sensitive information.',
      'Urgency, fake sender addresses, and suspicious links are common signs.',
      'Never share passwords or codes in response to an email or text.',
      'Multi-factor authentication limits the damage of stolen passwords.',
    ],
  },
  {
    id: 'frontend-vs-backend',
    title: 'Frontend vs Backend',
    category: 'Web Development',
    icon: 'Code',
    readingTime: '6 min read',
    description: 'Understand the two halves of web development, what each one does, and how they work together.',
    relatedTechnologies: ['HTML', 'CSS', 'JavaScript', 'Node.js'],
    resources: [
      { label: 'MDN Web Docs', url: 'https://developer.mozilla.org/' },
    ],
    content: [
      {
        heading: 'The frontend',
        paragraphs: [
          'The frontend is everything the user sees and interacts with in the browser. It is built with HTML (structure), CSS (styling), and JavaScript (behavior), often organized with frameworks like React.',
          'The frontend is responsible for layout, user interaction, and sending requests to the backend for data.',
        ],
      },
      {
        heading: 'The backend',
        paragraphs: [
          'The backend runs on a server and handles the logic that users do not see — processing requests, interacting with databases, managing authentication, and serving data through APIs.',
          'Common backend technologies include Node.js, Python, and PHP, along with databases like PostgreSQL or MongoDB.',
        ],
      },
      {
        heading: 'How they connect',
        paragraphs: [
          'The frontend and backend communicate through APIs. When a user clicks a button, the frontend sends a request to a backend endpoint; the backend processes it, queries the database, and returns data the frontend displays.',
          'A full-stack developer works on both sides and understands how they connect.',
        ],
      },
    ],
    keyPoints: [
      'The frontend is the user-facing part built with HTML, CSS, and JavaScript.',
      'The backend handles server logic, APIs, authentication, and databases.',
      'They communicate through API requests.',
      'Full-stack developers work on both frontend and backend.',
    ],
  },
  {
    id: 'how-react-works',
    title: 'How React Works',
    category: 'Web Development',
    icon: 'Atom',
    readingTime: '6 min read',
    description: 'A clear explanation of components, the virtual DOM, and why React is so popular for building UIs.',
    relatedTechnologies: ['React', 'JavaScript'],
    resources: [
      { label: 'React', url: 'https://react.dev/' },
    ],
    content: [
      {
        heading: 'Components',
        paragraphs: [
          'React applications are built from components — small, reusable pieces of UI that each manage their own logic and appearance. A button, a form, and a whole page can each be a component.',
          'Components can be combined and nested, which keeps code organized and maintainable as applications grow.',
        ],
      },
      {
        heading: 'The virtual DOM',
        paragraphs: [
          'When data in a React component changes, React updates a lightweight in-memory representation of the UI called the virtual DOM. It then compares this new version with the previous one to determine exactly what changed.',
          'Only the changed parts are applied to the real DOM, which makes updates efficient and fast.',
        ],
      },
      {
        heading: 'Why it is popular',
        paragraphs: [
          'React is widely used because its component model scales well, its ecosystem is large, and it lets developers build complex, interactive interfaces with predictable behavior. Its flexibility makes it suitable for both small projects and large applications.',
        ],
      },
    ],
    keyPoints: [
      'React apps are built from reusable components.',
      'The virtual DOM enables efficient UI updates.',
      'Only changed parts of the real DOM are updated.',
      'React scales from small widgets to large applications.',
    ],
  },
  {
    id: 'what-are-ai-agents',
    title: 'What Are AI Agents?',
    category: 'AI',
    icon: 'Bot',
    readingTime: '5 min read',
    description: 'Understand AI systems that can plan, reason, and use tools to accomplish tasks autonomously.',
    relatedTechnologies: ['AI Agents', 'Machine Learning'],
    resources: [
      { label: 'Microsoft AI', url: 'https://www.microsoft.com/en-us/ai' },
      { label: 'Stanford AI', url: 'https://ai.stanford.edu/' },
    ],
    content: [
      {
        heading: 'From chatbot to agent',
        paragraphs: [
          'A chatbot answers questions, but an AI agent can take action. An AI agent is a system that perceives its environment, reasons about a goal, plans a sequence of steps, and uses tools to accomplish the task — often with a degree of autonomy.',
          'Many modern agents combine a large language model with the ability to call functions, search the web, run code, and interact with other software.',
        ],
      },
      {
        heading: 'How agents work',
        paragraphs: [
          'Given a goal, an agent breaks it into subtasks, chooses the right tool for each step, observes the results, and adjusts its plan. This loop — plan, act, observe, reflect — continues until the goal is reached or the agent asks for help.',
        ],
      },
      {
        heading: 'Where they are used',
        paragraphs: [
          'AI agents are being explored for software development assistants, customer support automation, research helpers, and workflow automation. The field is evolving rapidly, and agents are most reliable today in well-scoped tasks with clear feedback.',
        ],
      },
    ],
    keyPoints: [
      'AI agents can plan, reason, and use tools to accomplish goals.',
      'They loop through plan, act, observe, and reflect.',
      'They combine language models with the ability to take actions.',
      'They work best in well-scoped tasks with clear feedback.',
    ],
  },
  {
    id: 'introduction-to-quantum-computing',
    title: 'Introduction to Quantum Computing',
    category: 'Future Tech',
    icon: 'Atom',
    readingTime: '6 min read',
    description: 'A beginner-friendly introduction to qubits, superposition, and what quantum computers might solve.',
    relatedTechnologies: ['Quantum Computing'],
    resources: [
      { label: 'IBM Quantum', url: 'https://www.ibm.com/quantum' },
      { label: 'MIT', url: 'https://www.mit.edu/' },
    ],
    content: [
      {
        heading: 'Qubits and superposition',
        paragraphs: [
          'Classical computers use bits that are either 0 or 1. Quantum computers use quantum bits (qubits), which can exist in a superposition of both states at once. This lets quantum computers represent and process a much larger space of possibilities in parallel.',
          'Qubits can also be entangled, meaning the state of one can be correlated with another even at a distance.',
        ],
      },
      {
        heading: 'What quantum computers are good at',
        paragraphs: [
          'Quantum computers are not faster at everything. They are expected to outperform classical computers on specific problems — like simulating molecules for drug discovery, optimizing complex systems, and breaking certain encryption schemes.',
          'For everyday tasks like browsing the web, classical computers remain the right tool.',
        ],
      },
      {
        heading: 'Current status',
        paragraphs: [
          'Quantum computing is still in active research. Today\'s quantum computers are "noisy" and have a limited number of qubits, and maintaining quantum states requires extreme conditions such as very low temperatures.',
          'Researchers are working toward fault-tolerant quantum computers, but predictions about exact timelines are uncertain.',
        ],
      },
    ],
    keyPoints: [
      'Qubits use superposition to represent multiple states at once.',
      'Entanglement links qubits so their states correlate.',
      'Quantum computers excel at specific problems, not all tasks.',
      'The field is in active research with uncertain timelines.',
    ],
  },
];

export default articles;
