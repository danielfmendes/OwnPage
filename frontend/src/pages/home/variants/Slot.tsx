// TEMP (variant lab): renders the selected variant of one section.
import { useVariant } from "./lab";
import { SECTIONS } from "./registry";

export function Slot({ k }: { k: string }) {
    const id = useVariant(k);
    const section = SECTIONS.find((s) => s.key === k)!;
    const { C } = section.variants.find((x) => x.id === id) ?? section.variants[0];
    return <C />;
}
