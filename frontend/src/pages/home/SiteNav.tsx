import { useEffect, useState } from "react";
import { FileDown } from "lucide-react";
import { ThemeToggle } from "@/app/ThemeToggle";
import { cv_url } from "@/config/personal.tsx";
import { useActiveSection } from "./useActiveSection";

const LINKS = [
    { id: "work", label: "Work" },
    { id: "experience", label: "Experience" },
    { id: "education", label: "Education" },
    { id: "skills", label: "Skills" },
    { id: "contact", label: "Contact" },
] as const;

const IDS = LINKS.map((l) => l.id);

export function SiteNav() {
    const active = useActiveSection(IDS);
    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
        const onScroll = () => setScrolled(window.scrollY > 8);
        onScroll();
        window.addEventListener("scroll", onScroll, { passive: true });
        return () => window.removeEventListener("scroll", onScroll);
    }, []);

    return (
        <header
            className={`sticky top-0 z-40 h-14 backdrop-blur-md border-b transition-colors duration-[var(--h-dur)] ${
                scrolled ? "border-[var(--h-line)]" : "border-transparent"
            }`}
            style={{ background: "color-mix(in oklch, var(--h-canvas) 80%, transparent)" }}
        >
            <div className="h-container h-full flex items-center justify-between gap-3 md:gap-6">
                <a href="#top" className="h-tap whitespace-nowrap text-[15px] font-semibold tracking-[-0.01em] rounded-[var(--h-r-tag)]">
                    Daniel Freire Mendes
                </a>

                <nav aria-label="Sections" className="hidden md:block">
                    <ul className="flex items-center gap-1">
                        {LINKS.map((link) => {
                            const isActive = active === link.id;
                            return (
                                <li key={link.id}>
                                    <a
                                        href={`#${link.id}`}
                                        aria-current={isActive ? "true" : undefined}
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
                                    </a>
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
    );
}
