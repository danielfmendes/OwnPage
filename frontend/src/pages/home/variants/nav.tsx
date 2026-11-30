// TEMP (variant lab): navigation variants B–D. A is SiteNav.
import { useEffect, useState } from "react";
import { ArrowUpRight, FileDown, Menu, X } from "lucide-react";
import { ThemeToggle } from "@/app/ThemeToggle";
import { cv_url } from "@/config/personal.tsx";
import { useActiveSection } from "../useActiveSection";

const LINKS = [
    { id: "work", label: "Work" },
    { id: "experience", label: "Experience" },
    { id: "education", label: "Education" },
    { id: "skills", label: "Skills" },
    { id: "contact", label: "Contact" },
] as const;
const IDS = LINKS.map((l) => l.id);
const themeBtn = "h-theme size-9 text-[var(--h-soft)] hover:text-[var(--h-fg)] hover:bg-[var(--h-inset)] rounded-full";

// B: floating pill dock, centred at the top on desktop and pinned to the bottom on phones.
export function NavDock() {
    const active = useActiveSection(IDS);
    const items = LINKS.map((l) => (
        <li key={l.id}>
            <a
                href={`#${l.id}`}
                aria-current={active === l.id ? "true" : undefined}
                className={`inline-flex items-center h-9 px-3 md:px-3.5 rounded-full text-[13px] md:text-[14px] whitespace-nowrap transition-colors duration-[var(--h-dur)] ${
                    active === l.id ? "bg-[var(--h-fg)] text-[var(--h-canvas)]" : "text-[var(--h-soft)] hover:text-[var(--h-fg)]"
                }`}
            >
                {l.label}
            </a>
        </li>
    ));
    const shell = "rounded-full border border-[var(--h-line)] shadow-[var(--h-shadow-raise)] backdrop-blur-md";
    const glass = { background: "color-mix(in oklch, var(--h-surface) 80%, transparent)" };

    return (
        <>
            <header className="h-container pt-4 flex items-center justify-between md:justify-center">
                <nav aria-label="Sections" className={`hidden md:flex fixed z-40 top-4 left-1/2 -translate-x-1/2 items-center gap-1 p-1 ${shell}`} style={glass}>
                    <a href="#top" aria-label="Back to top" className="grid place-items-center size-9 rounded-full bg-[var(--h-accent)] text-[var(--h-on-accent)] text-[12px] font-semibold tracking-tight">
                        DFM
                    </a>
                    <ul className="flex items-center">{items}</ul>
                    <span aria-hidden className="mx-1 h-5 w-px bg-[var(--h-line-strong)]" />
                    <a href={cv_url} download className="inline-flex items-center gap-1.5 h-9 px-3 rounded-full text-[14px] text-[var(--h-soft)] hover:text-[var(--h-fg)]">
                        <FileDown className="size-4" aria-hidden /> CV
                    </a>
                    <ThemeToggle className={themeBtn} />
                </nav>
                <a href="#top" className="md:hidden text-[15px] font-semibold tracking-[-0.01em]">Daniel Freire Mendes</a>
                <div className="md:hidden flex items-center gap-1">
                    <a href={cv_url} download className="h-btn h-btn-secondary h-btn-sm"><FileDown className="size-4" aria-hidden />CV</a>
                    <ThemeToggle className={themeBtn} />
                </div>
                <div className="hidden md:block h-14" />
            </header>
            <nav aria-label="Sections" className={`md:hidden fixed z-40 bottom-3 inset-x-3 p-1 overflow-x-auto h-subnav ${shell}`} style={glass}>
                <ul className="flex w-max mx-auto">{items}</ul>
            </nav>
        </>
    );
}

