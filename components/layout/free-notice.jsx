/**
 * free-notice.jsx
 * the hard coded "this tool is free" message with a link to the github repo.
 * it is placed in the footer of both layouts and has no setting to turn it off.
 * text and urls live in lib/constants/SITE.js.
 */
import { SITE } from "../../lib/constants/SITE.js"

/**
 * renders the notice. while SITE.githubUrl is empty the link label is plain text,
 * so there is never a dead link.
 */
export default function FreeNotice() {
    return (
        <p className="text-sm">
            {/* notice text */}
            {SITE.noticeText}{" "}
            {/* repo link, or plain label while the url is not set */}
            {SITE.githubUrl ? (
                <a
                    href={SITE.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-semibold text-accent underline"
                >
                    {SITE.noticeLinkLabel}
                </a>
            ) : (
                <span className="font-semibold">{SITE.noticeLinkLabel}</span>
            )}
        </p>
    )
}
