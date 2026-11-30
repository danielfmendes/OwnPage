// TEMP (logo pick): which DFM logo is being previewed. Remove once a logo is chosen.
import { useSyncExternalStore } from "react";

export const LOGOS = [
    { id: "1", name: "Ring monogram" },
    { id: "2", name: "On a line" },
    { id: "3", name: "Data D" },
] as const;

const listeners = new Set<() => void>();
const read = () => new URLSearchParams(window.location.search).get("logo") || "1";

export const logoLabEnabled = () =>
    import.meta.env.DEV || new URLSearchParams(window.location.search).has("logo");

export const logoSrc = (id: string, theme: "dark" | "light") => `/logo/dfm/dfm-${id}-${theme}.svg`;

// Point the browser-tab icon at the previewed logo.
function applyFavicon(id: string) {
    let link = document.querySelector<HTMLLinkElement>("link[rel='icon']");
    if (!link) {
        link = document.createElement("link");
        link.rel = "icon";
        document.head.appendChild(link);
    }
    link.type = "image/svg+xml";
    link.href = logoSrc(id, "dark");
}

export function setLogo(id: string) {
    const url = new URL(window.location.href);
    url.searchParams.set("logo", id);
    window.history.replaceState(window.history.state, "", url);
    applyFavicon(id);
    listeners.forEach((l) => l());
}

export function useLogo() {
    return useSyncExternalStore(
        (cb) => { listeners.add(cb); return () => listeners.delete(cb); },
        read,
        () => "1",
    );
}

if (typeof window !== "undefined" && logoLabEnabled()) applyFavicon(read());
