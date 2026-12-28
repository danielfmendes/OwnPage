import path from "path"
import tailwindcss from "@tailwindcss/vite"
import react from "@vitejs/plugin-react"
import {defineConfig} from "vite"

// Sizes written in px become rem, so they grow with the page on a large screen (html in index.css).
// Hairlines and the widths in @media stay as they are.
const grow = {
    postcssPlugin: "grow",
    Declaration(d: {value: string}) {
        if (d.value.includes("px")) d.value = d.value.replace(/(?<![\w.#]|\w-)(\d*\.?\d+)px\b/g, (all, n: string) => Number(n) < 4 ? all : `${Number(n) / 16}rem`)
    },
}

// https://vite.dev/config/
export default defineConfig({
    plugins: [react(), tailwindcss()],
    css: {postcss: {plugins: [grow]}},
    resolve: {
        alias: [{find: /^@\//, replacement: `${path.resolve(__dirname, "src")}/`}],
    },
})
