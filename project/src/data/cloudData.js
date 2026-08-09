// Page-specific data for the Cloud Computing page.

export const serviceModels = [
  {
    id: 'iaas',
    name: 'IaaS',
    fullName: 'Infrastructure as a Service',
    icon: 'Server',
    definition: 'The provider supplies virtualized computing resources — servers, storage, and networking — over the internet. You manage the operating system, applications, and data.',
    example: 'Renting a virtual machine to host your own application.',
    useCase: 'Best when you need full control over the computing environment.',
  },
  {
    id: 'paas',
    name: 'PaaS',
    fullName: 'Platform as a Service',
    icon: 'Layers',
    definition: 'The provider delivers a managed platform where you can build and deploy applications without managing the underlying servers or operating systems.',
    example: 'A managed app-hosting service where you only upload your code.',
    useCase: 'Best for developers who want to focus on code, not infrastructure.',
  },
  {
    id: 'saas',
    name: 'SaaS',
    fullName: 'Software as a Service',
    icon: 'Cloud',
    definition: 'The provider delivers complete, ready-to-use applications over the internet, usually on a subscription basis. Everything is managed for you.',
    example: 'A web-based email service or cloud document editor.',
    useCase: 'Best when you want ready-to-use software with no maintenance.',
  },
];

export const deploymentModels = [
  {
    id: 'public',
    name: 'Public Cloud',
    icon: 'Globe',
    description: 'Cloud resources owned and operated by a provider and shared over the internet by many customers. It offers the highest scalability and lowest upfront cost.',
  },
  {
    id: 'private',
    name: 'Private Cloud',
    icon: 'Lock',
    description: 'Cloud infrastructure used exclusively by one organization. It can be hosted on-premises or by a provider, offering more control and customization.',
  },
  {
    id: 'hybrid',
    name: 'Hybrid Cloud',
    icon: 'Shuffle',
    description: 'A combination of public and private clouds that work together, letting organizations keep sensitive data private while scaling workloads on the public cloud.',
  },
];

export const cloudPlatforms = [
  {
    id: 'aws',
    name: 'AWS',
    fullName: 'Amazon Web Services',
    icon: 'Cloud',
    description: 'The most widely adopted cloud platform, offering over 200 services including compute, storage, databases, and AI across a global network of data centers.',
    url: 'https://aws.amazon.com/',
  },
  {
    id: 'azure',
    name: 'Microsoft Azure',
    fullName: 'Microsoft Azure',
    icon: 'Cloud',
    description: 'Microsoft\'s cloud platform, known for deep integration with enterprise tools and a large global network of data centers.',
    url: 'https://azure.microsoft.com/',
  },
  {
    id: 'gcp',
    name: 'Google Cloud',
    fullName: 'Google Cloud Platform',
    icon: 'Cloud',
    description: 'Google\'s cloud platform, recognized for strong capabilities in data analytics, machine learning, and AI.',
    url: 'https://cloud.google.com/',
  },
];

export const cloudArchitecture = [
  { icon: 'User', label: 'User', description: 'The person or device making a request.' },
  { icon: 'Globe', label: 'Internet', description: 'The network that connects users to the cloud.' },
  { icon: 'Cloud', label: 'Cloud Platform', description: 'The provider that hosts the services.' },
  { icon: 'Cpu', label: 'Compute', description: 'Processing power (virtual machines, containers, serverless).' },
  { icon: 'Database', label: 'Storage', description: 'Where files and objects are kept.' },
  { icon: 'Database', label: 'Database', description: 'Structured data services for applications.' },
  { icon: 'Network', label: 'Networking', description: 'Connections that route traffic securely.' },
];

export const cloudBenefits = [
  { icon: 'TrendingUp', title: 'Scalability', description: 'Scale resources up or down in minutes to match demand.' },
  { icon: 'Shuffle', title: 'Flexibility', description: 'Choose the services, tools, and configurations that fit your needs.' },
  { icon: 'CheckCircle', title: 'Availability', description: 'Redundant infrastructure helps keep applications online.' },
  { icon: 'Globe', title: 'Global Access', description: 'Reach users from data centers around the world.' },
  { icon: 'Wallet', title: 'Cost Efficiency', description: 'Pay only for what you use, avoiding large upfront hardware costs.' },
];

export default { serviceModels, deploymentModels, cloudPlatforms, cloudArchitecture, cloudBenefits };
