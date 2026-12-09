/**
 * use-element-size.js
 * hook that returns the current size in pixels of an element and updates when it resizes.
 * css transforms do not change the measured size, so a scaled element reports its full size.
 */
import { useEffect, useState } from "react"

/**
 * @param {import("react").RefObject<HTMLElement>} elementRef
 * @returns {{ width: number, height: number }} zero before the first measurement
 */
export function useElementSize(elementRef) {
    const [size, setSize] = useState({
        width: 0,
        height: 0
    })

    useEffect(() => {
        const element = elementRef.current
        if (!element) return
        const observer = new ResizeObserver(([entry]) =>
            setSize({
                width: entry.contentRect.width,
                height: entry.contentRect.height
            })
        )
        observer.observe(element)
        return () => observer.disconnect()
    }, [elementRef])

    return size
}
