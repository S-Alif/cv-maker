/**
 * button.jsx
 * shared button with the two looks from the design: primary (filled) and secondary (outlined).
 * always at least 44px tall so it is easy to hit on touch screens.
 */

// class names for each look
const variantClasses = {
    primary: "bg-accent text-white font-semibold hover:bg-accent-dark",
    secondary: "border border-edge bg-panel text-ink font-medium hover:bg-soft"
}

/**
 * @param {{
 *   variant?: "primary" | "secondary",
 *   type?: "button" | "submit",
 *   isDisabled?: boolean,
 *   onClick?: () => void,
 *   children: import("react").ReactNode
 * }} props
 */
export default function Button({ variant = "primary", type = "button", isDisabled = false, onClick, children }) {
    return (
        <button
            type={type}
            disabled={isDisabled}
            onClick={onClick}
            className={`min-h-11 rounded-lg px-5 disabled:cursor-not-allowed disabled:opacity-50 ${variantClasses[variant]}`}
        >
            {children}
        </button>
    )
}
