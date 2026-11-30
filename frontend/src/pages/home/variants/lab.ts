// TEMP (variant lab): remove before merging PR #31.
// Each section's chosen variant lives in the query string (/?hero=c&skills=b), so any combination
// can be reloaded or shared. Writes use replaceState, so the router never navigates or scrolls.
import { useSyncExternalStore } from "react";

const listeners = new Set<() => void>();
const subscribe = (fn: () => void) => {
    listeners.add(fn);
    window.addEventListener("popstate", fn);
    return () => {
        listeners.delete(fn);
        window.removeEventListener("popstate", fn);
    };
};

const read = (key: string) => new URLSearchParams(window.location.search).get(key) ?? "a";

export function setVariant(key: string, value: string) {
    const url = new URL(window.location.href);
    if (value === "a") url.searchParams.delete(key);
    else url.searchParams.set(key, value);
    window.history.replaceState(window.history.state, "", url);
    listeners.forEach((l) => l());
}

export function resetVariants(keys: string[]) {
    const url = new URL(window.location.href);
    keys.forEach((k) => url.searchParams.delete(k));
    window.history.replaceState(window.history.state, "", url);
    listeners.forEach((l) => l());
}

export function useVariant(key: string) {
    return useSyncExternalStore(subscribe, () => read(key), () => "a");
}

export const labEnabled = () =>
    import.meta.env.DEV || new URLSearchParams(window.location.search).has("lab");
