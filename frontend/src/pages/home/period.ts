export function formatPeriod(period: string) {
    const [start, end] = period.split(/\s*-\s*/);
    return { start, end };
}

// An entry is current when its end date is still ahead (e.g. the MSc until 02/2027).
export function isCurrent(end: string) {
    const [m, y] = end.split("/").map(Number);
    if (!m || !y) return false;
    const now = new Date();
    return y > now.getFullYear() || (y === now.getFullYear() && m >= now.getMonth() + 1);
}
