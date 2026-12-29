/**
 * level-picker.jsx
 * four dots to pick a skill level from 1 to 4. clicking the filled dot that
 * is the current level clears it, which means "no level".
 * the same four step meter is drawn by the CV templates (components/templates/skill-parts.jsx).
 */

// words read out for each level, index 0 is "no level"
const LEVEL_NAMES = ["No level", "Beginner", "Intermediate", "Advanced", "Expert"]

/**
 * @param {{
 *   level: number,
 *   onChange: (level: number) => void
 * }} props - level is 0 to 4
 */
export default function LevelPicker({ level, onChange }) {
    return (
        <div>
            {/* label and the chosen level in words */}
            <p className="m-0 mb-1 font-medium">
                Level <span className="font-normal text-ink-3">(optional)</span>
            </p>
            <div
                role="group"
                aria-label="Skill level"
                className="flex items-center gap-1"
            >
                {/* four dots */}
                {[1, 2, 3, 4].map((step) => (
                    <button
                        key={step}
                        type="button"
                        aria-label={LEVEL_NAMES[step]}
                        aria-pressed={step <= level}
                        title={LEVEL_NAMES[step]}
                        onClick={() => onChange(step === level ? 0 : step)}
                        className="grid size-11 cursor-pointer place-items-center rounded-full border-0 bg-transparent p-0"
                    >
                        <span className={`size-4 rounded-full border-2 border-accent ${step <= level ? "bg-accent" : "bg-transparent"}`} />
                    </button>
                ))}
                <span className="ml-2 text-ink-3">{LEVEL_NAMES[level]}</span>
            </div>
        </div>
    )
}
