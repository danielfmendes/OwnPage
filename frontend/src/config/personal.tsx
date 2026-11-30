import {
    ActivityIcon, BinaryIcon, BrainCircuitIcon, CopyIcon, ListTreeIcon, SplitIcon, TableIcon, DatabaseIcon, FlaskConicalIcon, GraduationCapIcon, LayersIcon, MapIcon,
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
    // Short fact shown under the category on the carousel card.
    note?: string;
    category: ProjectCategory;
    bullets?: string[];
    stack: string[];
}

export const featured_project: Project = {
    title: "Café BI (MSc Thesis)",
    tag: "MSc thesis",
    desc: "Guided self-service BI for small cafés, built solo and running in production on a Raspberry Pi behind Cloudflare Tunnel. A Go and PostgreSQL pipeline reconciles 6+ years of point-of-sale data with every source, the dashboard only shows what the data supports, and Python forecasts cut forecast error by more than 25% against a seasonal baseline.",
    link: "https://cafe.danielfreiremendes.com/demo",
    category: "data",
    bullets: [
        "Reconciles every euro with its source (Go, PostgreSQL)",
        "Dashboard only shows what the data supports",
        "Forecasts more than 25% more accurate than a seasonal baseline (Python, XGBoost)",
    ],
    stack: ["Go", "PostgreSQL", "Python", "XGBoost", "React"],
};

