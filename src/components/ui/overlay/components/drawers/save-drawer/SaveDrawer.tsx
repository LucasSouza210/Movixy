import { useContext, useState } from "react";
import { Contexts } from "../../../../../../contexts/ContextsProvider";
import type { SaveTarget } from "../../../../../../types/tmdb";
import DrawerTitle from "../ui/DrawerTitle";
import OptionsList from "./components/options-list/OptionsList";
import Actions from "./components/actions/Actions";

export default function SaveDrawer({ item, onSavedChange }: { item: SaveTarget, onSavedChange?: (saved: boolean) => void }) {
    
    const { userLists } = useContext(Contexts)!

    const [selected, setSelected] = useState<string[]>([])
    const [original, setOriginal] = useState<string[]>([])

    function handleSelectionChange(sel: string[], orig: string[]) {
        setSelected(sel)
        setOriginal(orig)
    }

    return (
        <div className="w-full lg:w-80 xl:w-94 2xl:w-108 flex flex-col items-start gap-5 sm:gap-6 md:gap-7 lg:gap-4 xl:gap-4.5 2xl:gap-5 lg:p-7 xl:p-8 2xl:p-9">
            <DrawerTitle title="myLists" />
            <OptionsList item={item} lists={userLists ?? []} onSelectionChange={handleSelectionChange} />
            <Actions item={item} selected={selected} original={original} onSavedChange={onSavedChange} />
        </div>
    )
}