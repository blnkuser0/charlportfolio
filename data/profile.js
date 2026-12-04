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
    description: 'From the database schema to the last pixel, mostly with Next.js, Node.js, and TypeScript.',
  },
  {
    id: 'api',
    title: 'Build APIs that behave',
    description: 'REST endpoints, authentication, and role-based access that the rest of the system can rely on.',
  },
  {
    id: 'dashboard',
    title: 'Make internal tools',
    description: 'CRMs, HRMS portals, attendance and workspace apps that teams open every day.',
  },
  {
    id: 'ai',
    title: 'Add AI where it helps',
    description: 'Practical AI features inside real products, like the tools in a logistics CRM and load board.',
  },
  {
    id: 'optimize',
    title: "Fix what's slow or broken",
    description: 'Production debugging, edge cases, and performance work, like cutting page load time by about 30%.',
  },
];

/* Extra numbers shown under the hero (years and project count are computed) */
export const highlights = [
  { value: '1,000+', label: 'employees on an HRMS I maintained' },
  { value: '30%', label: 'faster page loads after a cleanup' },
];

export default profile;