// In the order the "Live demos" carousel shows them.
export const demo_projects: Project[] = [
    {
        title: "Data Warehouse System",
        icon: WarehouseIcon,
        tag: "BI & SQL",
        note: "May 2025",
        desc: "A multi-tenant platform for a bicycle maker, from component stock to sales, with role-based access and financial reporting on Cloudflare D1.",
        link: "/login",
        category: "data",
        stack: ["SQL", "D1", "React"],
    },
    {
        title: "Lisbon House Prices (Avalia)",
        icon: MapIcon,
        tag: "University hackathon",
        note: "Built in 8 hours",
        desc: "2.6 GB of archived listings (about 3M rows), processed with pandas into a dashboard with a parish-level map and 12-month price forecasts.",
        link: "/lisbon-house-prices",
        category: "university",
        stack: ["pandas", "D1", "TypeScript"]
    },
    {
        title: "Causality Survey",
        icon: FlaskConicalIcon,
        tag: "University experiment",
        note: "Real user data",
        desc: "Used in my Master's to study how real users react to design: a cookie-banner experiment (button colour × position × environment).",
        link: "/causality-survey",
        category: "university",
        stack: ["R", "Mixed models", "React"]
    },
    {
        title: "Real-Time Feedback Pulse",
        icon: ActivityIcon,
        tag: "Analytics & AI",
        note: "Jan 2026",
        desc: "Scores user feedback for sentiment and urgency with Workers AI and shows trends, a triage queue and topic clusters.",
        link: "/feedback-pulse",
        category: "data",
        stack: ["Cloudflare Workers", "D1", "Workers AI"]
    },
    {
        title: "AI Streaming Chatbot",
        icon: MessagesSquareIcon,
        tag: "AI chat",
        note: "Dec 2025",
        desc: "A conversational interface that streams responses from Llama 3.1 running on Cloudflare Workers AI at the edge.",
        link: "/chat",
        category: "engineering",
        stack: ["TypeScript", "Workers AI", "Streaming"],
    },
    {
        title: "APA Mock Exam",
        icon: GraduationCapIcon,
        tag: "University course",
        note: "May 2026",
        desc: "Practice for my Advanced Topics in Predictive Analytics exam, modelled on its multiple-choice Moodle part, plus code questions and challenges.",
        link: "/apa-quiz",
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
        desc: "A classifier and a regression model rank 7,700 leads by expected profit for a budget of 1,200 sales calls. In the final round we called only 876 clients and 31% of them invested, against an 11% base rate.",
        stack: ["Python", "scikit-learn", "XGBoost"],
    },
    {
        title: "Autonomous LLM research agent",
        context: "MSc, Kaggle BirdCLEF 2026, team of 4",
        year: "2026",
        desc: "Benchmarked 6 local LLMs across 4 agent designs on GCP (about 30 hours of runs). Our own audit showed the agents silently reused template code, which we closed with checks on the syntax tree.",
        stack: ["Python", "GCP", "LLMs"],
    },
    {
        title: "Work-from-home impact study",
        context: "MSc team project, Foundation of Statistics, team of 4",
        year: "2025",
        desc: "A consulting case for a call centre that sent part of its staff home after building damage. We merged five tables of panel data and estimated the effect on performance, promotion and quitting with difference-in-differences models (pooled OLS, first differences, fixed effects).",
        stack: ["R", "R Markdown", "plm"],
    },
    {
        title: "Food-delivery database",
        context: "MSc group project, Database Management",
        year: "2026",
        desc: "From an ER model to a relational schema with integrity constraints and SQL DDL, then a star schema loaded with INSERT-SELECT. OLAP queries with ROLLUP, CUBE and GROUPING SETS analyse sales by restaurant, location and time, menu trends and drivers.",
        stack: ["PostgreSQL", "SQL", "draw.io"],
    },
    {
        title: "Supply-chain simulation",
        context: "BSc team project, Business Informatics III, team of 4",
        year: "2024",
        desc: "An Excel simulation of a bike manufacturer: demand forecast, ordering, parts production, warehouse and output, with Solver for capacity planning, KPIs such as stock coverage and lead time, and disruption scenarios like a supplier outage or a Suez Canal blockage.",
        stack: ["Excel", "VBA", "Solver"],
    },
    {
        title: "HomeFixr business plan",
        context: "BSc team project, Entrepreneurship, team of 3",
        year: "2024",
        desc: "A 46-page business plan for a platform to book tradespeople and handymen, with market and competitor analysis, app mockups, and revenue and liquidity planning.",
        stack: ["Excel", "Financial planning"],
    },
    {
        title: "Data warehouse and OLAP labs",
        context: "BSc labs, Business Informatics II and Database Design, team of 2",
        year: "2023",
        desc: "ETL transformations in Pentaho Kettle, a Mondrian OLAP cube queried with MDX through Saiku, Tableau dashboards, and ER and data warehouse models with SQL scripts.",
        stack: ["Pentaho", "MDX", "SQL", "Tableau"],
    },
    {
        title: "Farm simulator",
        context: "BSc team project, 5 people",
        year: "2023",
        desc: "A crop-growth simulation built from Meteostat weather data and FAO crop requirements. A neural network trained on a reward signal recommends what to plant and when.",
        stack: ["Python", "TensorFlow", "Keras"],
    },
    {
        title: "BudgetBuddy",
        context: "BSc software engineering project",
        year: "2023",
        desc: "A budgeting app with a React web frontend, a SwiftUI iOS client and a Spring Boot REST backend with Hibernate, built in Scrum sprints.",
        stack: ["React", "Swift", "Java", "Spring Boot"],
    },
    {
        title: "Algorithms in Erlang",
        context: "BSc labs, Algorithms and Data Structures, team of 2",
        year: "2022",
        desc: "One of my favourite courses: sorting algorithms (heapsort was my part), AVL trees, Dijkstra and Bellman-Ford in Erlang, with runtime measurements.",
        stack: ["Erlang"],
    },
    {
        title: "Badminton scoring app",
        context: "BSc labs, Software Engineering",
        year: "2022",
        desc: "Live scoring for badminton doubles: an Angular app tracks points, sets and serve, and sends the final result to a Spring Boot REST API with PostgreSQL.",
        stack: ["Angular", "TypeScript", "Java", "Spring Boot", "PostgreSQL"],
    },
];

