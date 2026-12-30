import Lang from "../../../../../buttons/lang/Lang";
import ModeButton from "../../../../../buttons/ModeButton";

export default function Options() {
    return (
        <div className="flex items-center gap-2.5 sm:gap-3 md:gap-3.5">
            <Lang />
            <ModeButton />
        </div>
    )
}