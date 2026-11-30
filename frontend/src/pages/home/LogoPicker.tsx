// TEMP (logo pick): floating panel to compare the three DFM logos. Remove once a logo is chosen.
import { useState } from "react";
import { Check, ChevronDown } from "lucide-react";
import { LOGOS, logoLabEnabled, logoSrc, setLogo, useLogo } from "./logoChoice";

export function LogoPicker() {
    const current = useLogo();
    // Collapsed on phones so it does not cover the page.
    const [open, setOpen] = useState(() => window.matchMedia("(min-width: 768px)").matches);
    if (!logoLabEnabled()) return null;

    return (
        <aside
            aria-label="Logo options"
            className="fixed z-[60] right-3 bottom-24 md:bottom-4 w-[340px] max-w-[calc(100vw-1.5rem)] rounded-[16px] border border-[var(--h-line-strong)] shadow-[var(--h-shadow-raise)] backdrop-blur-md"
            style={{ background: "color-mix(in oklch, var(--h-surface) 94%, transparent)" }}
        >
            <div className="flex items-center gap-2 px-3 h-11">
                <span className="text-[13px] font-semibold">Pick a logo</span>
                <span className="text-[11px] text-[var(--h-muted)]">temporary, watch the browser tab</span>
                <button type="button" onClick={() => setOpen((o) => !o)} aria-expanded={open} aria-label={open ? "Collapse" : "Expand"} className="ml-auto grid place-items-center size-7 rounded-[7px] hover:bg-[var(--h-inset)]">
                    <ChevronDown className={`size-4 transition-transform ${open ? "" : "rotate-180"}`} />
                </button>
            </div>
            {open && (
                <ul className="px-2 pb-2 space-y-1.5">
                    {LOGOS.map((l) => {
                        const on = current === l.id;
                        return (
                            <li key={l.id}>
                                <button
                                    type="button"
                                    aria-pressed={on}
                                    onClick={() => setLogo(l.id)}
                                    className={`w-full flex items-center gap-3 p-2 rounded-[12px] text-left transition-colors ${on ? "bg-[var(--h-accent-subtle)] ring-1 ring-[var(--h-accent)]" : "hover:bg-[var(--h-inset)]"}`}
                                >
                                    <img src={logoSrc(l.id, "dark")} alt="" className="size-12" />
                                    <img src={logoSrc(l.id, "light")} alt="" className="size-12" />
                                    <span className="flex flex-col items-center gap-1" aria-hidden>
                                        <img src={logoSrc(l.id, "dark")} alt="" className="size-7" />
                                        <img src={logoSrc(l.id, "dark")} alt="" className="size-4" />
                                    </span>
                                    <span className="flex-1 text-[13px] font-medium">{l.id}. {l.name}</span>
                                    {on && <Check className="size-4 text-[var(--h-accent)]" aria-hidden />}
                                </button>
                            </li>
                        );
                    })}
                </ul>
            )}
        </aside>
    );
}
