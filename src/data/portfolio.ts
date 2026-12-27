export const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH || "";

export interface ExperienceItem {
  id: string;
  tabLabel: string;
  role: string;
  company: string;
  dates: string;
  project?: string;
  bullets: string[];
  stack: string;
}

export interface ProjectItem {
  id: string;
  category: "automation" | "security" | "gaming" | "ai-gis";
  organization: string;
  outcome: string;
  title: string;
  description: string;
  bullets: string[];
  stack: string;
}

export const PROFILE = {
  name: "Muhammad Abdullah",
  role: "Senior SQA Engineer",
  location: "Islamabad, Pakistan",
  email: "muhammadabdullah589@gmail.com",
  phone: "+92 318 191 7912",
  phoneHref: "tel:+923181917912",
  linkedin: "https://www.linkedin.com/in/muhammad-abdullah-sqa/",
  github: "https://github.com/abdullah9558",
  avatarSrc: `${BASE_PATH}/profile.jpg`,
  fullPhotoSrc: `${BASE_PATH}/profile-full.jpg`,
  resumeHref: `${BASE_PATH}/Muhammad-Abdullah-Resume.pdf`,
  formAction: "https://api.web3forms.com/submit",
  web3formsKey: "15f8d761-e63a-404d-909b-d56a55a81033",
};

export const NAV_ITEMS = [
  { id: "overview", label: "Overview" },
  { id: "experience", label: "Experience" },
  { id: "projects", label: "Selected Work" },
  { id: "skills", label: "Skills & Approach" },
  { id: "certifications", label: "Certifications" },
  { id: "contact", label: "Contact" },
] as const;

export const METRICS = [
  { value: "~4", label: "Years in Software QA" },
  { value: "+45%", label: "QA efficiency & readiness" },
  { value: "+30%", label: "Test coverage expansion" },
  { value: "20–25m", label: "Automated regressions" },
];

