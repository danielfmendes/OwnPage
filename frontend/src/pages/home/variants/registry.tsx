// TEMP (variant lab): every section's variants.
// A = current design, B = the preferred version with review notes applied, C/D = new ideas.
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
import { NavBarDock, NavRail, NavSlider } from "./nav";
import { HeroArch, HeroBento, HeroProfile } from "./hero";
import { StatsBoxed, StatsChips, StatsLedger } from "./stats";
import { FeaturedBeforeAfter, FeaturedResearch, FeaturedStory } from "./featured";
import { ProjectsCarousel, ProjectsDeck, ProjectsPanels } from "./projects";
import { UniByYear, UniMasterDetail, UniResponsive } from "./uni";
import { TimelineResponsive, TimelineSpine, TimelineTabs } from "./timeline";
import { SkillsClustersDots, SkillsTabs, SkillsTiers } from "./skills";
import { ContactCalendar, ContactPostcard } from "./contact";

const featured = selected_projects.find((p) => p.featured) ?? selected_projects[0];
const others = [...selected_projects.filter((p) => p !== featured), ...uni_projects];

export interface Variant { id: string; name: string; C: ComponentType }
export interface LabSection { key: string; label: string; anchor: string; variants: Variant[] }

const v = (id: string, name: string, C: ComponentType): Variant => ({ id, name, C });

export const SECTIONS: LabSection[] = [
    { key: "nav", label: "Nav", anchor: "top", variants: [
        v("a", "Old: sticky bar + chip row", () => <SiteNav />),
        v("b", "Pick: bar (desktop), dock (phones)", NavBarDock),
        v("c", "New: dot rail + section menu", NavRail),
        v("d", "New: sliding pill + tab bar", NavSlider),
    ] },
    { key: "hero", label: "Hero", anchor: "top", variants: [
        v("a", "Old: round portrait + orbit", Hero),
        v("b", "Pick: B text + round photo", HeroProfile),
        v("c", "New: bento tiles", HeroBento),
        v("d", "New: arch portrait + chips", HeroArch),
    ] },
    { key: "stats", label: "Stats", anchor: "top", variants: [
        v("a", "Old: boxed strip", StatStrip),
        v("b", "Pick: box + big type, bare on phones", StatsBoxed),
        v("c", "New: ledger with leaders", StatsLedger),
        v("d", "New: chip row", StatsChips),
    ] },
    { key: "featured", label: "Featured", anchor: "work", variants: [
        v("a", "Old: split card", () => <div className="h-container"><FeaturedProject project={featured} /></div>),
        v("b", "Pick: research questions + BSc thesis", () => <FeaturedResearch project={featured} />),
        v("c", "New: before / after", () => <FeaturedBeforeAfter project={featured} />),
        v("d", "New: pinned scroll story", () => <FeaturedStory project={featured} />),
    ] },
    { key: "projects", label: "Demos", anchor: "work", variants: [
        v("a", "Old: filterable cards", () => <div className="h-container"><ProjectGrid projects={others} /></div>),
        v("b", "Pick: carousel with A's cards", () => <ProjectsCarousel projects={others} />),
        v("c", "New: expanding panels", () => <ProjectsPanels projects={others} />),
        v("d", "New: card deck", () => <ProjectsDeck projects={others} />),
    ] },
    { key: "uni", label: "University", anchor: "work", variants: [
        v("a", "Old: expandable rows", () => <div className="h-container"><AcademicList /></div>),
        v("b", "Pick: by year (desktop), rows (phones)", UniResponsive),
        v("c", "By year everywhere", UniByYear),
        v("d", "New: list + detail", UniMasterDetail),
    ] },
    { key: "timeline", label: "Exp + Edu", anchor: "experience", variants: [
        v("a", "Old: two rails", () => (
            <div className="h-band">
                <div className="h-container h-section grid gap-14 lg:grid-cols-2 lg:gap-16">
                    <section id="experience"><SectionHeader title="Experience" /><Timeline items={experience} /></section>
                    <section id="education"><SectionHeader title="Education" /><Timeline items={education} /></section>
                </div>
            </div>
        )),
        v("b", "Pick: logo tabs (desktop), timeline (phones)", TimelineResponsive),
        v("c", "New: centre spine", TimelineSpine),
        v("d", "New: logo tabs", TimelineTabs),
    ] },
    { key: "skills", label: "Skills", anchor: "skills", variants: [
        v("a", "Old: bento, language bars", Skills),
        v("b", "Pick: clusters + language dots", SkillsClustersDots),
        v("c", "New: tiers + CEFR ruler", SkillsTiers),
        v("d", "New: tabs + ring gauges", SkillsTabs),
    ] },
    { key: "contact", label: "Contact", anchor: "contact", variants: [
        v("a", "Old: card + links", Contact),
        v("b", "Pick: same as A", Contact),
        v("c", "New: postcard", ContactPostcard),
        v("d", "New: March 2027 calendar", ContactCalendar),
    ] },
];