// C: editorial index. Numbered links on desktop, a full-screen numbered menu on phones.
export function NavIndex() {
    const active = useActiveSection(IDS);
    const [open, setOpen] = useState(false);

    useEffect(() => {
        if (!open) return;
        const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
        document.addEventListener("keydown", onKey);
        document.documentElement.style.overflow = "hidden";
        return () => {
            document.removeEventListener("keydown", onKey);
            document.documentElement.style.overflow = "";
        };
    }, [open]);

    return (
        <header className="sticky top-0 z-40 border-b border-[var(--h-line)] backdrop-blur-md" style={{ background: "color-mix(in oklch, var(--h-canvas) 85%, transparent)" }}>
            <div className="h-container h-14 flex items-center justify-between gap-4">
                <a href="#top" className="flex items-baseline gap-2 whitespace-nowrap min-w-0 truncate">
                    <span className="text-[14px] min-[360px]:text-[15px] font-semibold tracking-[-0.01em] truncate">Daniel Freire Mendes</span>
                    <span className="hidden lg:inline text-[13px] text-[var(--h-muted)]">/ data &amp; analytics</span>
                </a>
                <nav aria-label="Sections" className="hidden md:block">
                    <ol className="flex items-center gap-5">
                        {LINKS.map((l, i) => (
                            <li key={l.id}>
                                <a
                                    href={`#${l.id}`}
                                    aria-current={active === l.id ? "true" : undefined}
                                    className={`group inline-flex items-baseline gap-1.5 h-9 leading-9 text-[14px] transition-colors ${
                                        active === l.id ? "text-[var(--h-fg)]" : "text-[var(--h-muted)] hover:text-[var(--h-fg)]"
                                    }`}
                                >
                                    <span className={`v-mono tnum text-[11px] ${active === l.id ? "text-[var(--h-accent)]" : ""}`}>0{i + 1}</span>
                                    {l.label}
                                </a>
                            </li>
                        ))}
                    </ol>
                </nav>
                <div className="flex items-center gap-1">
                    <a href={cv_url} download className="hidden sm:inline-flex h-btn h-btn-secondary h-btn-sm"><FileDown className="size-4" aria-hidden />CV</a>
                    <ThemeToggle className={themeBtn} />
                    <button type="button" onClick={() => setOpen(true)} aria-label="Open menu" aria-expanded={open} className="md:hidden grid place-items-center size-10 rounded-full hover:bg-[var(--h-inset)]">
                        <Menu className="size-5" aria-hidden />
                    </button>
                </div>
            </div>

            {open && (
                <div role="dialog" aria-modal="true" aria-label="Menu" className="md:hidden fixed inset-0 z-50 bg-[var(--h-canvas)] flex flex-col">
                    <div className="h-container h-14 flex items-center justify-between">
                        <span className="text-[15px] font-semibold">Menu</span>
                        <button type="button" onClick={() => setOpen(false)} aria-label="Close menu" className="grid place-items-center size-10 rounded-full hover:bg-[var(--h-inset)]">
                            <X className="size-5" aria-hidden />
                        </button>
                    </div>
                    <ol className="h-container flex-1 flex flex-col justify-center gap-2">
                        {LINKS.map((l, i) => (
                            <li key={l.id} className="v-rise" style={{ animationDelay: `${i * 40}ms` }}>
                                <a href={`#${l.id}`} onClick={() => setOpen(false)} className="flex items-baseline gap-4 py-2 border-b border-[var(--h-line)]">
                                    <span className="v-mono tnum text-[13px] text-[var(--h-accent)]">0{i + 1}</span>
                                    <span className="text-[2.5rem] leading-none font-semibold tracking-[-0.04em]">{l.label}</span>
                                </a>
                            </li>
                        ))}
                    </ol>
                    <div className="h-container pb-8">
                        <a href={cv_url} download className="h-btn h-btn-primary w-full"><FileDown className="size-4" aria-hidden />Download CV</a>
                    </div>
                </div>
            )}
        </header>
    );
}

// D: plain bar with a reading-progress hairline and the current section named next to the brand.
export function NavProgress() {
    const active = useActiveSection(IDS);
    const [progress, setProgress] = useState(0);

    useEffect(() => {
        const onScroll = () => {
            const max = document.documentElement.scrollHeight - window.innerHeight;
            setProgress(max > 0 ? Math.min(1, window.scrollY / max) : 0);
        };
        onScroll();
        window.addEventListener("scroll", onScroll, { passive: true });
        window.addEventListener("resize", onScroll);
        return () => {
            window.removeEventListener("scroll", onScroll);
            window.removeEventListener("resize", onScroll);
        };
    }, []);

    const current = LINKS.find((l) => l.id === active);

    return (
        <header className="sticky top-0 z-40 backdrop-blur-md" style={{ background: "color-mix(in oklch, var(--h-canvas) 85%, transparent)" }}>
            <div className="h-container h-14 flex items-center justify-between gap-4">
                <a href="#top" className="flex items-center gap-2 min-w-0 whitespace-nowrap text-[15px] font-semibold tracking-[-0.01em]">
                    <span className="size-2 rounded-full bg-[var(--h-accent)]" aria-hidden />
                    <span className="hidden sm:inline">Daniel Freire Mendes</span>
                    <span className="sm:hidden">Daniel F. Mendes</span>
                    {current && (
                        <span key={current.id} className="v-rise md:hidden font-normal text-[var(--h-muted)] truncate">/ {current.label}</span>
                    )}
                </a>
                <nav aria-label="Sections" className="hidden md:block">
                    <ul className="flex items-center gap-1">
                        {LINKS.map((l) => (
                            <li key={l.id}>
                                <a
                                    href={`#${l.id}`}
                                    aria-current={active === l.id ? "true" : undefined}
                                    className={`inline-flex items-center gap-2 h-9 px-3 rounded-full text-[14px] transition-colors ${
                                        active === l.id ? "text-[var(--h-fg)] bg-[var(--h-inset)]" : "text-[var(--h-muted)] hover:text-[var(--h-fg)]"
                                    }`}
                                >
                                    {l.label}
                                </a>
                            </li>
                        ))}
                    </ul>
                </nav>
                <div className="flex items-center gap-1">
                    <a href={cv_url} download className="h-btn h-btn-primary h-btn-sm">
                        CV <ArrowUpRight className="size-3.5" aria-hidden />
                    </a>
                    <ThemeToggle className={themeBtn} />
                </div>
            </div>
            <div aria-hidden className="h-px bg-[var(--h-line)]">
                <div className="h-[2px] -mt-px bg-[var(--h-accent)] origin-left" style={{ transform: `scaleX(${progress})` }} />
            </div>
        </header>
    );
}
