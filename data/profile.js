/* Single source of truth for personal info — used by the page and by the chat assistant */
const profile = {
  name: 'Charl Eduard Narvaez',
  shortName: 'Charl',
  role: 'Full Stack Developer',
  location: 'Philippines',
  email: 'charleduardnarvaez24@gmail.com',
  resume: '/Resume/Charl_Eduard_Narvaez_CV.pdf',
  photo: '/images/pfp.png',
  socials: {
    github: 'https://github.com/blnkuser0',
    linkedin: 'https://www.linkedin.com/in/charleduardnarvaez/',
  },
  /* Rotating line under the name in the hero */
  roles: ['full-stack developer', 'next.js · node.js · typescript', 'based in the philippines'],
  intro:
    "I build full-stack web apps: dashboards, CRMs, and internal tools that teams use every day. I also like the unglamorous part: fixing edge cases, speeding things up, and making features hold up in production.",
  about: [
    "Most of my work sits between the frontend and the backend: API integrations, validation logic, real-time features, and the UI that ties them together. I usually work on real business requirements, so a feature isn't done until it survives actual users.",
    "I enjoy improving existing systems just as much as building new ones. A lot of what I've learned came from chasing down edge cases, testing flows end to end, and cleaning things up before they ship.",
    "Outside of work, I build side projects to try new tools and keep sharpening the basics.",
  ],
  statement: 'I care less about shiny demos and more about software that still works on a busy Monday.',
  focus: 'Full-stack features, API integrations, and reliability',
  education: 'B.S. Computer Engineering, National College of Science and Technology (2023)',
  openTo: 'Open to full-time roles, freelance work, and collaborations.',
};

export const services = [
  {
    id: 'fullstack',
    title: 'Ship full-stack features',
    description: 'From database architecture to the last pixel, I build scalable web applications using Next.js, React, Node.js, and TypeScript.',
  },
  {
    id: 'api',
    title: 'Build APIs and integrations',
    description: 'REST APIs, authentication, webhooks, role-based access, and third-party integrations that connect business systems.',
  },
  {
    id: 'systems',
    title: 'Build business-critical systems',
    description: 'CRM platforms, sales pipelines, transportation systems, HRMS, employee monitoring, and workforce management tools.',
  },
  {
    id: 'realtime',
    title: 'Connect people in real time',
    description: 'SMS, VoIP calling, live messaging, notifications, and customer communication through integrated platforms like Telnyx.',
  },
  {
    id: 'ai',
    title: 'Automate workflows with AI',
    description: 'AI-powered customer engagement, intelligent responses, automated reminders, lead workflows, and human-agent handoffs.',
  },
  {
    id: 'desktop',
    title: 'Build beyond the browser',
    description: 'Electron desktop applications, screen capture, activity monitoring, device management, and geolocation tracking.',
  },
  {
    id: 'production',
    title: 'Keep production running',
    description: 'Production debugging, deployment, regression testing, performance optimization, and continuous system improvements.',
  },
];

export default profile;
