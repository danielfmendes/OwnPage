import { useEffect } from "react"
import { useLocation } from "react-router-dom"

const SITE = "Daniel Freire Mendes"

// Path prefix -> browser tab title of each live demo. /login and /register belong to the
// data warehouse unless the login was opened for the chat.
const TITLES: [prefix: string, title: string][] = [
    ["/dwh", "Data Warehouse"],
    ["/login", "Data Warehouse"],
    ["/register", "Data Warehouse"],
    ["/lisbon-house-prices", "Lisbon House Prices"],
    ["/causality-survey", "Causality Survey"],
    ["/feedback-pulse", "Feedback Pulse"],
    ["/chat", "AI Chatbot"],
    ["/apa-quiz", "APA Mock Exam"],
]

export function DocumentTitle() {
    const { pathname, search } = useLocation()

    useEffect(() => {
        const forChat = pathname === "/login" && new URLSearchParams(search).get("next")?.startsWith("/chat")
        const match = TITLES.find(([prefix]) => pathname === prefix || pathname.startsWith(`${prefix}/`))
        document.title = forChat ? "AI Chatbot" : match?.[1] ?? SITE
    }, [pathname, search])

    return null
}
