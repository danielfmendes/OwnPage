// TEMP (variant lab): every section's variants. A is always the current design.
import type { ComponentType } from "react";
import { selected_projects, uni_projects, education, experience } from "@/config/personal.tsx";
import { SiteNav } from "../SiteNav";
import { Hero } from "../Hero";
import { StatStrip } from "../StatStrip";
import { FeaturedProject } from "../FeaturedProject";
import { ProjectGrid } from "../ProjectGrid";
import { AcademicList } from "../AcademicList";
import { Timeline } from "../Timeline";
import { Skills } from "../Skills";
import { Contact } from "../Contact";
import { SectionHeader } from "./shared";
import { NavDock, NavIndex, NavProgress } from "./nav";
import { HeroCard, HeroEditorial, HeroQuery } from "./hero";
import { StatsBare, StatsMarquee, StatsTiles } from "./stats";
import { FeaturedBrowser, FeaturedCase, FeaturedSteps } from "./featured";
import { ProjectsBento, ProjectsCarousel, ProjectsIndex } from "./projects";
import { UniCards, UniColumns, UniTable } from "./uni";
import { TimelineCards, TimelineGantt, TimelineMerged } from "./timeline";
import { SkillsClassic, SkillsClusters, SkillsPeriodic } from "./skills";
import { ContactBig, ContactSplit, ContactTerminal } from "./contact";

const featured = selected_projects.find((p) => p.featured) ?? selected_projects[0];
const others = [...selected_projects.filter((p) => p !== featured), ...uni_projects];

export interface Variant { id: string; name: string; C: ComponentType }
export interface LabSection { key: string; label: string; anchor: string; variants: Variant[] }

const v = (id: string, name: string, C: ComponentType): Variant => ({ id, name, C });

export const SECTIONS: LabSection[] = [
    { key: "nav", label: "Nav", anchor: "top", variants: [
        v("a", "Current: sticky bar", () => <SiteNav />),
        v("b", "Floating pill dock", NavDock),
        v("c", "Numbered index + full-screen menu", NavIndex),
        v("d", "Bar with reading progress", NavProgress),
    ] },
    { key: "hero", label: "Hero", anchor: "top", variants: [
        v("a", "Current: round portrait + orbit", Hero),
        v("b", "Editorial: full-width name", HeroEditorial),
        v("c", "Profile card", HeroCard),
        v("d", "SQL query", HeroQuery),
    ] },
    { key: "stats", label: "Stats", anchor: "top", variants: [
        v("a", "Current: boxed strip", StatStrip),
        v("b", "Bare oversized numbers", StatsBare),
        v("c", "KPI tiles with visuals", StatsTiles),
        v("d", "Marquee band", StatsMarquee),
    ] },
    { key: "featured", label: "Featured", anchor: "work", variants: [
        v("a", "Current: split card", () => <div className="h-container"><FeaturedProject project={featured} /></div>),
        v("b", "Dark case-study band", () => <FeaturedCase project={featured} />),
        v("c", "Browser frame + callouts", () => <FeaturedBrowser project={featured} />),
        v("d", "Problem, approach, outcome", () => <FeaturedSteps project={featured} />),
    ] },
    { key: "projects", label: "Demos", anchor: "work", variants: [
        v("a", "Current: filterable cards", () => <div className="h-container"><ProjectGrid projects={others} /></div>),
        v("b", "Index list + preview pane", () => <ProjectsIndex projects={others} />),
        v("c", "Bento with covers", () => <ProjectsBento projects={others} />),
        v("d", "Snap carousel", () => <ProjectsCarousel projects={others} />),
    ] },
    { key: "uni", label: "University", anchor: "work", variants: [
        v("a", "Current: expandable rows", () => <div className="h-container"><AcademicList /></div>),
        v("b", "Table", UniTable),
        v("c", "Cards with degree badges", UniCards),
        v("d", "MSc / BSc columns", UniColumns),
    ] },
    { key: "timeline", label: "Exp + Edu", anchor: "experience", variants: [
        v("a", "Current: two rails", () => (
            <div className="h-band">
                <div className="h-container h-section grid gap-14 lg:grid-cols-2 lg:gap-16">
                    <section id="experience"><SectionHeader title="Experience" /><Timeline items={experience} /></section>
                    <section id="education"><SectionHeader title="Education" /><Timeline items={education} /></section>
                </div>
            </div>
        )),
        v("b", "One merged timeline", TimelineMerged),
        v("c", "Gantt chart + detail", TimelineGantt),
        v("d", "Logo cards", TimelineCards),
    ] },
    { key: "skills", label: "Skills", anchor: "skills", variants: [
        v("a", "Current: bento, language bars", Skills),
        v("b", "Round 2: cards + CEFR dots", SkillsClassic),
        v("c", "Clusters + language codes", SkillsClusters),
        v("d", "Periodic table + CEFR scale", SkillsPeriodic),
    ] },
    { key: "contact", label: "Contact", anchor: "contact", variants: [
        v("a", "Current: card + links", Contact),
        v("b", "Big type", ContactBig),
        v("c", "Terminal", ContactTerminal),
        v("d", "Accent split", ContactSplit),
    ] },
];
