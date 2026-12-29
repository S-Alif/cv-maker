/**
 * link-button.jsx
 * a router link that looks like a button, for moving between pages.
 */
import { Link } from "react-router"

// class names for each look, same as button.jsx
const variantClasses = {
    primary: "bg-accent text-white font-semibold hover:bg-accent-dark",
    secondary: "border border-edge bg-panel text-ink font-medium hover:bg-soft"
}

/**
 * @param {{
 *   to: string,
 *   variant?: "primary" | "secondary",
 *   className?: string,
 *   children: import("react").ReactNode
 * }} props
 */
export default function LinkButton({ to, variant = "primary", className = "", children }) {
    return (
        <Link
            to={to}
            className={`inline-flex min-h-11 items-center rounded-lg px-5 ${variantClasses[variant]} ${className}`}
        >
            {children}
        </Link>
    )
}
