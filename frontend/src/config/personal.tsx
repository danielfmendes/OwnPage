import {
    ActivityIcon, BrainCircuitIcon, DatabaseIcon, FlaskConicalIcon, GraduationCapIcon, LayersIcon, MapIcon,
    MessagesSquareIcon, WarehouseIcon, type LucideIcon,
} from "lucide-react";

export const social_links = {
    linkedin: "https://www.linkedin.com/in/daniel-freire-mendes/",
    github: "https://github.com/danielfmendes",
    email: "freiremendesdaniel2002@gmail.com"
};

export type ProjectCategory = "data" | "engineering" | "university";

export interface Project {
    title: string;
    tag: string;
    desc: string;
    link: string;
    icon?: LucideIcon;
    reload?: boolean;
    featured?: boolean;
    category: ProjectCategory;
    bullets?: string[];
    stack: string[];
}

export const selected_projects: Project[] = [
    {
        title: "Café BI (MSc Thesis)",
        tag: "MSc thesis",
        desc: "Guided self-service BI for small cafés. An auditable Go/PostgreSQL pipeline reconciles point-of-sale data with every source, the dashboard only shows what the data supports, and Python models forecast demand, validated with rolling-origin backtests. Runs on a Raspberry Pi behind Cloudflare Tunnel.",
        link: "https://cafe.danielfreiremendes.com",
        featured: true,
        category: "data",
        bullets: [
            "Reconciles every euro with its source (Go, PostgreSQL)",
            "Dashboard only shows what the data supports",
            "Demand forecasts with leakage-safe backtests (Python, XGBoost)",
        ],
        stack: ["Go", "PostgreSQL", "Python", "XGBoost", "React"],
    },
    {
        title: "Real-Time Feedback Pulse",
        icon: ActivityIcon,
        tag: "Analytics & AI",
        desc: "A feedback analytics dashboard: a serverless pipeline (Cloudflare Workers, Workflows, D1) enriches user feedback with Workers AI sentiment and urgency scores and shows trends, a triage queue and topic clusters.",
        link: "/feedback-pulse",
        reload: true,
        category: "data",
        stack: ["Cloudflare Workers", "D1", "Workers AI"]
    },
    {
        title: "Data Warehouse System",
        icon: WarehouseIcon,
        tag: "BI & SQL",
        desc: "A multi-tenant data platform modelling bicycle manufacturing, from component inventory (frames, forks) to final sales, with role-based access control and financial reporting on Cloudflare D1.",
        link: "/login",
        category: "data",
        stack: ["SQL", "D1", "React"],
    },
    {
        title: "AI Streaming Chatbot",
        icon: MessagesSquareIcon,
        tag: "AI chat",
        desc: "A conversational interface that streams responses from Llama 3.1 running on Cloudflare Workers AI at the edge.",
        link: "/chat",
        category: "engineering",
        stack: ["TypeScript", "Workers AI", "Streaming"],
    },
];

export const uni_projects: Project[] = [
    {
        title: "Lisbon House Prices (Avalia)",
        icon: MapIcon,
        tag: "University hackathon",
        desc: "Hackathon project: ETL of 2.6 GB of archived listings (about 3M rows) with pandas into Cloudflare D1, a TypeScript API and a dashboard with a parish-level map and 12-month price forecasts.",
        link: "/lisbon-house-prices",
        reload: true,
        category: "university",
        stack: ["pandas", "D1", "TypeScript"]
    },
    {
        title: "Causality Survey",
        icon: FlaskConicalIcon,
        tag: "University experiment",
        desc: "A factorial experiment on cookie-banner design (button colour × position × environment) on a self-built survey platform, analysed with logistic and mixed models.",
        link: "/causality-survey",
        reload: true,
        category: "university",
        stack: ["R", "Mixed models", "React"]
    },
    {
        title: "APA Mock Exam",
        icon: GraduationCapIcon,
        tag: "University course",
        desc: "A practice exam for Advanced Topics in Predictive Analytics with MCQs, code questions and challenges; history is kept in the browser.",
        link: "/apa-quiz",
        reload: true,
        category: "university",
        stack: ["TypeScript", "React", "Vitest"]
    },
];

