/**
 * entry-card.jsx
 * frame around one entry: a heading with its name, move up, move down and delete buttons,
 * and the entry's fields as children.
 */
import { ArrowDown, ArrowUp, Trash2 } from "lucide-react"

// shared look of the small icon buttons
const iconButtonClass = "inline-flex size-11 items-center justify-center rounded-lg bg-soft text-ink hover:bg-hairline disabled:opacity-40"

/**
 * @param {{
 *   name: string,
 *   itemName: string,
 *   isFirst: boolean,
 *   isLast: boolean,
 *   onMoveUp: () => void,
 *   onMoveDown: () => void,
 *   onDelete: () => void,
 *   children: import("react").ReactNode
 * }} props
 */
export default function EntryCard({ name, itemName, isFirst, isLast, onMoveUp, onMoveDown, onDelete, children }) {
    return (
        <div className="flex flex-col gap-5 rounded-xl border border-hairline bg-panel p-5">
            {/* entry heading and buttons */}
            <div className="flex items-center gap-2">
                <h3 className="min-w-0 flex-1 truncate font-semibold">{name}</h3>
                <button
                    type="button"
                    aria-label={`Move ${itemName} ${name} up`}
                    disabled={isFirst}
                    onClick={onMoveUp}
                    className={iconButtonClass}
                >
                    <ArrowUp aria-hidden="true" size={18} />
                </button>
                <button
                    type="button"
                    aria-label={`Move ${itemName} ${name} down`}
                    disabled={isLast}
                    onClick={onMoveDown}
                    className={iconButtonClass}
                >
                    <ArrowDown aria-hidden="true" size={18} />
                </button>
                <button
                    type="button"
                    aria-label={`Delete ${itemName} ${name}`}
                    onClick={onDelete}
                    className={iconButtonClass}
                >
                    <Trash2 aria-hidden="true" size={18} />
                </button>
            </div>
            {/* entry fields */}
            {children}
        </div>
    )
}
