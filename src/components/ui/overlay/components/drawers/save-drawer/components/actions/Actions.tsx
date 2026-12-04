import type { SaveTarget } from "../../../../../../../../types/tmdb";
import Close from "./components/Close";
import NewList from "./components/NewList";
import SaveItem from "./components/SaveItem";

export default function SaveDrawerActions({ item, selected, original, onSavedChange }: { item: SaveTarget, selected: string[] | null, original: string[] | null, onSavedChange?: (saved: boolean) => void }) {
    return (
        <div className="w-full flex items-center justify-between pt-5 sm:pt-6 md:pt-7 lg:pt-4 xl:pt-4.5 2xl:pt-5 border-t border-default">
            <Close />
            <div className="flex items-center gap-2.5 sm:gap-3 md:gap-3.5 lg:gap-2.5 xl:gap-2.75 2xl:gap-3">
                <NewList item={item} onSavedChange={onSavedChange} />
                <SaveItem item={item} selected={selected} original={original} onSavedChange={onSavedChange} />
            </div>
        </div>
    )
}