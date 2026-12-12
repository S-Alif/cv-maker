/**
 * contact-parts.jsx
 * contact details with a small icon in front: mail, phone, pin or globe.
 * the icon comes from the label and value (see pickContactIcon). icons are inline svg
 * so they print and scale with the text, and they are hidden from screen readers.
 */

// svg shapes on a 24 by 24 grid, drawn as outlines
const ICON_SHAPES = {
    mail: (
        <>
            <path d="M3 6h18v12H3z" />
            <path d="m3 7 9 6 9-6" />
        </>
    ),
    phone: <path d="M6.5 3h3l1.5 4-2 1.3a11 11 0 0 0 5.7 5.7L16 12l4 1.5v3a2 2 0 0 1-2 2A15 15 0 0 1 4.5 5a2 2 0 0 1 2-2z" />,
    pin: (
        <>
            <path d="M12 21s-7-6.2-7-11a7 7 0 0 1 14 0c0 4.8-7 11-7 11z" />
            <circle
                cx="12"
                cy="10"
                r="2.4"
            />
        </>
    ),
    globe: (
        <>
            <circle
                cx="12"
                cy="12"
                r="9"
            />
            <path d="M3 12h18M12 3c3 3.2 3 14.8 0 18M12 3c-3 3.2-3 14.8 0 18" />
        </>
    )
}

/**
 * which icon fits a contact: email values get mail, phone labels or numbers get phone,
 * place labels get pin, everything else (website, linkedin, github) gets the globe
 * @param {{ label: string, value: string }} contact
 * @returns {"mail" | "phone" | "pin" | "globe"}
 */
export function pickContactIcon(contact) {
    const label = contact.label.trim().toLowerCase()
    if (contact.value.includes("@")) return "mail"
    if (/phone|mobile|tel|whatsapp/.test(label) || /^\+?[\d\s()-]{7,}$/.test(contact.value)) return "phone"
    if (/city|address|location|country|town|place/.test(label)) return "pin"
    return "globe"
}

/**
 * one contact: icon, then the value (a link when it has a safe one)
 * @param {{
 *   contact: { label: string, value: string, href: string },
 *   iconColor: string,
 *   sizeMm?: number
 * }} props
 */
export function ContactItem({ contact, iconColor, sizeMm = 3 }) {
    return (
        <span style={{ display: "inline-flex", alignItems: "flex-start", gap: "1.6mm", overflowWrap: "anywhere" }}>
            {/* icon */}
            <svg
                width={`${sizeMm}mm`}
                height={`${sizeMm}mm`}
                viewBox="0 0 24 24"
                fill="none"
                stroke={iconColor}
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
                style={{ flex: "none", marginTop: "0.5mm" }}
            >
                {ICON_SHAPES[pickContactIcon(contact)]}
            </svg>
            {/* value */}
            {contact.href ? (
                <a
                    href={contact.href}
                    rel="noopener noreferrer"
                    style={{ color: "inherit" }}
                >
                    {contact.value}
                </a>
            ) : (
                <span>{contact.value}</span>
            )}
        </span>
    )
}
