// TEMP (variant lab): navigation variants B–D. A is SiteNav.
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { Briefcase, ChevronDown, FileDown, GraduationCap, LayoutGrid, Mail, Wrench } from "lucide-react";
import { ThemeToggle } from "@/app/ThemeToggle";
import { cv_url } from "@/config/personal.tsx";
import { SiteNav } from "../SiteNav";
import { TOP, useActiveSection } from "../useActiveSection";

const LINKS = [
    { id: "work", label: "Work", Icon: LayoutGrid },
    { id: "experience", label: "Experience", Icon: Briefcase },
    { id: "education", label: "Education", Icon: GraduationCap },
    { id: "skills", label: "Skills", Icon: Wrench },
    { id: "contact", label: "Contact", Icon: Mail },
] as const;
const IDS = LINKS.map((l) => l.id);
const themeBtn = "h-theme size-9 text-[var(--h-soft)] hover:text-[var(--h-fg)] hover:bg-[var(--h-inset)] rounded-full";
const glass = { background: "color-mix(in oklch, var(--h-surface) 82%, transparent)" };

// B: desktop keeps A's sticky bar; phones get a floating dock at the bottom instead of the chip row.
export function NavBarDock() {
    const active = useActiveSection(IDS);
    return (
        <>
            <div className="v-nav-b contents"><SiteNav /></div>
            <nav
                aria-label="Sections"
                className="md:hidden fixed z-40 bottom-3 inset-x-3 p-1 rounded-full border border-[var(--h-line)] shadow-[var(--h-shadow-raise)] backdrop-blur-md overflow-x-auto h-subnav"
                style={glass}
            >
                <ul className="flex w-max mx-auto">
                    <li>
                        <a
                            href="#top"
                            aria-label="Back to top"
                            aria-current={active === TOP ? "true" : undefined}
                            className={`grid place-items-center size-9 rounded-full text-[12px] font-semibold transition-colors ${
                                active === TOP ? "bg-[var(--h-fg)] text-[var(--h-canvas)]" : "text-[var(--h-soft)]"
                            }`}
                        >
                            DFM
                        </a>
                    </li>
                    {LINKS.map((l) => (
                        <li key={l.id}>
                            <a
                                href={`#${l.id}`}
                                aria-current={active === l.id ? "true" : undefined}
                                className={`inline-flex items-center h-9 px-3 rounded-full text-[13px] whitespace-nowrap transition-colors ${
                                    active === l.id ? "bg-[var(--h-fg)] text-[var(--h-canvas)]" : "text-[var(--h-soft)]"
                                }`}
                            >
                                {l.label}
                            </a>
                        </li>
                    ))}
                </ul>
            </nav>
        </>
    );
}

// C: a dot rail on the right edge (desktop) and a "current section" menu in the bar (phones).
export function NavRail() {
    const active = useActiveSection(IDS);
    const [open, setOpen] = useState(false);
    const menuRef = useRef<HTMLDivElement>(null);
    const current = LINKS.find((l) => l.id === active);

    useEffect(() => {
        if (!open) return;
        const close = (e: Event) => {
            if (e instanceof KeyboardEvent ? e.key === "Escape" : !menuRef.current?.contains(e.target as Node)) setOpen(false);
        };
        document.addEventListener("pointerdown", close);
        document.addEventListener("keydown", close);
        return () => {
            document.removeEventListener("pointerdown", close);
            document.removeEventListener("keydown", close);
        };
    }, [open]);

    return (
        <>
            <header className="sticky top-0 z-40 border-b border-[var(--h-line)] backdrop-blur-md" style={{ background: "color-mix(in oklch, var(--h-canvas) 85%, transparent)" }}>
                <div className="h-container h-14 flex items-center justify-between gap-3">
                    <a href="#top" className={`min-w-0 truncate text-[15px] font-semibold tracking-[-0.01em] whitespace-nowrap transition-colors ${active === TOP ? "text-[var(--h-accent)]" : ""}`}>
                        Daniel Freire Mendes
                    </a>
                    <div className="flex shrink-0 items-center gap-1">
                        <div ref={menuRef} className="relative lg:hidden">
                            <button
                                type="button"
                                onClick={() => setOpen((o) => !o)}
                                aria-expanded={open}
                                aria-haspopup="true"
                                className="inline-flex items-center gap-1 h-9 pl-3 pr-2 rounded-full bg-[var(--h-inset)] text-[13px] font-medium"
                            >
                                {current?.label ?? "Sections"}
                                <ChevronDown className={`size-4 transition-transform ${open ? "rotate-180" : ""}`} aria-hidden />
                            </button>
                            {open && (
                                <ul className="v-rise absolute right-0 top-11 w-48 p-1.5 rounded-[14px] bg-[var(--h-surface)] border border-[var(--h-line)] shadow-[var(--h-shadow-raise)]">
                                    {LINKS.map(({ id, label, Icon }) => (
                                        <li key={id}>
                                            <a
                                                href={`#${id}`}
                                                onClick={() => setOpen(false)}
                                                className={`flex items-center gap-2.5 h-10 px-2.5 rounded-[10px] text-[14px] ${
                                                    active === id ? "bg-[var(--h-inset)] font-medium" : "text-[var(--h-soft)] hover:bg-[var(--h-inset)]"
                                                }`}
                                            >
                                                <Icon className="size-4" aria-hidden />{label}
                                            </a>
                                        </li>
                                    ))}
                                </ul>
                            )}
                        </div>
                        <a href={cv_url} download className="hidden sm:inline-flex h-btn h-btn-secondary h-btn-sm"><FileDown className="size-4" aria-hidden />CV</a>
                        <ThemeToggle className={themeBtn} />
                    </div>
                </div>
            </header>

            <nav aria-label="Sections" className="hidden lg:block fixed z-40 right-5 top-1/2 -translate-y-1/2">
                <ul className="flex flex-col items-end gap-3">
                    {LINKS.map((l) => {
                        const on = active === l.id;
                        return (
                            <li key={l.id}>
                                <a href={`#${l.id}`} aria-current={on ? "true" : undefined} className="group flex items-center gap-3 h-6">
                                    <span className={`text-[12px] font-medium px-2 py-0.5 rounded-full bg-[var(--h-surface)] shadow-[var(--h-shadow-rest)] border border-[var(--h-line)] transition-[opacity,transform] duration-[var(--h-dur)] ${
                                        on ? "opacity-100" : "opacity-0 translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 group-focus-visible:opacity-100"
                                    }`}>
                                        {l.label}
                                    </span>
                                    <span className={`rounded-full transition-all duration-[var(--h-slow)] ${on ? "w-2.5 h-6 bg-[var(--h-accent)]" : "size-2.5 bg-[var(--h-line-strong)] group-hover:bg-[var(--h-muted)]"}`} />
                                </a>
                            </li>
                        );
                    })}
                </ul>
            </nav>
        </>
    );
}

