const uctgFeatures = [
  {
    title: "Timeproof",
    description: "Clock in, take breaks, and track hours against the scheduled shift. Every record is time-stamped and auditable.",
    image: "/images/uctg/uctg-timeproof.png",
  },
  {
    title: "Attendance",
    description: "Live team board showing who is on shift, on break, offline, or on leave, grouped by night and day shifts.",
    image: "/images/uctg/uctg-attendance.png",
  },
  {
    title: "Employee Timesheet",
    description: "Per-employee calendar for the pay cut-off with hours worked, overtime, absences, and editable time entries.",
    image: "/images/uctg/uctg-attendance-employee.png",
  },
  {
    title: "Leave Requests",
    description: "Time-off requests with a two-step approval flow: HR review followed by the admin's final decision.",
    image: "/images/uctg/uctg-time-away.png",
  },
  {
    title: "Leave Calendar",
    description: "Monthly calendar of approved and pending leaves so everyone can see who is away.",
    image: "/images/uctg/uctg-time-away-calendar.png",
  },
  {
    title: "Employee Management",
    description: "Employee directory with search and filters by role, shift, and employment status.",
    image: "/images/uctg/uctg-employee-management.png",
  },
  {
    title: "Roles & Permissions",
    description: "Custom roles with granular, per-module permissions for projects, attendance, leaves, and user management.",
    image: "/images/uctg/uctg-roles-permissions.png",
  },
  {
    title: "Client Payments",
    description: "Track client contracts, monthly installments, collections, and upcoming or overdue payments.",
    image: "/images/uctg/uctg-client-payments.png",
  },
];

const projects = [
  {
    id: 1,
    title: "Suprah-AI",
    tech: ["Next.js", "TypeScript", "Node.js", "MongoDB", "Electron", "Telnyx"],
    description:
      "All-in-one business platform for an auto dealership group: a CRM with a unified SMS, call, and email inbox, real-time team messaging (SupraSpace), workforce time tracking with an Electron desktop app (TimeProof), location tracking, and a transportation load board.",
    images: ["/images/suprah/supra.png",
      "/images/suprah/crm-login.png",
    ],
    url: "",
    github: "",
  },
  {
    id: 8,
    title: "UCTG Workspace",
    tech: ["Next.js", "TypeScript", "Express", "MongoDB", "Socket.IO"],
    description:
      "All-in-one internal workspace for Ugnexa Catalyst covering projects and tasks, real-time team chat, time tracking and attendance, leave approvals, client billing, and role-based access control.",
    images: uctgFeatures.map((f) => f.image),
    features: uctgFeatures,
    url: "",
    github: [
      { label: "Frontend", url: "https://github.com/blnkuser0/uctg-frontend" },
      { label: "Backend", url: "https://github.com/blnkuser0/uctg-backend" },
    ],
  },
  {
    id: 2,
    title: "Fitout Manager",
    tech: ["Node.js", "Next.js", "TypeScript", "MongoDB"],
    description:
      "Full-stack fitout management platform with multi-role access, project workflows, budgeting, and real-time collaboration.",
    images: ["/images/fitout.png",
      "/images/fitout/fit-dash.png",
      "/images/fitout/fit-project.png",
      "/images/fitout/fit-mess.png",
    ],
    url: "https://fitout-manager-mockup.vercel.app/",
    github: "",
  },
  {
    id: 7,
    title: "Apex Innovations",
    tech: ["Next.js", "React", "TypeScript", "Tailwind CSS"],
    description:
      "Responsive company profile and marketing website for Apex Innovations Inc., showcasing its IT products, technology solutions, and industries served, with a contact form for consultation inquiries.",
    images: ["/images/apex/1.png"],
    url: "https://apexinnovations.ph/",
    github: "",
  },
  {
    id: 3,
    title: "Book Review",
    tech: ["Node.js", "Express", "EJS", "passport.js"],
    description:
      "Full-stack app for sharing book reviews with genre filters, user authentication, and image uploads.",
    images: ["/images/book-review.png"],
    url: "https://book-review-jhz8.onrender.com",
    github: "https://github.com/blnkuser0/book-review",
  },
  {
    id: 4,
    title: "Expense Tracker",
    tech: ["Node.js", "Express", "EJS"],
    description:
      "Personal expense manager with CRUD operations, PostgreSQL storage, and a responsive Bootstrap UI.",
    images: ["/images/expense-tracker.png"],
    url: "https://expense-tracker-e7j8.onrender.com",
    github: "https://github.com/blnkuser0/expense-tracker",
  },
  {
    id: 5,
    title: "Todo Weather App",
    tech: ["Node.js", "Express.js", "API"],
    description:
      "Task manager that links todos to cities and fetches live weather data via the OpenWeatherMap API.",
    images: ["/images/todo.png"],
    url: "https://todo-weather-app.onrender.com",
    github: "https://github.com/blnkuser0/Todo-Weather-App",
  },
  {
    id: 6,
    title: "Book List App",
    tech: ["Node.js", "Express.js", "Rest API"],
    description:
      "Full-stack JavaScript app serving both a web UI and REST API endpoints for CRUD operations on books.",
    images: ["/images/list-app.png"],
    url: "https://book-list-app-saki.onrender.com",
    github: "https://github.com/blnkuser0/book-list-app",
  },
];

export default projects;
