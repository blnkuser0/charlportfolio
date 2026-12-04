/*
  Text version of public/Resume/Charl_Eduard_Narvaez_CV.pdf for the chat assistant.
  Update this when the CV changes.
  Deliberately left out: the phone number and any references (other people's
  contact details should never be repeated by a public bot).
*/
const resume = `
HEADLINE: Full-Stack Web Developer | AI-Assisted Software Engineer
PORTFOLIO: cenarvaez.vercel.app

PROFESSIONAL SUMMARY
Full-stack developer who builds and maintains enterprise CRM, transportation, workforce-management, and internal communication systems used in daily business operations. Works across Next.js, React, TypeScript, Node.js, Express, PostgreSQL, and MongoDB, with production integrations for Telnyx SMS and VoIP, Google Gemini, Stripe, and Mapbox, plus Electron desktop applications. Uses Claude, ChatGPT, OpenAI Codex, and Gemini for AI-assisted development: implementation planning, debugging, code review, and faster iteration.

TECHNICAL SKILLS
- Frontend: JavaScript, TypeScript, React.js, Next.js, Tailwind CSS, HTML, CSS, Bootstrap, jQuery
- Backend: Node.js, Express.js, REST APIs, WebSockets, JWT, PHP, Laravel, Java
- Databases: PostgreSQL, MongoDB, MySQL
- Integrations: Telnyx (SMS and VoIP), Google Gemini API, Stripe, Mapbox GL JS, Clerk, Webhooks
- Desktop: Electron.js, Screen Capture API, MediaRecorder API
- Cloud and tools: Vercel, AWS, Git, GitHub, Postman
- AI-assisted development: Claude, ChatGPT, OpenAI Codex, Gemini; implementation planning, debugging, code review, refactoring
- Engineering practices: RBAC, authentication and session management, validation and error handling, functional, integration, and regression testing, performance optimization

PROFESSIONAL EXPERIENCE

Mid Full Stack Web Developer, Action Auto Sales & Finance LLC (Feb 2026 - Present)
- Develop and maintain enterprise CRM, transportation and load-board, workforce-management, and internal communication systems used in daily business operations
- Build end-to-end CRM features: lead management, customer lifecycle tracking, appointment scheduling, sales pipelines, reporting dashboards, and automated workflows
- Integrate Telnyx-powered SMS, VoIP calling, and unified customer communication, including automated reminders and missed-call text-back
- Develop AI-powered customer engagement tools with Google Gemini (intelligent responses, automated workflows, human-agent handoffs); implemented Supra Leo, an assistant that helps staff write and refine messages
- Develop and maintain TimeProof and its Electron desktop application for employee time tracking, activity monitoring, screen capture, and device management
- Build real-time messaging, notifications, location tracking, and team collaboration features; delivered load creation, driver assignment, and proof-of-delivery submission for transportation operations
- Manage third-party API integrations, database operations, production deployments, performance optimization, and system reliability
- Conduct functional, integration, and regression testing before releases

Full Stack Software Engineer (Freelance), Ember (Oct 2025 - Dec 2025)
- Led development of a TypeScript-based fitout management platform from system architecture through deployment
- Implemented role-based access control (RBAC) across Admin, Contractor, and User portals
- Built project and task workflows with phases, approvals, deadlines, discussion threads, and board, list, and phase views
- Developed protected routes, token refresh handling, and centralized application state for authentication and session reliability
- Added dashboards, activity timelines, notifications, file management, and Excel uploads

Web Developer, MPOtech Digital System Inc. (Apr 2024 - Dec 2024)
- Maintained a Laravel and MySQL HRMS serving more than 1,000 employees across MPOtech and a sister company
- Debugged and optimized PHP/Laravel code, improving page-load speed by about 30% and reducing server storage usage
- Resolved MySQL data-access issues, collaborated with senior developers on compatibility, and trained HR supervisors on the portal

Technical Engineer, Yumex Philippines Co. (Nov 2023 - Mar 2024)
- Collected and analyzed production data to support a 15% improvement in manufacturing efficiency
- Assisted engineering teams with system-upgrade testing and process improvements for quality and defect reduction

IT Support Specialist (Intern), Your Virtual World (Sep 2022 - Feb 2023)
- Provided hardware, software, network, and remote-desktop support to more than 50 employees
- Performed maintenance and diagnosed recurring issues, cutting downtime by nearly 40%
- Configured devices and software for new hires and supported backup and recovery

SELECTED PROJECTS
- Suprah CRM / Suprah-AI (Next.js, Node.js, TypeScript, MongoDB): CRM and load-board platform for transportation logistics with real-time updates, AI-powered tools, Mapbox driver tracking, Stripe payments for dealers, drivers, and customers, and operational reporting
- UCTG Workspace (Next.js, TypeScript, Express, MongoDB, Socket.IO): internal workspace with projects and tasks, real-time team chat, time tracking and attendance, two-step leave approvals, client billing, and per-module role-based permissions
- Fitout Manager (Next.js, Node.js, TypeScript, MongoDB): role-based portals, secure authentication, project approvals, task tracking, budgeting, and activity dashboards
- Apex Innovations Website (Next.js, React, TypeScript, Tailwind CSS): company profile and marketing site at apexinnovations.ph with a consultation inquiry form
- Budget Tracker System (Java, Java Swing): desktop budgeting app with authentication, profiles, expenses, savings goals, reporting, database integration, and session control

EDUCATION
- Bachelor of Science in Computer Engineering, National College of Science and Technology (2023)

CERTIFICATIONS AND TRAINING
- Web Developer Internship, Alpha Centauri (Feb 2026)
- Programming (Java) NC III, Joysis Tech Voc Inc. (Dec 2025): Java, SQL & MySQL, XAMPP, Java Swing, Lambda
- The Complete Full-Stack Web Development Bootcamp, Udemy (Sep 2025): HTML, CSS, JavaScript, Node.js, React.js, PostgreSQL

REFERENCES: available on request (ask via email). Do not name or share contact details of references.
`.trim();

export default resume;
