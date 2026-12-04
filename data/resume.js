/*
  Text version of public/Resume/Charl_Eduard_Narvaez_CV.pdf for the chat assistant.
  Update this when the CV changes.
  Deliberately left out: the phone number and the References section (other people's
  contact details should never be repeated by a public bot).
*/
const resume = `
HEADLINE: Web Developer / Software Engineer
PORTFOLIO: cenarvaez.vercel.app

SKILLS & TECH STACK
- Frontend: HTML, CSS, Bootstrap, JavaScript, React.js, Next.js
- Backend: Node.js (Express), PostgreSQL, REST API, MySQL, TypeScript, Java & Java Swing
- Tools & workflows: Git & GitHub, Postman
- Key competencies: problem solving, debugging, teamwork, software development, Agile project management

PROFESSIONAL EXPERIENCE

Mid Full Stack Web Developer, Action Auto Sales & Finance LLC (Feb 2026 - Present)
- Develops and maintains web application features for the Transportation / Load Board system
- Builds both frontend (UI) and backend (server and database) functionality for business workflows
- Created and improved interfaces such as forms, dashboards, and tables
- Implemented real-time updates so data stays current without manual refresh
- Applied validation and error handling for accurate, reliable data processing
- Fixed bugs and resolved system issues to improve performance and stability; optimized slow features
- Tests and quality-checks updates before deploying to production
- Collaborates with team members and senior developers to integrate system features
- Worked on key features: load creation, driver assignment, and proof-of-delivery submission
- Helped improve the CRM login page layout, spacing, and readability
- Implemented an AI-powered assistant feature called "Supra Leo" that helps generate and improve message content
- Enhanced the Settings and Reports pages for better navigation and usability

Full Stack Software Engineer, Ember - Freelance (Oct 2025 - Dec 2025)
- Led end-to-end development of a full-stack fitout management platform, from system architecture to deployment, using modern TypeScript technologies
- Implemented Role-Based Access Control (RBAC) across Admin, Contractor, and User portals
- Built a complete project and task lifecycle workflow with phases, approvals, deadlines, discussion threads, and board/list/phase views
- Engineered secure authentication and session reliability: protected routes, token refresh, centralized state/context management
- Delivered dashboards and operational insights (activities, timelines, stats, notifications)
- Streamlined document and workflow operations with file management, policy/process modals, and Excel upload support

Web Developer, MPOtech Digital System Inc. (Apr 2024 - Dec 2024)
- Handled the HRMS portal used by 1,000+ employees in MPOtech and its sister company
- Fixed code errors and optimized Laravel PHP scripts, improving page load speed by around 30% and reducing server storage usage
- Worked with senior developers from the sister company to improve compatibility and user experience
- Solved MySQL database issues to keep employee records accessible and up to date
- Walked HR supervisors and department heads through the portal's features

Technical Engineer, Yumex Philippines Co. (Nov 2023 - Mar 2024)
- Collected and analyzed data to improve production efficiency by 15%
- Helped design and test system upgrades alongside other engineers
- Applied best practices to improve product quality and reduce defects

IT Support Specialist (Intern), Your Virtual World (Sep 2022 - Feb 2023)
- Assisted 50+ employees with tech issues within agreed timelines
- Did regular computer maintenance and fixed blue screen errors, cutting downtime by nearly 40%
- Set up hardware, software, and network connections for new hires
- Handled remote desktop support plus backup and recovery systems

PROJECTS LISTED ON THE CV
- Fitout Manager (Next.js, TypeScript, Node.js, React, Express): RBAC, project and task lifecycle workflow, secure authentication and sessions, actionable dashboards
- Suprah-App (Next.js, TypeScript, Node.js, React, Express): driver tracker using Mapbox, Stripe payments for dealers, drivers, and customers, Reports page, Transportation page
- Budget Tracker System (Java, Java Swing): user authentication, profile management, data security, expense tracking, savings goals, analytics reports, database integration, session control
- HRMS Portal (PHP Laravel): employee profile management, leave application and approval, attendance tracking, document uploads and storage, HR announcements, performance records

CERTIFICATES
- The Complete Full-Stack Web Development Bootcamp, Udemy (May 2025 - Sep 2025): HTML, CSS, JavaScript, Node.js, React.js, PostgreSQL
- Programming (Java) NC III, JOYSIS Tech Voc Inc. (Nov 2025 - Dec 2025): Java, SQL & MySQL, XAMPP, Java Swing, Lambda

REFERENCES: available on request (ask via email). Do not name or share contact details of references.
`.trim();

export default resume;
