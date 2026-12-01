import LangButton from "../../../../../buttons/lang-button/LangButton";
import ModeButton from "../../../../../buttons/ModeButton";

export default function Options() {
    return (
        <div className="flex items-center gap-2.5 sm:gap-3 md:gap-3.5">
            <LangButton />
            <ModeButton />
        </div>
    )
}