import { useEffect, useState } from "react"
import type { SaveTarget, UserList } from "../../../../../../../../types/tmdb"
import { getListsContainingItem } from "../../../../../../../../services/lists-services/listsServices"
import ChoiceCard from "../../../../../../cards/choice-card/ChoiceCard"
import ChoiceCardSkeleton from "../../../../../../cards/choice-card/ChoiceCardSkeleton"
import LimitedGridScroll from "../../../../../../scrolls/LimitedRowsScroll"

const gapPerBreakpoint = [4, 4.5, 5, 3, 3.5, 4]
const rowsPerView = [2, 2, 2, 2]
const columnsPerView = [1]

export default function OptionsList({ item, lists, onSelectionChange }: { item: SaveTarget, lists: UserList[], onSelectionChange: (selected: string[], original: string[]) => void }) {

    const [selected, setSelected] = useState<string[] | null>(null)
    const [original, setOriginal] = useState<string[] | null>(null)

    const loading = selected === null

    const toggle = (listId: string) => {
        setSelected((prev) => {
            const current = prev ?? []
            return current.includes(listId) ? current.filter((id) => id !== listId) : [...current, listId]
        })
    }

    useEffect(() => {
        if (!item.type) {
            setSelected([])
            setOriginal([])
            return
        }

        let active = true

        setSelected(null)
        setOriginal(null)

        getListsContainingItem(item.id, item.type)
            .then(result => {
                if (!active) return
                setSelected(result)
                setOriginal(result)
            })
            .catch(error => {
                if (!active) return
                console.error(error)
                setSelected([])
                setOriginal([])
            })

        return () => {
            active = false
        }
    }, [item.id, item.type])

    useEffect(() => {
        if (selected === null || original === null) return
        onSelectionChange(selected, original)
    }, [selected, original, onSelectionChange])

    return (
        <LimitedGridScroll className="w-full lg:mt-0.5 xl:mt-0.75 2xl:mt-1" rowsPerView={rowsPerView} columnsPerView={columnsPerView} gapPerBreakpoint={gapPerBreakpoint}>
            {
                loading ?
                    Array.from({ length: 3 }).map((_, index) => <ChoiceCardSkeleton key={index} />)
                    :
                    lists.map((list) => (
                        <ChoiceCard list={list} selected={(selected ?? []).includes(list.id)} onToggle={() => toggle(list.id)} key={list.id} />
                    ))
            }
        </LimitedGridScroll>
    )
}