export interface AcademicProject {
    title: string;
    context: string;
    year: string;
    desc: string;
    stack: string[];
}

// Course, thesis and team projects without a live demo.
export const academic_projects: AcademicProject[] = [
    {
        title: "Investment campaign targeting",
        context: "MSc team project, Predictive Analytics",
        year: "2026",
        desc: "A two-stage model (chance to invest, then amount) ranks about 7,700 leads by expected profit for a budget of 1,200 sales calls, with calibrated probabilities, F2-tuned thresholds and weekly retraining with drift checks.",
        stack: ["Python", "scikit-learn", "XGBoost"],
    },
    {
        title: "Autonomous LLM research agent",
        context: "MSc, Kaggle BirdCLEF 2026, team of 4",
        year: "2026",
        desc: "Benchmarked 6 local LLMs across 4 agent designs on GCP (about 30 hours of runs). An audit showed the agents silently reused template code, which we fixed with AST-level checks.",
        stack: ["Python", "GCP", "LLMs"],
    },
    {
        title: "Database performance benchmarking",
        context: "BSc thesis, HAW Hamburg",
        year: "2025",
        desc: "An automated benchmark platform: sysbench and Lua workloads test MySQL and PostgreSQL (B-tree vs hash indexes, partitioning, join types, replication, views, data types), run in GitHub Actions and plotted with Python.",
        stack: ["SQL", "Lua", "GitHub Actions", "Python"],
    },
    {
        title: "Farm simulator",
        context: "BSc team project, 5 people",
        year: "2023",
        desc: "A crop-growth simulation built from Meteostat weather data and FAO crop requirements, where a reinforcement-learning agent learns what to plant and when.",
        stack: ["Python", "Reinforcement learning"],
    },
    {
        title: "BudgetBuddy",
        context: "BSc software engineering project",
        year: "2023",
        desc: "A budgeting app with a React web frontend, a REST backend and a SwiftUI iOS client.",
        stack: ["React", "Swift", "REST"],
    },
];

export interface TimelineItem {
    title: string;
    institution?: string;
    company?: string;
    description: string[];
    period: string;
    image: string;
    // Wordmarks get a light-on-dark variant (`<name>-dark.webp`); colour marks keep one file.
    darkImage?: string;
    // Stacked logos with small type need more height to stay readable.
    logoHeight?: "tall";
}

export const education: TimelineItem[] = [
    {
        title: "Master of Science in Business Analytics",
        institution: "Católica Lisbon School of Business & Economics",
        description: [
            "GPA 18.63 / 20, top student of the programme after the first year (56.5 ECTS); Dean's List 2026",
            "Thesis: self-service BI for small cafés, with a reconciling data pipeline, a data-quality-aware dashboard and demand forecasting (Random Forest, XGBoost)",
            "Selected grades: Introduction to Programming 20, Data Visualization 19, Database Management 19, Time Series Econometrics 19, Big Data Technologies 19, Causality & Randomized Experiments 19"
        ],
        period: "09/2025 - 02/2027",
        image: "/logo/education/catolica.webp",
        darkImage: "/logo/education/catolica-dark.webp",
    },
    {
        title: "Bachelor of Science in Business Informatics",
        institution: "University of Applied Sciences Hamburg (HAW)",
        description: [
            "Final grade 14.13 / 15",
            "Core modules in software development, databases, business information systems and mathematics, with team projects in agile setups"
        ],
        period: "09/2021 - 03/2025",
        image: "/logo/education/haw.webp",
        darkImage: "/logo/education/haw-dark.webp",
    },
    {
        title: "German Abitur",
        institution: "Emil-von-Behring-Gymnasium Großhansdorf",
        description: [
            "Final grade 1.2",
            "Specialisation in natural sciences (physics, biology, computer science)"
        ],
        period: "09/2013 - 06/2021",
        image: "/logo/education/emil-von-behring.webp",
        darkImage: "/logo/education/emil-von-behring-dark.webp",
        logoHeight: "tall",
    },
];

