// TEMP (variant lab): floating panel to switch each section between variants A–D.
import { useEffect, useState } from "react";
import { Check, ChevronDown, Crosshair, Link2, RotateCcw } from "lucide-react";
import { labEnabled, resetVariants, setVariant, useVariant } from "./lab";
import { SECTIONS, type LabSection } from "./registry";

function Row({ s, focused, onFocus }: { s: LabSection; focused: boolean; onFocus: () => void }) {
    const cur = useVariant(s.key);
    const name = s.variants.find((x) => x.id === cur)?.name ?? s.variants[0].name;
    return (
        <li className={`px-3 py-2 rounded-[10px] ${focused ? "bg-[var(--h-inset)]" : ""}`} onClick={onFocus}>
            <div className="flex items-center gap-2">
                <span className="w-[74px] shrink-0 text-[12px] font-medium">{s.label}</span>
                <div className="flex gap-1" role="group" aria-label={`${s.label} variant`}>
                    {s.variants.map((x) => (
                        <button
                            key={x.id}
                            type="button"
                            title={x.name}
                            aria-pressed={cur === x.id}
                            onClick={() => { setVariant(s.key, x.id); onFocus(); }}
                            className={`size-7 rounded-[7px] text-[12px] font-semibold uppercase transition-colors ${
                                cur === x.id ? "bg-[var(--h-accent)] text-[var(--h-on-accent)]" : "bg-[var(--h-surface)] ring-1 ring-[var(--h-line)] hover:ring-[var(--h-line-strong)]"
                            }`}
                        >
                            {x.id}
                        </button>
                    ))}
                </div>
                <button
                    type="button"
                    title="Jump to section"
                    aria-label={`Jump to ${s.label}`}
                    onClick={() => document.getElementById(s.anchor)?.scrollIntoView({ behavior: "smooth", block: "start" })}
                    className="ml-auto grid place-items-center size-7 rounded-[7px] text-[var(--h-muted)] hover:text-[var(--h-fg)]"
                >
                    <Crosshair className="size-3.5" />
                </button>
            </div>
            <p className="mt-0.5 pl-[82px] text-[11px] leading-tight text-[var(--h-muted)] truncate">{name}</p>
        </li>
    );
}

export function VariantPicker() {
    // Collapsed on phones so it does not cover the page or the bottom dock.
    const [open, setOpen] = useState(() => window.matchMedia("(min-width: 768px)").matches);
    const [focus, setFocus] = useState(0);
    const [copied, setCopied] = useState(false);

    // [ and ] cycle the focused section's variant; , and . move the focus.
    useEffect(() => {
        const onKey = (e: KeyboardEvent) => {
            const t = e.target as HTMLElement;
            if (t.closest("input, textarea, [contenteditable]")) return;
            const s = SECTIONS[focus];
            if (e.key === "[" || e.key === "]") {
                const ids = s.variants.map((x) => x.id);
                const cur = new URLSearchParams(window.location.search).get(s.key) ?? "a";
                const next = ids[(ids.indexOf(cur) + (e.key === "]" ? 1 : ids.length - 1)) % ids.length];
                setVariant(s.key, next);
            } else if (e.key === "." || e.key === ",") {
                setFocus((f) => (f + (e.key === "." ? 1 : SECTIONS.length - 1)) % SECTIONS.length);
            }
        };
        window.addEventListener("keydown", onKey);
        return () => window.removeEventListener("keydown", onKey);
    }, [focus]);

    if (!labEnabled()) return null;

    const copyLink = async () => {
        try {
            await navigator.clipboard.writeText(window.location.href);
            setCopied(true);
            window.setTimeout(() => setCopied(false), 1200);
        } catch { /* ignore */ }
    };

    return (
        <aside
            aria-label="Design variants"
            className="fixed z-[60] right-3 bottom-24 md:bottom-4 w-[300px] max-w-[calc(100vw-1.5rem)] rounded-[16px] border border-[var(--h-line-strong)] shadow-[var(--h-shadow-raise)] backdrop-blur-md text-[var(--h-fg)]"
            style={{ background: "color-mix(in oklch, var(--h-surface) 92%, transparent)" }}
        >
            <div className="flex items-center gap-2 px-3 h-11">
                <span className="size-2 rounded-full bg-[var(--h-accent)]" aria-hidden />
                <span className="text-[13px] font-semibold">Design lab</span>
                <span className="text-[11px] text-[var(--h-muted)]">temporary</span>
                <button type="button" onClick={() => setOpen((o) => !o)} aria-expanded={open} aria-label={open ? "Collapse" : "Expand"} className="ml-auto grid place-items-center size-7 rounded-[7px] hover:bg-[var(--h-inset)]">
                    <ChevronDown className={`size-4 transition-transform ${open ? "" : "rotate-180"}`} />
                </button>
            </div>
            {open && (
                <>
                    <ul className="max-h-[min(60vh,520px)] overflow-y-auto px-1.5 pb-1.5">
                        {SECTIONS.map((s, i) => <Row key={s.key} s={s} focused={focus === i} onFocus={() => setFocus(i)} />)}
                    </ul>
                    <div className="flex items-center gap-1.5 px-3 py-2 border-t border-[var(--h-line)]">
                        <button type="button" onClick={copyLink} className="inline-flex items-center gap-1.5 h-7 px-2.5 rounded-[7px] text-[12px] bg-[var(--h-inset)] hover:ring-1 hover:ring-[var(--h-line-strong)]">
                            {copied ? <Check className="size-3.5" /> : <Link2 className="size-3.5" />}{copied ? "Copied" : "Copy link"}
                        </button>
                        <button type="button" onClick={() => resetVariants(SECTIONS.map((s) => s.key))} className="inline-flex items-center gap-1.5 h-7 px-2.5 rounded-[7px] text-[12px] hover:bg-[var(--h-inset)]">
                            <RotateCcw className="size-3.5" />All A
                        </button>
                        <span className="ml-auto text-[10px] text-[var(--h-muted)] v-mono">[ ] , .</span>
                    </div>
                </>
            )}
        </aside>
    );
}
