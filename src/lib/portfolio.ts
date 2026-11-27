export type ExperienceItem = {
  role: string;
  company: string;
  companyFullName?: string;
  logoSrc?: string;
  logoFit?: "contain" | "cover";
  period: string;
  kind: "Startup" | "Internship";
  location?: string;
  current?: boolean;
  description: string;
  highlights: string[];
  technologies: string[];
  projectSlug?: string;
};

export type EducationItem = {
  degree: string;
  specialty: string;
  school: string;
  logoSrc: string;
  period: string;
  stage: string;
  location: string;
  description: string;
  highlights: string[];
};

export type ProjectGalleryItem = {
  title: string;
  description: string;
  src: string;
  secondarySrc?: string;
  frame?: "wide" | "square" | "portrait" | "confirmation";
};

export type Project = {
  slug: string;
  name: string;
  category: string;
  description: string;
  longDescription: string;
  role: string;
  status: string;
  year: string;
  multilingual?: string;
  technologies: string[];
  featured?: boolean;
  coverType: "screenshot" | "diagram";
  previewImage?: string;
  liveUrl?: string;
  repoUrl?: string;
  repoVisibility: "public" | "private";
  problem: string;
  solution: string;
  architecture: string;
  outcome: string;
  details: string[];
  aiCenter?: {
    title: string;
    description: string;
    image: string;
    features: string[];
  };
  workflowSteps?: {
    step: string;
    title: string;
    detail: string;
  }[];
  gallery: ProjectGalleryItem[];
};

export const profile = {
  name: "Ahmed Ben Elghali",
  initials: "AB",
  title: "AI & Data Engineering Student · Startup Co-founder",
  intro:
    "Co-founder of FixiTechPRO and engineering student at EPI Digital School, specializing in AI & Data. I turn real-world needs into practical web tools and AI workflows.",
  availability: "Open to AI / Data & Full-Stack internships",
  location: "Sousse, Tunisia",
  languages: ["English", "French", "Arabic"],
  emailAddress: "AhmedBenelghali@protonmail.com",
  emailHref: "mailto:AhmedBenelghali@protonmail.com",
  github: "https://github.com/Ahmed-bg2",
  linkedin: "https://www.linkedin.com/in/ahmed-ben-elghali-6aaaa729b/",
  portraitSrc: "/profile/profile-portrait.png",
  /** Set to "/cv/Ahmed-Ben-Elghali-CV.pdf" once the PDF file is added to public/cv/ */
  cvUrl: ""
};

export const heroProof = [
  { value: "Co-founder", label: "FixiTechPRO SaaS" },
  { value: "4", label: "Industry Internships" },
  { value: "4", label: "Real Projects" },
  { value: "5", label: "Certifications" }
];

export const education: EducationItem = {
  degree: "Engineering Cycle — Computer Engineering",
  specialty: "Artificial Intelligence & Data Engineering",
  school: "EPI Digital School",
  logoSrc: "/logos/epi.png",
  period: "2023 — 2028",
  stage: "2nd Year Engineering Cycle",
  location: "Sousse, Tunisia",
  description:
    "Building strong computer science foundations while starting my first year in the Artificial Intelligence and Data Engineering specialty.",
  highlights: [
    "First year in the AI & Data Engineering track — exploring machine learning, Python, and data workflows.",
    "Project-driven curriculum combining web development, databases, cloud, and networking.",
    "Applying classroom concepts directly into startup work and practical projects."
  ]
};

