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
 *   className?: string,
 *   ...rest - any other button attribute, such as title or aria-label
 *   onClick?: () => void,
 *   children: import("react").ReactNode
 * }} props
 */
export default function Button({ variant = "primary", type = "button", isDisabled = false, className = "", onClick, children, ...rest }) {
    return (
        <button
            {...rest}
            type={type}
            disabled={isDisabled}
            onClick={onClick}
            className={`min-h-11 rounded-lg px-5 disabled:cursor-not-allowed disabled:opacity-50 ${variantClasses[variant]} ${className}`}
        >
            {children}
        </button>
    )
}