export const experience: TimelineItem[] = [
    {
        title: "Software Development Intern",
        company: "softAIs GmbH, Hamburg / Remote",
        description: [
            "Built web applications for internal and client use with React, improving usability and visual consistency",
            "Wrote automated frontend test suites (CRUD flows, table validation) and integrated them into the CI/CD pipeline"
        ],
        period: "05/2025 - 08/2025",
        image: "/logo/experience/softais.webp",
        logoHeight: "tall",
    },
    {
        title: "Working Student, Software Development & Data Science",
        company: "Otto Group data.works GmbH, Hamburg",
        description: [
            "Analysed production databases with SQL (views, materialised views, indexes, window functions, triggers), finding and fixing critical errors to improve data accuracy",
            "Developed features for a multi-cloud security platform (GitHub, AWS, GCP, Azure) in Vue 3 / TypeScript, including the migration from Vuetify 2 to 3",
            "Built end-to-end tests that run in GitHub Actions on every push; Scrum team with code reviews and pair programming"
        ],
        period: "01/2024 - 12/2024",
        image: "/logo/experience/data_works.webp",
        darkImage: "/logo/experience/data_works-dark.webp",
    },
];

export interface SkillTile {
    label: string;
    icon: LucideIcon;
    note?: string;
    groups: { label?: string; skills: string[] }[];
}

// Skills bento: Data & Analytics is the main tile, Frontend and Backend share "Engineering".
export const skill_tiles: SkillTile[] = [
    {
        label: "Data & Analytics",
        icon: DatabaseIcon,
        note: "Daily drivers: SQL, Python and Tableau.",
        groups: [
            { label: "Query and store", skills: ["SQL", "PostgreSQL", "Excel"] },
            { label: "Analyse and model", skills: ["Python", "pandas", "R"] },
            { label: "Visualise and report", skills: ["Tableau", "Power BI"] },
        ],
    },
    {
        label: "Machine Learning & Statistics",
        icon: BrainCircuitIcon,
        groups: [{ skills: ["scikit-learn", "XGBoost", "Forecasting", "A/B Testing", "Causal Inference", "Time Series"] }],
    },
    {
        label: "Engineering",
        icon: LayersIcon,
        groups: [
            { label: "Frontend", skills: ["TypeScript", "React", "Vue", "Tailwind CSS"] },
            { label: "Backend & cloud", skills: ["Go", "Java", "Docker", "GitHub Actions", "Cloudflare Workers", "D1"] },
        ],
    },
];

// share: how full the level bar is (native = 1)
export const languages = [
    { name: "German", level: "Native", share: 1 },
    { name: "English", level: "C1", share: 0.85 },
    { name: "French", level: "B2", share: 0.68 },
    { name: "Spanish", level: "B1", share: 0.52 },
    { name: "Portuguese", level: "A2–B1", share: 0.4 },
];

export const availability_label = "Open to work";
export const availability_detail = "Full-time from March 2027, Lisbon or Hamburg";

export const role = "Data Analyst and Analytics Engineer";

export const pitch = "I turn messy operational data into trustworthy dashboards and forecasts, and build the software around them. MSc Business Analytics at Católica Lisbon, top of the programme.";

export const stats: { value: string; label: string; href?: string }[] = [
    { value: "18.63 / 20", label: "MSc GPA, top of programme" },
    { value: "Dean's List", label: "Católica Lisbon, 2026" },
    { value: "12 projects", label: "built across BSc, MSc and work" },
    { value: "7 live demos", label: "you can click through on this page", href: "#work" },
];

export const contact_blurb = "I'm looking for full-time roles in data analytics or analytics engineering from March 2027, in Lisbon or Hamburg.";

export const location = "Lisbon, Portugal";

export const cv_url = "/cv/Daniel_Freire_Mendes_CV.pdf";
