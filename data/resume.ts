// ============================================================================
// SAMRUDDHI_OS — SINGLE SOURCE OF TRUTH
// Everything in the app reads from this file. Edit here, the whole OS updates.
// All content below is taken directly from Samruddhi Jivan Katole's CV.
// ============================================================================

export const profile = {
  name: "Samruddhi Jivan Katole",
  callsign: "SAMRUDDHI_OS",
  roles: [
    "Software Engineer",
    "Full-Stack Developer",
    "ERP Systems Builder",
    "AI Product Tinkerer",
  ],
  location: "Shegaon, Maharashtra, India",
  email: "samruddhikatole@gmail.com",
  phone: "+91-7666392039",
  links: {
    github: "https://github.com/Samruddhi6113",
    githubUser: "Samruddhi6113",
    linkedin: "https://www.linkedin.com/in/samruddhikatole",
  },
  // One-line mission statement shown in the hero HUD.
  tagline:
    "I build scalable, business-critical systems — from ERP backends to AI-powered products.",
  // Longer bio used by the AI assistant.
  bio: `Software Engineer based in Maharashtra, India. Computer Science & Engineering graduate (CGPA 8.6) from Shri Sant Gajanan Maharaj College of Engineering. Currently building and maintaining ERP modules at Bizsense Solutions with ASP.NET MVC, C#, and SQL Server. Strong full-stack background across React, Python/Flask, and Java, with a track record of shipping AI-powered and data-driven products.`,
};

export type Mission = {
  id: string;
  org: string;
  role: string;
  location: string;
  period: string;
  status: "active" | "complete";
  // planet visual config
  planet: { color: string; size: number; ring: boolean };
  summary: string;
  highlights: string[];
  stack: string[];
};

// WORK EXPERIENCE — rendered as planets on the career timeline.
export const missions: Mission[] = [
  {
    id: "bizsense",
    org: "Bizsense Solutions Pvt. Ltd",
    role: "Software Engineer",
    location: "Nagpur, India",
    period: "Jul 2025 — Present",
    status: "active",
    planet: { color: "#5EE9F5", size: 1.5, ring: true },
    summary:
      "Building and maintaining scalable ERP modules and resolving production-critical defects.",
    highlights: [
      "Developed and maintained ERP modules using ASP.NET MVC, C#, JavaScript, SQL Server and REST APIs, delivering scalable, business-critical solutions.",
      "Analyzed, debugged and resolved software defects and production issues through root-cause analysis, improving system reliability and performance.",
      "Designed and implemented new business features while collaborating with QA, analysts and stakeholders to improve functionality and UX.",
      "Optimized database queries and backend processes, and wrote unit tests to ensure performance, code quality and stability.",
    ],
    stack: ["ASP.NET MVC", "C#", "SQL Server", "JavaScript", "REST APIs"],
  },
  {
    id: "truscholar",
    org: "TruScholar — Asset Chain Techlligence Pvt Ltd",
    role: "Full Stack Tech Intern",
    location: "Amravati, India",
    period: "Jul 2024 — Mar 2025",
    status: "complete",
    planet: { color: "#8B6CFF", size: 1.25, ring: true },
    summary:
      "Shipped a certificate-design tool, a profile-aware browser extension, and analytics instrumentation.",
    highlights: [
      "Developed a Certificate Designer Tool with React.js and Konva.js, enabling dynamic certificate creation, customization and template management.",
      "Built a browser extension that automates job-application form filling by securely extracting and mapping profile data from TruScholar Wallet.",
      "Integrated Microsoft Clarity analytics to track interactions, analyze behavior, and support data-driven product improvements.",
      "Enhanced performance and UX by adding features, optimizing workflows and resolving UI/UX bottlenecks.",
    ],
    stack: ["React.js", "Konva.js", "Browser Extensions", "Microsoft Clarity"],
  },
  {
    id: "railways",
    org: "Electric Loco Shed (Indian Railways)",
    role: "Software Development Intern",
    location: "Bhusawal, India",
    period: "May 2024 — Jul 2024",
    status: "complete",
    planet: { color: "#FF8A3D", size: 1.1, ring: false },
    summary:
      "Built an Android exam-prep app for railway employees with real-time Firebase data.",
    highlights: [
      "Developed an Android app with Java and Firebase to help employees prepare for exams via mock tests and study materials.",
      "Designed user-friendly interfaces enabling easy navigation and efficient study sessions.",
      "Integrated Firebase for real-time data management, ensuring reliable performance and secure data handling.",
    ],
    stack: ["Java", "Firebase", "Android"],
  },
];