export const EXPERIENCE: ExperienceItem[] = [
  {
    id: "wyxan",
    tabLabel: "Wyxan",
    role: "SQA Engineer",
    company: "Wyxan",
    dates: "Dec 2026 – Present",
    project: "Product: GuardOwl (AI Security Operations Platform)",
    bullets: [
      "Drive AI-assisted testing to improve test coverage, execution efficiency, and defect identification.",
      "Execute functional, regression, and risk-based testing across critical application workflows and business requirements.",
      "Analyze test results to identify edge cases, functional gaps, and quality risks.",
      "Manage the defect lifecycle, including investigation, documentation, prioritization, and fix verification.",
      "Leverage AI-powered QA techniques to enhance test scenario generation and testing effectiveness.",
      "Contribute to QA process optimization and improved release quality.",
    ],
    stack:
      "AI-Assisted QA · Functional & Regression Testing · Risk-Based Testing · Defect Lifecycle · QA Process Optimization",
  },
  {
    id: "alertli",
    tabLabel: "Alertli",
    role: "Senior SQA Engineer",
    company: "Alertli",
    dates: "Jan 2025 – Present",
    bullets: [
      "Improved test coverage by 30% through risk-based testing, functional and regression testing, and expanded negative and edge-case scenarios.",
      "Strengthened API and security validation by testing API responses, authentication, user permissions, and sensitive-data exposure before release.",
      "Expanded automation and performance testing using Playwright (JavaScript) and Apache JMeter, improving regression efficiency and identifying performance bottlenecks.",
      "Improved release readiness and QA efficiency by 45% through structured defect triage, fix verification, regression validation, and process improvements.",
    ],
    stack:
      "Playwright · JavaScript · Apache JMeter · API & Security Testing · Risk-Based QA",
  },
  {
    id: "onescreen",
    tabLabel: "OneScreen",
    role: "SQA Engineer",
    company: "OneScreen Solutions",
    dates: "Jan 2026 – May 2026",
    project:
      "Flagship products: QuizWiz (Math & Image Inclusion modules), Hype, and Scrybe",
    bullets: [
      "Led end-to-end QA across web, mobile, desktop, and enterprise applications using manual, API, performance, and automation testing.",
      "Developed and maintained Playwright automation scripts for critical user workflows and built Postman API automation suites, reducing regression execution time to 20–25 minutes.",
      "Reduced test case generation and review time for 500–900 test cases from several days to 1.5–2 hours by leveraging AI-assisted workflows (ChatGPT, Cursor, Gemini, Copilot).",
      "Validated complex backend workflows, API responses, database integrity, and third-party integrations to ensure high release confidence.",
      "Conducted extensive localization testing across multiple languages to ensure seamless UI layout adaptation (including RTL support) and accurate translations.",
    ],
    stack: "Playwright · Postman · AI-Assisted QA · Localization & RTL · Web & Mobile",
  },
  {
    id: "werplay",
    tabLabel: "weRplay",
    role: "SQA Analyst",
    company: "weRplay",
    dates: "May 2024 – Jul 2025",
    project: "Multiplayer titles: Marvel Snap and Rumble Club",
    bullets: [
      "Tested multiplayer games including Marvel Snap and Rumble Club across Android, iOS, Windows, and macOS.",
      "Verified gameplay mechanics, multiplayer synchronization, UI/UX, device compatibility, and live events.",
      "Worked closely with developers to reproduce complex issues, reducing bug reproduction time by ~30%.",
      "Managed sprint-based bug reporting and release validation for live game updates.",
    ],
    stack:
      "Multiplayer Sync · Android & iOS · Windows & macOS · Live-Ops QA · Sprint Release Validation",
  },
  {
    id: "emumba",
    tabLabel: "Emumba",
    role: "SQA Engineer",
    company: "Emumba",
    dates: "Nov 2023 – Mar 2024",
    project: "Product: AI Product Studio",
    bullets: [
      "Performed QA for AI Product Studio across web, desktop (Windows & macOS), APIs, UI, and data validation workflows.",
      "Created test cases, managed defects using Jira and Zephyr Scale, and actively participated in Agile ceremonies.",
      "Reduced test documentation and bug reporting effort by ~25% using AI-assisted tools while improving documentation quality.",
    ],
    stack:
      "AI Product Studio · Jira · Zephyr Scale · API & Data Validation · Agile QA",
  },
  {
    id: "metavystic",
    tabLabel: "Metavystic",
    role: "SQA Engineer",
    company: "Metavystic",
    dates: "Oct 2022 – Jul 2023",
    bullets: [
      "Tested GIS-based web platforms, validating spatial data, dashboards, and mapping functionality.",
      "Conducted UAT, regression testing, and data validation for geospatial applications.",
      "Supported data scraping, digitization, and quality assurance for GIS datasets.",
    ],
    stack: "GIS Platforms · UAT · Regression Testing · Spatial Data Validation",
  },
  {
    id: "greenage",
    tabLabel: "Greenage",
    role: "Web Developer",
    company: "Greenage Services",
    dates: "Nov 2020 – Sep 2022",
    bullets: [
      "Developed client portals and dashboards using ReactJS, JavaScript, and WordPress.",
      "Built GIS-enabled web applications using ArcGIS and performed spatial data processing.",
      "Collaborated with cross-functional teams to deliver responsive, user-focused web solutions.",
    ],
    stack: "ReactJS · JavaScript · WordPress · ArcGIS · Spatial Data Processing",
  },
];

export const PROJECT_FILTERS = [
  { id: "all", label: "All" },
  { id: "automation", label: "Automation & API" },
  { id: "security", label: "Security & Load" },
  { id: "gaming", label: "Gaming" },
  { id: "ai-gis", label: "AI & GIS" },
] as const;

