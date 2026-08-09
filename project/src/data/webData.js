// Page-specific data for the Web Development page.

export const frontendTechnologies = [
  {
    id: 'html',
    icon: 'FileCode',
    name: 'HTML',
    what: 'HyperText Markup Language — the standard language for structuring web pages and their content.',
    usedFor: 'Defining the structure and content of web pages using elements and tags.',
    difficulty: 'Beginner',
    resource: { label: 'MDN: HTML', url: 'https://developer.mozilla.org/en-US/docs/Web/HTML' },
  },
  {
    id: 'css',
    icon: 'Palette',
    name: 'CSS',
    what: 'Cascading Style Sheets — the language used to style and lay out web pages.',
    usedFor: 'Controlling colors, fonts, spacing, layout, and responsive design.',
    difficulty: 'Beginner',
    resource: { label: 'MDN: CSS', url: 'https://developer.mozilla.org/en-US/docs/Web/CSS' },
  },
  {
    id: 'javascript',
    icon: 'Code',
    name: 'JavaScript',
    what: 'The programming language of the web, used to make pages interactive and build full applications.',
    usedFor: 'Adding interactivity, handling events, and communicating with servers.',
    difficulty: 'Intermediate',
    resource: { label: 'MDN: JavaScript', url: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript' },
  },
  {
    id: 'react',
    icon: 'Atom',
    name: 'React',
    what: 'A component-based JavaScript library for building user interfaces.',
    usedFor: 'Building interactive, reusable UI components for single-page applications.',
    difficulty: 'Intermediate',
    resource: { label: 'React', url: 'https://react.dev/' },
  },
  {
    id: 'bootstrap',
    icon: 'LayoutGrid',
    name: 'Bootstrap',
    what: 'A popular CSS framework with prebuilt components and a responsive grid system.',
    usedFor: 'Quickly building responsive, consistent layouts without writing much custom CSS.',
    difficulty: 'Beginner',
    resource: { label: 'Bootstrap', url: 'https://getbootstrap.com/' },
  },
  {
    id: 'tailwind',
    icon: 'Wind',
    name: 'Tailwind CSS',
    what: 'A utility-first CSS framework for rapidly building custom designs directly in markup.',
    usedFor: 'Styling components with small utility classes instead of writing separate CSS.',
    difficulty: 'Beginner',
    resource: { label: 'Tailwind CSS', url: 'https://tailwindcss.com/' },
  },
];

export const backendTechnologies = [
  {
    id: 'nodejs',
    icon: 'Server',
    name: 'Node.js',
    what: 'A runtime that lets you run JavaScript on the server side.',
    usedFor: 'Building scalable network applications and APIs with JavaScript.',
    difficulty: 'Intermediate',
    resource: { label: 'Node.js', url: 'https://nodejs.org/' },
  },
  {
    id: 'express',
    icon: 'Server',
    name: 'Express.js',
    what: 'A minimal, fast web framework for Node.js.',
    usedFor: 'Building REST APIs and web applications on top of Node.js.',
    difficulty: 'Intermediate',
    resource: { label: 'Express', url: 'https://expressjs.com/' },
  },
  {
    id: 'python',
    icon: 'Code',
    name: 'Python',
    what: 'A versatile, readable programming language used widely on the server.',
    usedFor: 'Web backends (e.g. with Django or Flask), data science, and AI.',
    difficulty: 'Beginner',
    resource: { label: 'Python', url: 'https://www.python.org/' },
  },
  {
    id: 'php',
    icon: 'Code',
    name: 'PHP',
    what: 'A server-side scripting language built specifically for the web.',
    usedFor: 'Building dynamic websites and content management systems like WordPress.',
    difficulty: 'Beginner',
    resource: { label: 'PHP', url: 'https://www.php.net/' },
  },
];

export const databaseTechnologies = [
  {
    id: 'mongodb',
    icon: 'Database',
    name: 'MongoDB',
    what: 'A popular NoSQL database that stores data in flexible, JSON-like documents.',
    usedFor: 'Applications with fast-changing or unstructured data.',
    difficulty: 'Intermediate',
    resource: { label: 'MongoDB', url: 'https://www.mongodb.com/' },
  },
  {
    id: 'mysql',
    icon: 'Database',
    name: 'MySQL',
    what: 'A widely used open-source relational database using SQL.',
    usedFor: 'Structured data with clear relationships, such as e-commerce or user accounts.',
    difficulty: 'Intermediate',
    resource: { label: 'MySQL', url: 'https://www.mysql.com/' },
  },
  {
    id: 'postgresql',
    icon: 'Database',
    name: 'PostgreSQL',
    what: 'A powerful open-source relational database known for reliability and features.',
    usedFor: 'Complex queries and applications that need strong data integrity.',
    difficulty: 'Intermediate',
    resource: { label: 'PostgreSQL', url: 'https://www.postgresql.org/' },
  },
];

export const frontendBackendComparison = {
  frontend: [
    { label: 'User interface', description: 'Everything the user sees and interacts with.' },
    { label: 'Browser', description: 'Runs in the user\'s web browser.' },
    { label: 'HTML / CSS / JS', description: 'Built with these core technologies and frameworks.' },
    { label: 'User interaction', description: 'Handles clicks, forms, and visual feedback.' },
  ],
  backend: [
    { label: 'Server logic', description: 'Processes requests and business rules.' },
    { label: 'APIs', description: 'Provides endpoints the frontend calls for data.' },
    { label: 'Authentication', description: 'Verifies who the user is and what they can do.' },
    { label: 'Database operations', description: 'Reads and writes data in databases.' },
  ],
};

export const webRoadmap = [
  { step: 1, label: 'HTML', description: 'Learn the structure of web pages with elements, tags, and semantic markup.' },
  { step: 2, label: 'CSS', description: 'Learn styling, layout, and responsive design with CSS and a framework.' },
  { step: 3, label: 'JavaScript', description: 'Add interactivity and learn the fundamentals of programming in the browser.' },
  { step: 4, label: 'Git & GitHub', description: 'Learn version control to track changes and collaborate on code.' },
  { step: 5, label: 'React / Frontend Framework', description: 'Build component-based UIs with a modern framework.' },
  { step: 6, label: 'Backend', description: 'Learn server-side programming with Node.js, Python, or similar.' },
  { step: 7, label: 'Database', description: 'Understand how to store and query data with SQL or NoSQL databases.' },
  { step: 8, label: 'Deployment', description: 'Deploy your application to the web so others can access it.' },
];

export default { frontendTechnologies, backendTechnologies, databaseTechnologies, frontendBackendComparison, webRoadmap };