export type Project = {
  id: string;
  name: string;
  tagline: string;
  classification: string;
  stack: string[];
  highlights: string[];
};

// PROJECTS — rendered in the Project Command Center.
export const projects: Project[] = [
  {
    id: "eloqify",
    name: "Eloqify",
    tagline: "AI-Powered Interview Platform",
    classification: "AI / PRODUCT",
    stack: ["React.js", "Python", "Flask", "Gemini API"],
    highlights: [
      "AI-driven interview prep with simulation, personalized practice and real-time feedback to boost candidate readiness.",
      "Secure user authentication and session management for reliable access control and data protection.",
      "Gemini API integration for intelligent interview analysis, performance evaluation and improvement recommendations.",
    ],
  },
  {
    id: "locoinsight",
    name: "LocoInsight",
    tagline: "Railway Exam-Prep Engine",
    classification: "MOBILE / EDU",
    stack: ["Java", "XML", "Firebase"],
    highlights: [
      "Section-wise, categorized question bank tailored for Railway exams.",
      "Mock exam simulation replicating real conditions: 110 questions, 2-hour limit.",
      "Performance analytics tracking current and average scores over time.",
    ],
  },
  {
    id: "meraki",
    name: "Meraki",
    tagline: "Full-Stack E-Commerce Platform",
    classification: "FULL-STACK / COMMERCE",
    stack: ["HTML", "CSS", "JavaScript", "PHP", "MySQL"],
    highlights: [
      "Full-stack e-commerce platform built for a startup business.",
      "Razorpay payment-gateway integration with full shopping-cart functionality.",
      "Responsive UI improving the customer experience across devices.",
    ],
  },
];

// SKILL GALAXY — grouped clusters of floating skill planets.
export const skillClusters: { cluster: string; color: string; skills: string[] }[] = [
  { cluster: "Languages", color: "#5EE9F5", skills: ["C#", "Java", "Python", "SQL"] },
  {
    cluster: "Web",
    color: "#8B6CFF",
    skills: ["ASP.NET MVC", "React.js", "JavaScript", "HTML5", "CSS3", "Bootstrap", "jQuery", "REST APIs"],
  },
  { cluster: "Data", color: "#FF8A3D", skills: ["SQL Server", "MySQL", "Firebase"] },
  {
    cluster: "Concepts",
    color: "#FFB347",
    skills: ["OOP", "DSA", "SDLC", "Agile", "Debugging", "ERP Systems"],
  },
  {
    cluster: "Tools",
    color: "#5EE9F5",
    skills: ["Git & GitHub", "Visual Studio", "VS Code", "IntelliJ", "Android Studio", "MS Clarity"],
  },
];

// ACHIEVEMENT VAULT.
export const achievements: { id: string; title: string; detail: string; metric?: string }[] = [
  {
    id: "nptel",
    title: "NPTEL Elite + Gold — DSA in Java",
    detail: "Top 1% nationwide. Conducted by IIT Kharagpur.",
    metric: "TOP 1%",
  },
  {
    id: "scraper",
    title: "Web Scraping Solution — Bharat Solutions",
    detail: "90%+ CAPTCHA-resolution success; +40% extraction efficiency; −70% manual effort.",
    metric: "90% CAPTCHA",
  },
  {
    id: "duolingo",
    title: "400+ Day Japanese Streak",
    detail: "Sustained daily learning on Duolingo — consistency in motion.",
    metric: "400+ DAYS",
  },
];

// CODING JOURNEY / competitive programming.
export const coding = {
  leetcodeSolved: 400,
  hackerrankStars: 3,
  platforms: [
    { name: "LeetCode", value: "400+ solved", color: "#FFB347" },
    { name: "HackerRank", value: "3★ rating", color: "#5EE9F5" },
  ],
};

export const education = [
  {
    school: "Shri Sant Gajanan Maharaj College of Engineering",
    degree: "B.E. — Computer Science & Engineering",
    detail: "CGPA 8.6 · Shegaon, Maharashtra",
    period: "Aug 2021 — Jun 2025",
  },
  {
    school: "Parijat Junior College, Shegaon",
    degree: "Higher Secondary (12th)",
    detail: "Khamgaon, Maharashtra",
    period: "Aug 2020 — Jul 2021",
  },
];