export const PROJECTS: ProjectItem[] = [
  {
    id: "guardowl-qa",
    category: "security",
    organization: "Wyxan",
    outcome: "Web, iOS & Android QA",
    title: "GuardOwl — AI Security Operations Platform",
    description:
      "End-to-end QA across the AI-powered security management ecosystem spanning the Guard Mobile App (iOS & Android), Security Hub command center, and real-time Client Portal.",
    bullets: [
      "Validated GPS check-ins, QR/NFC patrol checkpoints, live dispatch scheduling, and timekeeping/payroll workflows.",
      "Tested AI-powered incident reporting, the Owly AI assistant, emergency panic alerts, and live client analytics portals.",
    ],
    stack:
      "Web & Mobile QA · GPS & QR/NFC Patrols · AI Incident Reporting · Live Dispatch",
  },
  {
    id: "onescreen-qa",
    category: "automation",
    organization: "OneScreen Solutions",
    outcome: "20–25 min regressions",
    title: "QuizWiz, Hype & Scrybe QA Automation",
    description:
      "Playwright E2E automation, Postman API suites, RTL localization checks, and AI-accelerated test case workflows for flagship EdTech platforms.",
    bullets: [
      "Reduced authoring and review of 500–900 test cases from days to 1.5–2 hours.",
      "Validated Math & Image Inclusion modules and multi-language RTL layouts.",
    ],
    stack: "Playwright · Postman · AI Workflows · Localization & RTL",
  },
  {
    id: "alertli-qa",
    category: "security",
    organization: "Alertli",
    outcome: "+45% QA efficiency",
    title: "Alertli Quality, Security & Load Program",
    description:
      "Risk-based QA initiative strengthening API authentication, user permissions, sensitive-data validation, and load performance.",
    bullets: [
      "Expanded test coverage by 30% across negative and edge-case scenarios.",
      "Built Playwright and Apache JMeter suites to surface bottlenecks before release.",
    ],
    stack: "Playwright · Apache JMeter · API Security · JavaScript",
  },
  {
    id: "werplay-qa",
    category: "gaming",
    organization: "weRplay",
    outcome: "~30% faster bug repro",
    title: "Marvel Snap & Rumble Club Live-Ops QA",
    description:
      "Cross-platform multiplayer verification and live-event release testing across Android, iOS, Windows, and macOS.",
    bullets: [
      "Verified gameplay mechanics, real-time multiplayer sync, and live events.",
      "Partnered with developers on sprint-based defect tracking and release sign-off.",
    ],
    stack: "Multiplayer Sync · Android & iOS · Windows & macOS",
  },
  {
    id: "ai-gis-qa",
    category: "ai-gis",
    organization: "Emumba · Metavystic · Greenage",
    outcome: "~25% less doc effort",
    title: "AI Product Studio & GIS Web Portals",
    description:
      "Multi-platform QA for AI tooling paired with ReactJS & ArcGIS spatial dashboard development and validation.",
    bullets: [
      "Validated AI Product Studio across web, Windows, macOS, APIs, and data flows.",
      "Built and tested ReactJS, ArcGIS, and MySQL geospatial dashboards.",
    ],
    stack: "AI Product Studio · Jira & Zephyr Scale · ReactJS · ArcGIS",
  },
];

export const SKILL_GROUPS = [
  {
    title: "Testing & Automation",
    description:
      "Browser, mobile, and functional testing focused on repeatable coverage.",
    items:
      "Manual Testing · Playwright (JavaScript) · Selenium · Cypress · Appium",
  },
  {
    title: "API, Security & Performance",
    description:
      "Backend contract verification, auth/permission boundaries, and load profiling.",
    items:
      "Postman API Suites · Apache JMeter · Security Testing · Localization & RTL",
  },
  {
    title: "AI-Assisted QA",
    description:
      "Accelerating test case design, reviews, and defect documentation with AI workflows.",
    items: "ChatGPT · Gemini · Claude · Cursor · GitHub Copilot",
  },
  {
    title: "Tools, Databases & Web",
    description:
      "Agile test management, SQL validation, and full-stack engineering fundamentals.",
    items:
      "Jira · Zephyr Scale · TestRail · Confluence · MySQL · JavaScript · ReactJS · GitLab CI/CD",
  },
];

export const PRINCIPLES = [
  {
    title: "Risk-based coverage",
    description:
      "Prioritize high-impact flows, negative paths, and edge cases over shallow checklists.",
  },
  {
    title: "Automate what repeats",
    description:
      "Use Playwright and Postman to compress routine regressions so exploratory and security testing get real attention.",
  },
  {
    title: "AI as a force multiplier",
    description:
      "Leverage AI tools to turn days of test drafting into hours while keeping engineering judgment in the loop.",
  },
  {
    title: "Actionable bug reports",
    description:
      "Clear reproduction steps, API payloads, and environment context cut triage time and ship fixes faster.",
  },
];

export const CERTIFICATIONS = [
  {
    name: "Master Test Automation with Playwright",
    issuer: "LinkedIn Learning",
  },
  {
    name: "Playwright Essential Training: Abstractions, Fixtures, and Complex Scenarios",
    issuer: "LinkedIn Learning",
  },
  {
    name: "Advanced Playwright Techniques: Optimizing Speed, Stability, and Cloud Testing",
    issuer: "LinkedIn Learning",
  },
  { name: "Playwright: Design Patterns", issuer: "LinkedIn Learning" },
  { name: "Learning Playwright", issuer: "LinkedIn Learning" },
  { name: "JMeter: Performance and Load Testing", issuer: "Performance Testing" },
  {
    name: "Continuous Integration and Continuous Delivery with GitLab",
    issuer: "LinkedIn Learning",
  },
  { name: "JavaScript Essential Training", issuer: "LinkedIn Learning" },
  {
    name: "HTML, CSS, and JavaScript for Web Developers",
    issuer: "Coursera",
  },
];
