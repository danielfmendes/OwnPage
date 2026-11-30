import "./home.css";
import "./variants/variants.css";
import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { SectionHeader } from "./variants/shared";
// TEMP (variant lab): each block renders the variant picked in the query string. Remove before merge.
import { Slot } from "./variants/Slot";
import { VariantPicker } from "./variants/VariantPicker";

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
            <Slot k="nav" />
            <Slot k="hero" />
            <Slot k="stats" />

            <section id="work" className="pt-4 md:pt-6 pb-12 md:pb-16">
                <div className="h-container">
                    <SectionHeader title="Selected work" sub="A thesis in production, and the apps I built along the way." />
                </div>
                <Slot k="featured" />
                <div className="mt-10"><Slot k="projects" /></div>
                <div className="mt-12"><Slot k="uni" /></div>
            </section>

            <Slot k="timeline" />

            <section id="skills" className="pt-12 md:pt-14 pb-10 md:pb-12">
                <div className="h-container">
                    <SectionHeader title="Skills" sub="Tools I use to analyse data and build software." />
                    <Slot k="skills" />
                </div>
            </section>

            <section id="contact" className="pb-12 md:pb-16">
                <div className="h-container">
                    <Slot k="contact" />
                </div>
            </section>

            <VariantPicker />
        </div>
    );
}
