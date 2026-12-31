/**
 * section-menu.jsx
 * the section menu of the profile page. on wide screens it is a fixed column beside the form,
 * on phones it is a "Sections" bar that sticks to the top and opens a list over the form, closing again when an item is picked.
 * each item shows a completion dot and how many entries the section has.
 */

import { useRef } from "react"

/**
 * the list of menu buttons, shared by the column and the drawer
 * @param {{
 *   items: { id: string, title: string, label: string, isFilled: boolean }[],
 *   activeId: string,
 *   onPick: (id: string) => void,
 *   onAdd: () => void
 * }} props
 */
function MenuItems({ items, activeId, onPick, onAdd }) {
    return (
        <ul className="m-0 flex list-none flex-col gap-1 p-0">
            {items.map((item) => {
                const isActive = item.id === activeId
                return (
                    <li key={item.id}>
                        <button
                            type="button"
                            aria-current={isActive ? "true" : undefined}
                            onClick={() => onPick(item.id)}
                            className={`flex min-h-11 w-full items-center gap-3 rounded-lg px-3 text-left ${isActive ? "bg-accent font-semibold text-white" : "hover:bg-soft"}`}
                        >
                            <span
                                aria-hidden="true"
                                className={`size-2 shrink-0 rounded-full border-2 ${isActive ? "border-white" : "border-accent"} ${item.isFilled ? (isActive ? "bg-white" : "bg-accent") : ""}`}
                            />
                            <span className="flex-1">{item.title}</span>
                            <span className="text-sm">{item.label}</span>
                        </button>
                    </li>
                )
            })}
            <li>
                <button
                    type="button"
                    onClick={onAdd}
                    className="mt-3 min-h-11 w-full rounded-lg border border-dashed border-edge px-3 font-semibold text-accent hover:bg-soft"
                >
                    Add section
                </button>
            </li>
        </ul>
    )
}

/**
 * @param {{
 *   items: { id: string, title: string, label: string, isFilled: boolean }[],
 *   activeId: string,
 *   onPick: (id: string) => void,
 *   onAdd: () => void
 * }} props
 */
export default function SectionMenu({ items, activeId, onPick, onAdd }) {
    const drawerRef = useRef(null)

    // the phone drawer closes after a choice so the section it scrolled to is visible
    const closeDrawer = () => {
        if (drawerRef.current) drawerRef.current.open = false
    }
    const filledCount = items.filter((item) => item.isFilled).length
    const progress = `${filledCount} of ${items.length} sections filled`
    return (
        <nav aria-label="Profile sections" className="sticky top-2 z-20 md:top-4 md:w-64 md:shrink-0 md:self-start xl:w-72">
            {/* drawer on phones */}
            <details
                ref={drawerRef}
                className="relative rounded-xl border border-hairline bg-panel md:hidden"
            >
                <summary className="flex min-h-12 cursor-pointer items-center px-4 font-medium">Sections, {progress}</summary>
                <div className="absolute inset-x-0 top-full mt-1 max-h-[60dvh] overflow-y-auto rounded-xl border border-hairline bg-panel p-2 shadow-lg">
                    <MenuItems
                        items={items}
                        activeId={activeId}
                        onPick={(id) => {
                            closeDrawer()
                            onPick(id)
                        }}
                        onAdd={() => {
                            closeDrawer()
                            onAdd()
                        }}
                    />
                </div>
            </details>
            {/* fixed column on wide screens */}
            <div className="hidden rounded-xl border border-hairline bg-panel p-3 md:block md:max-h-[calc(100dvh-2rem)] md:overflow-y-auto">
                <p className="px-3 pb-2 text-ink-3">{progress}</p>
                <MenuItems
                    items={items}
                    activeId={activeId}
                    onPick={onPick}
                    onAdd={onAdd}
                />
            </div>
        </nav>
    )
}