// D: segmented control with a pill that slides to the active link (desktop);
// an app-style tab bar with icons at the bottom (phones).
export function NavSlider() {
    const active = useActiveSection(IDS);
    const listRef = useRef<HTMLUListElement>(null);
    const [pill, setPill] = useState<{ left: number; width: number } | null>(null);

    useLayoutEffect(() => {
        const measure = () => {
            const el = listRef.current?.querySelector<HTMLElement>(`[data-id="${active}"]`);
            setPill(el ? { left: el.offsetLeft, width: el.offsetWidth } : null);
        };
        measure();
        window.addEventListener("resize", measure);
        return () => window.removeEventListener("resize", measure);
    }, [active]);

    return (
        <>
            <header className="sticky top-0 z-40 backdrop-blur-md" style={{ background: "color-mix(in oklch, var(--h-canvas) 85%, transparent)" }}>
                <div className="h-container h-16 grid grid-cols-[1fr_auto_1fr] items-center gap-4">
                    <a href="#top" className="inline-flex items-center gap-2 text-[15px] font-semibold tracking-[-0.01em] whitespace-nowrap">
                        <span aria-hidden className={`size-2 rounded-full transition-colors ${active === TOP ? "bg-[var(--h-accent)]" : "bg-[var(--h-line-strong)]"}`} />
                        <span className={active === TOP ? "text-[var(--h-accent)]" : ""}>Daniel Freire Mendes</span>
                    </a>
                    <nav aria-label="Sections" className="hidden md:block">
                        <ul ref={listRef} className="relative flex p-1 rounded-full bg-[var(--h-inset)] ring-1 ring-[var(--h-line)]">
                            <span
                                aria-hidden
                                className="absolute top-1 bottom-1 rounded-full bg-[var(--h-seg)] shadow-[var(--h-shadow-rest)] ring-1 ring-[var(--h-line)] transition-[left,width,opacity] duration-[var(--h-slow)] ease-[var(--h-ease)]"
                                style={{ left: pill?.left ?? 0, width: pill?.width ?? 0, opacity: pill ? 1 : 0 }}
                            />
                            {LINKS.map((l) => (
                                <li key={l.id} data-id={l.id} className="relative">
                                    <a
                                        href={`#${l.id}`}
                                        aria-current={active === l.id ? "true" : undefined}
                                        className={`inline-flex items-center h-8 px-3.5 rounded-full text-[13px] font-medium transition-colors ${
                                            active === l.id ? "text-[var(--h-fg)]" : "text-[var(--h-muted)] hover:text-[var(--h-fg)]"
                                        }`}
                                    >
                                        {l.label}
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </nav>
                    <div className="flex items-center justify-end gap-1 col-start-3">
                        <a href={cv_url} download className="h-btn h-btn-secondary h-btn-sm"><FileDown className="size-4" aria-hidden />CV</a>
                        <ThemeToggle className={themeBtn} />
                    </div>
                </div>
            </header>
            <nav aria-label="Sections" className="v-tabbar md:hidden fixed z-40 bottom-0 inset-x-0 border-t border-[var(--h-line)] backdrop-blur-md pb-[env(safe-area-inset-bottom)]" style={glass}>
                <ul className="grid grid-cols-5">
                    {LINKS.map(({ id, label, Icon }) => {
                        const on = active === id;
                        return (
                            <li key={id}>
                                <a
                                    href={`#${id}`}
                                    aria-current={on ? "true" : undefined}
                                    className={`flex flex-col items-center justify-center gap-1 h-14 text-[10.5px] transition-colors ${on ? "text-[var(--h-accent)]" : "text-[var(--h-muted)]"}`}
                                >
                                    <span className={`grid place-items-center h-7 w-12 rounded-full transition-colors ${on ? "bg-[var(--h-accent-subtle)]" : ""}`}>
                                        <Icon className="size-[18px]" aria-hidden />
                                    </span>
                                    {label}
                                </a>
                            </li>
                        );
                    })}
                </ul>
            </nav>
        </>
    );
}
