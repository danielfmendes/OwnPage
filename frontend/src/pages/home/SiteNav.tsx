import { useEffect, useState, type ReactNode } from "react";
import { Link } from "react-router-dom";
import { FileDown } from "lucide-react";
import { ThemeToggle } from "@/app/ThemeToggle";
import { cv_url } from "@/config/personal.tsx";
import { TOP, useActiveSection } from "./useActiveSection";
import { logoLabEnabled, logoSrc, useLogo } from "./logoChoice";

const LINKS = [
    { id: "work", label: "Work" },
    { id: "experience", label: "Experience" },
    { id: "education", label: "Education" },
    { id: "skills", label: "Skills" },
    { id: "contact", label: "Contact" },
] as const;

const IDS = LINKS.map((l) => l.id);
const NO_IDS: readonly string[] = [];

function SectionLink({ onHome, id, className, children, current }: {
    onHome: boolean; id: string; className: string; children: ReactNode; current?: boolean;
}) {
    return onHome ? (
        <a href={`#${id}`} aria-current={current ? "true" : undefined} className={className}>{children}</a>
    ) : (
        <Link to={`/#${id}`} className={className}>{children}</Link>
    );
}

// TEMP (logo pick): the previewed logo before the name.
function BrandMark() {
    const id = useLogo();
    if (!logoLabEnabled()) return null;
    return (
        <>
            <img src={logoSrc(id, "dark")} alt="" className="h-logo-light has-dark size-7 mr-2 rounded-[7px]" />
            <img src={logoSrc(id, "light")} alt="" className="h-logo-dark size-7 mr-2 rounded-[7px]" />
        </>
    );
}

// "home": in-page anchors with the active section underlined. "page": the same bar on other
// pages (e.g. /legal), where every link goes back to a section of the home page.
export function SiteNav({ variant = "home" }: { variant?: "home" | "page" }) {
    const onHome = variant === "home";
    const active = useActiveSection(onHome ? IDS : NO_IDS);
    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
        const onScroll = () => setScrolled(window.scrollY > 8);
        onScroll();
        window.addEventListener("scroll", onScroll, { passive: true });
        return () => window.removeEventListener("scroll", onScroll);
    }, []);

    const brandClass = "h-tap inline-flex items-center whitespace-nowrap text-[15px] font-semibold tracking-[-0.01em] rounded-[var(--h-r-tag)]";

    return (
        <>
            <header
                className={`sticky top-0 z-40 backdrop-blur-md border-b transition-colors duration-[var(--h-dur)] ${
                    scrolled || !onHome ? "border-[var(--h-line)]" : "border-transparent"
                }`}
                style={{ background: "color-mix(in oklch, var(--h-canvas) 82%, transparent)" }}
            >
                <div className="h-container h-14 flex items-center justify-between gap-3 md:gap-6">
                    {onHome ? (
                        // At the top of the page the name carries the active underline.
                        <a href="#top" aria-current={active === TOP ? "true" : undefined} className={`relative ${brandClass}`}>
                            <BrandMark />
                            Daniel Freire Mendes
                            <span
                                aria-hidden
                                className={`absolute left-0 right-0 -bottom-[11px] h-0.5 rounded-full bg-[var(--h-accent)] origin-left transition-transform duration-[var(--h-slow)] ease-[var(--h-ease)] ${
                                    active === TOP ? "scale-x-100" : "scale-x-0"
                                }`}
                            />
                        </a>
                    ) : (
                        <Link to="/" className={brandClass}><BrandMark />Daniel Freire Mendes</Link>
                    )}

                    <nav aria-label="Sections" className="hidden md:block">
                        <ul className="flex items-center gap-1">
                            {LINKS.map((link) => {
                                const isActive = active === link.id;
                                return (
                                    <li key={link.id}>
                                        <SectionLink
                                            onHome={onHome}
                                            id={link.id}
                                            current={isActive}
                                            className={`relative inline-flex h-9 items-center px-3 text-[14px] rounded-[var(--h-r-tag)] transition-colors duration-[var(--h-dur)] hover:text-[var(--h-fg)] ${
                                                isActive ? "text-[var(--h-fg)]" : "text-[var(--h-muted)]"
                                            }`}
                                        >
                                            {link.label}
                                            <span
                                                aria-hidden
                                                className={`absolute left-3 right-3 -bottom-[11px] h-0.5 rounded-full bg-[var(--h-accent)] origin-center transition-transform duration-[var(--h-slow)] ease-[var(--h-ease)] ${
                                                    isActive ? "scale-x-100" : "scale-x-0"
                                                }`}
                                            />
                                        </SectionLink>
                                    </li>
                                );
                            })}
                        </ul>
                    </nav>

                    <div className="flex items-center gap-1.5">
                        <a href={cv_url} download className="h-btn h-btn-secondary h-btn-sm">
                            <FileDown className="size-4" aria-hidden />
                            CV
                        </a>
                        <ThemeToggle className="h-theme size-10 text-[var(--h-soft)] hover:text-[var(--h-fg)] hover:bg-[var(--h-inset)] rounded-[var(--h-r-control)]" />
                    </div>
                </div>

            </header>
            {/* Phones: a floating dock at the bottom of the screen instead of links in the bar */}
            <nav
                aria-label="Sections"
                className="h-dock md:hidden fixed z-40 bottom-3 inset-x-3 p-1 rounded-full border border-[var(--h-line)] shadow-[var(--h-shadow-raise)] backdrop-blur-md overflow-x-auto h-subnav"
                style={{ background: "color-mix(in oklch, var(--h-surface) 82%, transparent)" }}
            >
                <ul className="flex w-max mx-auto">
                    {LINKS.map((link) => {
                        const isActive = active === link.id;
                        return (
                            <li key={link.id}>
                                <SectionLink
                                    onHome={onHome}
                                    id={link.id}
                                    current={isActive}
                                    className={`inline-flex items-center h-9 px-3 rounded-full text-[13px] whitespace-nowrap transition-colors duration-[var(--h-dur)] ${
                                        isActive ? "bg-[var(--h-fg)] text-[var(--h-canvas)]" : "text-[var(--h-soft)]"
                                    }`}
                                >
                                    {link.label}
                                </SectionLink>
                            </li>
                        );
                    })}
                </ul>
            </nav>
        </>
    );
}