// Bachelor thesis, shown as a small card under the MSc thesis. The PDF is in German.
export const bachelor_thesis = {
    title: "Performance-Optimierung von Datenbanken",
    title_en: "Database performance optimisation",
    context: "BSc thesis, HAW Hamburg",
    year: "2025",
    grade: "14/15",
    desc: "How can a relational database be made faster? Five approaches, tested with automated sysbench benchmarks in Docker via GitHub Actions, mainly on MySQL 8.0.",
    // From the results and the summary chapter of the thesis.
    findings: [
        { topic: "Data types", icon: BinaryIcon, result: "INT beat CHAR by about 20%", text: "on range queries. Small types and NOT NULL pay off." },
        { topic: "Indexing", icon: ListTreeIcon, result: "Full-key lookups ran about 7 times faster.", text: "Hash indexes only help exact matches." },
        { topic: "Views", icon: TableIcon, result: "About 4 times the reads", text: "from a trigger-built summary table, with 10 to 15% slower writes." },
        { topic: "Partitioning", icon: SplitIcon, result: "It pays off when partitions can be skipped.", text: "Filtering with YEAR() prevents that." },
        { topic: "Replication", icon: CopyIcon, result: "One server wins on a single thread,", text: "replicas once parallel reads load the CPU." },
    ],
    takeaway: "No single technique wins: it depends on the workload, and combining them often works best.",
    stack: ["MySQL", "PostgreSQL", "sysbench", "Lua", "Docker", "GitHub Actions"],
    pdf: "/thesis/Bachelorarbeit_Daniel_Freire_Mendes.pdf",
    pages: 81,
};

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
    // Tools shown as chips; when left out, the tools named in the description are shown.
    stack?: string[];
}

export const education: TimelineItem[] = [
    {
        title: "Master of Science in Business Analytics",
        institution: "Católica Lisbon School of Business & Economics",
        description: [
            "GPA 18.63/20 after the first year (56.5 ECTS), top student of the programme and Dean's List 2026",
            "Thesis: built Café BI, a self-service BI platform for small cafés that runs in production. Its forecasts (Random Forest, XGBoost) cut forecast error by more than 25% against a seasonal baseline",
            "Selected grades: Programming in Python 20, Data Visualization 19, Database Management 19, Time Series Econometrics 19, Big Data Technologies 19, Causality and Randomized Experiments 19"
        ],
        period: "09/2025 - 02/2027",
        image: "/logo/education/catolica.webp",
        darkImage: "/logo/education/catolica-dark.webp",
    },
    {
        title: "Bachelor of Science in Business Informatics",
        institution: "University of Applied Sciences Hamburg (HAW)",
        description: [
            "Final grade 14.13/15 (very good), with the top grade of 15/15 in 13 modules including Database Design and Algorithms and Data Structures",
            "Thesis on database performance: automated MySQL and PostgreSQL benchmarks showed that the right index makes selective queries about 7 times faster"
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
            "Built web applications for internal teams and clients in React, with a consistent and easy to use interface",
            "Wrote automated frontend test suites (CRUD flows, table validation) and ran them in the CI/CD pipeline"
        ],
        period: "05/2025 - 08/2025",
        // From the internship notes: React/Tailwind websites, test pipeline with GitHub Actions and Docker,
        // SQL test data, Oracle to PostgreSQL migration.
        stack: ["React", "TypeScript", "Tailwind CSS", "GitHub Actions", "Docker", "SQL", "PostgreSQL"],
        image: "/logo/experience/softais.webp",
        logoHeight: "tall",
    },
    {
        title: "Working Student, Software Development & Data Science",
        company: "Otto Group data.works GmbH, Hamburg",
        description: [
            "Analysed production databases with SQL (views, materialised views, indexes, window functions, triggers) and fixed critical errors to improve data accuracy",
            "Migrated the frontend of a multi-cloud security platform (GitHub, AWS, GCP, Azure) to Vue 3 and Vuetify 3 and built new features in TypeScript",
            "Automated Cypress end-to-end tests in GitHub Actions and implemented Go REST methods for automatic code checks in the platform's editor"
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
    { name: "Portuguese", level: "A2/B1", share: 0.4 },
];

export const availability_label = "Graduating February 2027";
export const availability_detail = "available full-time right after";

export const role = "Data Analyst and Analytics Engineer";

export const pitch = "Business Analytics MSc student at Católica Lisbon, top of the programme. I build SQL and Python data pipelines, statistical and machine learning models, and the dashboards on top of them.";

export const stats: { value: string; label: string; href?: string }[] = [
    { value: "18.63 / 20", label: "MSc GPA, top of programme" },
    { value: "Dean's List", label: "Católica Lisbon, 2026" },
    { value: "14 projects", label: "built across BSc, MSc and work" },
    { value: "7 live demos", label: "you can click through on this page", href: "#work" },
];

export const contact_blurb = "I finish my MSc in February 2027 and am available full-time right after, for roles in data analytics or analytics engineering. If your team works with data, I would like to hear from you.";

export const location = "Lisbon, Portugal";

export const cv_url = "/cv/Daniel_Freire_Mendes_CV.pdf";