export const experiences: ExperienceItem[] = [
  {
    role: "Co-founder · Growth & Software Engineer",
    company: "FixiTechPRO",
    logoSrc: "/logos/fixitechpro.png",
    logoFit: "cover",
    period: "Feb 2026 — Present",
    kind: "Startup",
    location: "Sousse, Tunisia",
    current: true,
    description:
      "Co-founded FixiTechPRO and lead field growth, sales closing, and client-driven software engineering across the Tunisian market alongside my co-founder (Lead Developer).",
    highlights: [
      "Led 100% of field prospecting, live shop demos, and commercial negotiations — signing all active clients on the Tunisian market.",
      "Turned prospect requests directly into deals by scoping, coding, and shipping custom requested features into production.",
      "Maintain codebase responsiveness for active shops (bug fixes, UX improvements) while collaborating with the Lead Developer on major V2 releases."
    ],
    technologies: ["Next.js", "TypeScript", "Supabase", "B2B Growth", "Client Solutions"],
    projectSlug: "fixitechpro"
  },
  {
    role: "Power Platform Developer Intern",
    company: "HM CONSULT",
    logoSrc: "/logos/hmconsult.png",
    logoFit: "contain",
    period: "Jul 2026 — Aug 2026 · 2 mos",
    kind: "Internship",
    location: "Sousse, Tunisia · Hybrid",
    description:
      "Developed and enhanced a corporate website with Microsoft Power Pages during a 6-week real-world project, structuring dynamic content and access control across Power Apps and Dataverse.",
    highlights: [
      "Built dynamic website sections and a structured blog module using Microsoft Power Pages, Power Apps, and Dataverse.",
      "Implemented Liquid templates and FetchXML queries to dynamically retrieve and render Dataverse records.",
      "Worked on secure authentication, role-based access management, and an integrated administration area."
    ],
    technologies: ["Power Pages", "Power Apps", "Power Automate", "Dataverse", "Liquid", "FetchXML"]
  },
  {
    role: "AI & Automation Development Intern",
    company: "ARSELA Technologies",
    logoSrc: "/logos/arsela.png",
    logoFit: "contain",
    period: "Jul 2025 · 1 mo",
    kind: "Internship",
    location: "Sousse, Tunisia",
    description:
      "Independently designed and developed an AI voice & reception assistant to automate front-desk reception in a building shared by multiple medical practices.",
    highlights: [
      "Built an n8n workflow to understand patient requests, identify the requested doctor and preferred date, verify live availability, and log patient contact details.",
      "Integrated the OpenAI API for natural language understanding and ElevenLabs for natural spoken AI voice responses.",
      "Connected Google Calendar and Google Docs to manage live appointment availability and structured patient information."
    ],
    technologies: ["n8n", "OpenAI API", "ElevenLabs", "Google Calendar", "Google Docs", "AI Agents"],
    projectSlug: "arsela-ai-reception-assistant"
  },
  {
    role: "Full-Stack Developer Intern",
    company: "SBI",
    companyFullName: "Ste Belghali Informatique",
    logoSrc: "/logos/sbi.png",
    logoFit: "cover",
    period: "Jun 2025 — Aug 2025",
    kind: "Internship",
    location: "Ksibet Sousse, Tunisia",
    description:
      "Built the initial foundation of FixiTechPRO as a web ERP platform to replace manual paper logs in GSM and PC repair centers.",
    highlights: [
      "Engineered responsive operational interfaces using React, Next.js, TypeScript, and Tailwind CSS.",
      "Implemented repair ticket lifecycles, customer records, and structured operational data with Supabase."
    ],
    technologies: ["React", "Next.js", "TypeScript", "Supabase", "Tailwind CSS"],
    projectSlug: "fixitechpro"
  },
  {
    role: "Computer Maintenance Intern",
    company: "SBI",
    companyFullName: "Ste Belghali Informatique",
    logoSrc: "/logos/sbi.png",
    logoFit: "cover",
    period: "Jun 2024 — Aug 2024",
    kind: "Internship",
    location: "Ksibet Sousse, Tunisia · Hybrid",
    description:
      "Worked hands-on in PC hardware diagnostics, repair operations, and daily IT maintenance — firsthand insight that later inspired FixiTechPRO.",
    highlights: [
      "Diagnosed, repaired, and serviced desktop and laptop hardware for walk-in clients.",
      "Observed paper-based workshop tracking pain points that directly informed FixiTechPRO's product design."
    ],
    technologies: ["Hardware Diagnostics", "PC Repair", "IT Operations"]
  }
];

