import "./home.css";
import { education, experience, selected_projects, uni_projects } from "@/config/personal.tsx";
import { SiteNav } from "./SiteNav";
import { Hero } from "./Hero";
import { StatStrip } from "./StatStrip";
import { FeaturedProject } from "./FeaturedProject";
import { ProjectGrid } from "./ProjectGrid";
import { Timeline } from "./Timeline";
import { Skills } from "./Skills";
import { Contact } from "./Contact";

const featured = selected_projects.find((p) => p.featured) ?? selected_projects[0];
const others = [...selected_projects.filter((p) => p !== featured), ...uni_projects];

function SectionHeader({ title, sub }: { title: string; sub?: string }) {
    return (
        <div className="mb-8 md:mb-10">
            <h2 className="h-h2">{title}</h2>
            {sub && <p className="h-sub">{sub}</p>}
        </div>
    );
}

// GlobalLayout already provides <main> and the footer.
export default function HomePage() {
    return (
        <div className="home min-h-screen">
            <SiteNav />
            <Hero />
            <StatStrip />

            <section id="work" className="h-section">
                <div className="h-container">
                    <SectionHeader title="Selected work" sub="A thesis in production, and the apps I built along the way." />
                    <FeaturedProject project={featured} />
                    <div className="mt-12 md:mt-16">
                        <ProjectGrid projects={others} />
                    </div>
                </div>
            </section>

            <section id="experience" className="h-section">
                <div className="h-container">
                    <SectionHeader title="Experience" />
                    <Timeline items={experience} />
                </div>
            </section>

            <section id="education" className="h-section">
                <div className="h-container">
                    <SectionHeader title="Education" />
                    <Timeline items={education} />
                </div>
            </section>

            <section id="skills" className="h-section">
                <div className="h-container">
                    <SectionHeader title="Skills" sub="Tools I use to analyse data and build software." />
                    <Skills />
                </div>
            </section>

            <section id="contact" className="h-section">
                <div className="h-container">
                    <Contact />
                </div>
            </section>
        </div>
    );
}
