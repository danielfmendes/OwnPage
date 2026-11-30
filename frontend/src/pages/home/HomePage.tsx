import "./home.css";
import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { selected_projects, uni_projects } from "@/config/personal.tsx";
import { SiteNav } from "./SiteNav";
import { Hero } from "./Hero";
import { StatStrip } from "./StatStrip";
import { FeaturedProject } from "./FeaturedProject";
import { ProjectGrid } from "./ProjectGrid";
import { AcademicList } from "./AcademicList";
import { ExperienceEducation } from "./ExperienceEducation";
import { Skills } from "./Skills";
import { Contact } from "./Contact";
import { SectionHeader } from "./shared";

const featured = selected_projects.find((p) => p.featured) ?? selected_projects[0];
const others = [...selected_projects.filter((p) => p !== featured), ...uni_projects];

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

            <section id="work" className="pt-4 md:pt-6 pb-14 md:pb-20">
                <div className="h-container">
                    <SectionHeader title="Selected work" sub="A thesis in production, and the apps I built along the way." />
                    <FeaturedProject project={featured} />
                </div>
                {/* The carousel runs edge to edge and aligns its own header to the container */}
                <div className="mt-10"><ProjectGrid projects={others} /></div>
                <div className="h-container mt-12"><AcademicList /></div>
            </section>

            {/* Sections alternate: Work plain, Experience tinted, Skills plain, Contact tinted */}
            <ExperienceEducation />

            <section id="skills" className="h-section">
                <div className="h-container">
                    <SectionHeader title="Skills" sub="Tools I use to analyse data and build software." />
                    <Skills />
                </div>
            </section>

            {/* Contact gets its own tinted band, so it reads as a separate closing section after Skills */}
            <section id="contact" className="h-band h-section">
                <div className="h-container">
                    <Contact />
                </div>
            </section>

        </div>
    );
}
