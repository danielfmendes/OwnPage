import {useSyncExternalStore} from "react";

/** How many times larger than its design the page is shown: 1, and more on a large screen (html in index.css). */
export const unit = () => (parseFloat(getComputedStyle(document.documentElement).fontSize) || 16) / 16

const subscribe = (onChange: () => void) => {
    window.addEventListener("resize", onChange)
    return () => window.removeEventListener("resize", onChange)
}

/** For charts and other drawings that need pixels: turns a size of the design into the one on this screen. */
export function usePx() {
    const u = useSyncExternalStore(subscribe, unit, () => 1)
    return (size: number) => size * u
}