export const projects: Project[] = [
  {
    slug: "fixitechpro",
    name: "FixiTechPRO",
    category: "B2B SaaS · ERP, POS & AI Analytics",
    description:
      "Multilingual B2B SaaS ERP, POS, and AI operations platform built for workshops and retail shops — now serving active clients in the Tunisian market with multi-store support and offline mode.",
    longDescription:
      "FixiTechPRO is a B2B SaaS startup I co-founded after experiencing workshop operations firsthand. Alongside my co-founder who leads core architecture and continuous platform releases, I lead commercial growth and client-driven engineering — closing every active Tunisian client in the field and jumping into the Next.js, TypeScript, and Supabase codebase to build deal-closing features and production fixes.",
    role: "Co-founder · Growth & Software Engineer",
    status: "Live Startup · Active Clients",
    year: "2025 — Present",
    multilingual: "FR / EN / AR",
    technologies: ["Next.js 14", "TypeScript", "Supabase", "Tailwind CSS", "AI Analytics"],
    featured: true,
    coverType: "screenshot",
    previewImage: "/projects/fixitechpro/dashboard.png",
    liveUrl: "https://fixitechpro.com",
    repoVisibility: "private",
    problem:
      "GSM, PC, and technical repair shops often juggle repair tickets, spare parts, client updates, and cash flow across paper notebooks and disconnected spreadsheets — causing blind spots, missed follow-ups, and stockouts.",
    solution:
      "A single multilingual ERP and POS workspace (FR / EN / AR) uniting technician repair queues, automated WhatsApp updates, barcode/IMEI inventory, multi-store transfers, offline continuity, and an embedded AI Analysis Center.",
    architecture:
      "Next.js App Router web application backed by Supabase PostgreSQL with multi-tenant organization and chain isolation, real-time operational KPI aggregation, offline-ready continuity, and full FR / EN / AR localization.",
    outcome:
      "Commercial B2B SaaS actively serving Tunisian repair workshops and retail shops (including Clinic Mobile in Sousse), with 100% of active clients sourced and onboarded through field demos and rapid client-requested code delivery.",
    details: [
      "Workshop ticket pipeline tracking device intake, technician assignment, parts + labor quotes, and automated WhatsApp client status updates.",
      "Integrated Point of Sale and cashbox reconciliation supporting barcode/IMEI scans and cash, card, check, transfer, or split payments.",
      "Multi-store & warehouse inventory tracking serialized parts, supplier orders, inter-shop stock transfers, and consolidated financial reporting.",
      "Offline resilience and full French, English, and Arabic support across desktop and mobile browser workflows."
    ],
    aiCenter: {
      title: "Advanced AI Analysis Center",
      description:
        "Embedded inside FixiTechPRO's dashboard, the AI Analysis Center computes a live operational health score from shop tickets, sales, margins, and stock — powering strategic advisor recommendations, restocking velocity alerts, client health scoring, and anomaly detection.",
      image: "/projects/fixitechpro/analytics.png",
      features: [
        "Composite operational health index derived from revenue trend, estimated margin, open ticket aging, and priority stock availability.",
        "Stock optimization & restocking advisor quantifying slow-moving inventory value and sub-30-day SKU shortages.",
        "Dedicated AI views for Strategic Advisor, Forecasts & Alerts, Client Analytics, Workshop Productivity, and Anomaly Detection.",
        "Actionable next-step guidance generated directly from each workshop's real-time ticket, POS, and catalog data."
      ]
    },
    gallery: [
      {
        title: "Operations Dashboard",
        description:
          "Executive command center tracking 30-day cash receipts, open tickets, active customers, daily operating cash flow curves, and revenue mix.",
        src: "/projects/fixitechpro/dashboard.png"
      },
      {
        title: "Point of Sale & Cashbox",
        description:
          "Fast checkout register supporting barcode/IMEI search, serialized products, accessories, and multi-payment closing.",
        src: "/projects/fixitechpro/point-of-sale.png"
      },
      {
        title: "Workshop & Repair Tickets",
        description:
          "Centralized workshop queue monitoring waiting, in-progress, and ready tickets alongside technician assignment and customer call follow-ups.",
        src: "/projects/fixitechpro/jobs.png"
      },
      {
        title: "Strategic Inventory & IMEI Stock",
        description:
          "Catalog and valuation workspace separating boutique vs. warehouse stock, serialized IMEI items, and minimum-threshold alerts.",
        src: "/projects/fixitechpro/inventory.png"
      },
      {
        title: "Multi-Store Chain Cockpit",
        description:
          "Consolidated multi-branch overview comparing store revenue, expenses, net margins, active repairs, and inter-shop transfers.",
        src: "/projects/fixitechpro/chain.png"
      },
      {
        title: "AI Stock Optimization & Restock Advisor",
        description:
          "Inventory intelligence module surfacing slow-moving capital, category sales contribution, and urgent restocking alerts based on 90-day velocity.",
        src: "/projects/fixitechpro/insights-stock.png"
      },
      {
        title: "Public Product Website (FR / EN / AR)",
        description:
          "Updated multilingual landing platform at fixitechpro.com presenting the live ERP modules, WhatsApp automation, pricing tiers, and custom studio services.",
        src: "/projects/fixitechpro/landing.png"
      }
    ]
  },
  {
    slug: "arsela-ai-reception-assistant",
    name: "AI Medical Reception Assistant",
    category: "AI Agents · Voice & n8n Automation",
    description:
      "Autonomous AI voice and reception assistant built with n8n, OpenAI API, ElevenLabs, Google Calendar, and Google Docs for a multi-practice medical building.",
    longDescription:
      "Designed and developed independently during my 1-month AI & Automation internship at ARSELA Technologies. This assistant automates front-desk reception for a medical building shared by multiple practices — understanding patient requests via OpenAI, checking doctor availability in Google Calendar, recording details in Google Docs, and replying with natural ElevenLabs AI voice responses.",
    role: "AI & Automation Intern (Sole Builder)",
    status: "Internship Project · ARSELA Technologies",
    year: "Jul 2025 · 1 mo",
    technologies: ["n8n", "OpenAI API", "ElevenLabs", "Google Calendar", "Google Docs", "AI Agents"],
    coverType: "diagram",
    repoVisibility: "private",
    problem:
      "A shared medical building housing several independent practices faced front-desk congestion from repetitive availability inquiries, manual doctor routing, and phone scheduling overhead.",
    solution:
      "An end-to-end AI voice and reception assistant orchestrated in n8n that understands patient requests in natural language, identifies the target doctor and requested date, checks real-time availability, logs contact details, and delivers spoken voice replies.",
    architecture:
      "Event-driven n8n automation connecting inbound patient requests to the OpenAI API for natural language extraction, Google Calendar for live slot verification, Google Docs for structured intake logging, and ElevenLabs for natural voice synthesis.",
    outcome:
      "Delivered a complete autonomous multi-practice AI voice reception pipeline independently within one month at ARSELA Technologies.",
    details: [
      "Understands natural-language patient inquiries to extract the requested doctor, desired date, and contact details via OpenAI API.",
      "Verifies real-time appointment availability in Google Calendar and automatically records structured patient info in Google Docs.",
      "Generates natural spoken AI responses using ElevenLabs inside a modular n8n workflow."
    ],
    workflowSteps: [
      {
        step: "01",
        title: "Patient Inquiry Intake (n8n)",
        detail: "Captures incoming patient requests and orchestrates the multi-step reception pipeline."
      },
      {
        step: "02",
        title: "OpenAI Natural Language Processing",
        detail: "Parses patient intent, identifies the requested doctor and preferred date, and extracts contact details."
      },
      {
        step: "03",
        title: "Google Calendar & Docs Sync",
        detail: "Checks real-time doctor availability on Google Calendar and saves structured intake data into Google Docs."
      },
      {
        step: "04",
        title: "ElevenLabs Voice Generation",
        detail: "Synthesizes a clear, natural spoken AI response confirming availability or guiding the patient."
      }
    ],
    gallery: []
  },
  {
    slug: "kia-appointment-booking-system",
    name: "KIA Appointment Booking System",
    category: "Full-Stack · OCR & SMS Verification",
    description:
      "Flask web platform for KIA Tunisia maintenance appointments featuring Tesseract OCR document extraction, Twilio SMS OTP verification, and role-based dashboards.",
    longDescription:
      "A complete maintenance appointment booking platform designed around KIA Tunisia's service workflow. Customers select their agency, upload identity (CIN) and vehicle registration (Carte Grise) documents for automated OCR extraction, verify via Twilio SMS OTP, and track bookings while front-office and back-office teams manage slots and daily reception.",
    role: "Full-Stack Developer",
    status: "Full-Stack Booking Platform",
    year: "2025",
    technologies: ["Python", "Flask", "SQLite", "Tesseract OCR", "Pillow", "Twilio SMS"],
    coverType: "screenshot",
    previewImage: "/projects/kia/back-office.png",
    repoUrl: "https://github.com/Ahmed-bg2/Projet-kia-",
    repoVisibility: "public",
    problem:
      "Scheduling vehicle maintenance manually requires error-prone data entry of vehicle registration and ID details alongside unverified phone bookings that lead to no-shows.",
    solution:
      "A guided multi-step booking portal with automated OCR extraction from Carte Grise and CIN documents, SMS OTP validation via Twilio, and dedicated dashboards for clients, reception, and administrators.",
    architecture:
      "Python/Flask backend with SQLite persistence, Pillow image preprocessing + pytesseract OCR pipeline, Twilio REST API for OTP dispatch, and role-segmented views (Client, Front-Office, Back-Office).",
    outcome:
      "Streamlined end-to-end appointment intake while eliminating repetitive manual typing and securing bookings with real SMS OTP verification.",
    details: [
      "Guided agency selector across KIA Tunisia service centers before document upload and slot booking.",
      "Automated pytesseract + Pillow OCR pipeline extracts client and vehicle metadata from uploaded documents.",
      "Twilio SMS OTP confirmation secures every appointment before entering Front-Office & Back-Office queues."
    ],
    gallery: [
      {
        title: "Back-Office Dashboard",
        description:
          "Administrative cockpit managing agencies, available slots, appointment statuses, and filtered operational queues.",
        src: "/projects/kia/back-office.png",
        frame: "square"
      },
      {
        title: "Agency Booking Flow",
        description:
          "Interactive agency selection allowing customers to pick their preferred KIA Tunisia service center.",
        src: "/projects/kia/agency-selected.png",
        frame: "wide"
      },
      {
        title: "OCR Document Upload",
        description:
          "Carte Grise and CIN document upload stage feeding the automated pytesseract data extraction pipeline.",
        src: "/projects/kia/ocr-flow.png",
        frame: "wide"
      },
      {
        title: "OTP & Twilio SMS Confirmation",
        description:
          "In-app verification code screen paired with the real Twilio SMS received by the customer.",
        src: "/projects/kia/otp.png",
        secondarySrc: "/projects/kia/sms.png",
        frame: "confirmation"
      },
      {
        title: "Client Portal",
        description:
          "Customer-facing booking path guiding users from agency choice through document verification.",
        src: "/projects/kia/dashboard.png",
        frame: "square"
      },
      {
        title: "Front-Office Reception",
        description:
          "Reception workspace for today's scheduled appointments with fast search, filters, and status updates.",
        src: "/projects/kia/front-office.png",
        frame: "square"
      }
    ]
  },
  {
    slug: "schoolpro",
    name: "SchoolPro",
    category: "Role-Based Academic Platform",
    description:
      "Full-stack academic management platform separating administrative operations (students, classes, subjects, grades, attendance) from the dedicated student portal.",
    longDescription:
      "SchoolPro is a role-based web platform built with PHP, SQL, and JavaScript that centralizes school administration — managing students, classes, subjects, timetables, grades, and absences — while giving students direct visibility into their academic progress.",
    role: "Full-Stack Developer",
    status: "Academic Web Platform",
    year: "2025",
    technologies: ["PHP", "SQL", "JavaScript", "Role-Based Access"],
    coverType: "screenshot",
    previewImage: "/projects/SchoolPro/dashbord-admin.png",
    repoVisibility: "private",
    problem:
      "Academic administration often splits student enrollment, grading, attendance, and reporting across disconnected files, delaying feedback for both staff and students.",
    solution:
      "A relational web platform with distinct Administrator and Student portals providing live averages, pass/fail visualizations, attendance tracking, and structured academic records.",
    architecture:
      "Server-rendered PHP application connected to a normalized SQL schema with session-based authentication, role-gated modules, and interactive dashboard charts.",
    outcome:
      "Delivered a complete dual-role academic system covering core administrative workflows and student self-service tracking.",
    details: [
      "Administrator cockpit covering students, classes, subjects, teachers, timetables, grades, absences, and report cards.",
      "Dedicated Student Portal providing personal grades, attendance visibility, and academic progress tracking.",
      "Visual KPI summaries including pass/fail breakdown and per-student grade averages."
    ],
    gallery: [
      {
        title: "Administrator Dashboard",
        description:
          "Central administration panel displaying student counts, subjects, grades, average scores, pass/fail distribution, and per-student charts.",
        src: "/projects/SchoolPro/dashbord-admin.png"
      },
      {
        title: "Student Portal",
        description:
          "Role-specific student workspace for viewing personal grades, attendance records, and academic progress.",
        src: "/projects/SchoolPro/dashbord-etd.png"
      }
    ]
  }
];

export const getProjectBySlug = (slug: string) =>
  projects.find((project) => project.slug === slug);

export const navItems = [
  { label: "Work", href: "#projects" },
  { label: "Experience", href: "#experience" },
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Credentials", href: "#certifications" }
];

export const inquiryTopics = [
  "Internship / Role",
  "Freelance / Project",
  "FixiTechPRO Demo",
  "Collaboration"
] as const;

export type InquiryTopic = (typeof inquiryTopics)[number];
