import "./home.css";
import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { education, experience, selected_projects, uni_projects } from "@/config/personal.tsx";
import { SiteNav } from "./SiteNav";
import { Hero } from "./Hero";
import { StatStrip } from "./StatStrip";
import { FeaturedProject } from "./FeaturedProject";
import { ProjectGrid } from "./ProjectGrid";
import { Timeline } from "./Timeline";
import { Skills } from "./Skills";
import { Contact } from "./Contact";
import { AcademicList } from "./AcademicList";

const featured = selected_projects.find((p) => p.featured) ?? selected_projects[0];
const others = [...selected_projects.filter((p) => p !== featured), ...uni_projects];

function SectionHeader({ title, sub }: { title: string; sub?: string }) {
    return (
        <div className="mb-6 md:flex md:items-end md:justify-between md:gap-8">
            <h2 className="h-h2">{title}</h2>
            {sub && <p className="h-sub md:mt-0 md:text-right md:pb-0.5">{sub}</p>}
        </div>
    );
}

// GlobalLayout already provides <main> and the footer.
export default function HomePage() {
    const { hash } = useLocation();

    // Arriving from another page via /#section: jump there once the page has rendered.
    useEffect(() => {
        if (!hash) return;
        const el = document.getElementById(decodeURIComponent(hash.slice(1)));
        el?.scrollIntoView({ behavior: "instant" as ScrollBehavior, block: "start" });
    }, [hash]);

    return (
        <div className="home min-h-screen">
            <SiteNav />
            <Hero />
            <StatStrip />

            <section id="work" className="pt-4 md:pt-6 pb-12 md:pb-16">
                <div className="h-container">
                    <SectionHeader title="Selected work" sub="A thesis in production, and the apps I built along the way." />
                    <FeaturedProject project={featured} />
                    <div className="mt-10">
                        <ProjectGrid projects={others} />
                    </div>
                    <div className="mt-12">
                        <AcademicList />
                    </div>
                </div>
            </section>

            {/* Experience and education share one tinted band, side by side on wide screens */}
            <div className="h-band">
                <div className="h-container h-section grid gap-14 lg:grid-cols-2 lg:gap-16">
                    <section id="experience">
                        <SectionHeader title="Experience" />
                        <Timeline items={experience} />
                    </section>
                    <section id="education">
                        <SectionHeader title="Education" />
                        <Timeline items={education} />
                    </section>
                </div>
            </div>

            <section id="skills" className="pt-12 md:pt-14 pb-10 md:pb-12">
                <div className="h-container">
                    <SectionHeader title="Skills" sub="Tools I use to analyse data and build software." />
                    <Skills />
                </div>
            </section>

            <section id="contact" className="pb-12 md:pb-16">
                <div className="h-container">
                    <Contact />
                </div>
            </section>
        </div>
    );
}
