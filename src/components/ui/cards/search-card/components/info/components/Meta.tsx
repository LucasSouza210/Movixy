import { useEffect, useState } from "react";
import { getPersonDetails } from "../../../../../../../services/tmdb/person";
import type { SearchContent } from "../../../../../../../types/tmdb";
import { FaStar } from "react-icons/fa";
import { LuClapperboard } from "react-icons/lu";
import formatRate from "../../../../../../../utils/formatters/formatRate";
import useLang from "../../../../../../../hooks/utils/useLang";
import filterCredits from "../../../../../../../utils/tmdb/filterCredits";

export default function Meta({ content }: { content: SearchContent }) {

    const lang = useLang()

    const [rate, setRate] = useState<number | null>(null)
    const [projectsCount, setProjectsCount] = useState<number | null>(null)

    const isPerson = content.media_type === "person"

    useEffect(() => {
        let ignore = false

        async function load() {
            if (content.media_type !== "person") {
                setRate(content.vote_average ?? null)
                return
            }

            try {
                const person = await getPersonDetails(String(content.id), lang)
                const list = filterCredits([
                    ...person.combined_credits.cast,
                    ...person.combined_credits.crew
                ])

                if (!ignore) setProjectsCount(list.length)
            }
            catch (error) {
                console.error("Failed to fetch person details:", error)
                if (!ignore) setProjectsCount(null)
            }
        }

        load()

        return () => {
            ignore = true
        }
    }, [content, lang])

    const Icon = isPerson ? LuClapperboard : FaStar

    const text = isPerson ? (projectsCount ?? 'N/A') : (rate ? formatRate(rate) : 'N/A')

    return (
        <span className="h-6 sm:h-6.75 md:h-7.5 lg:h-6 xl:h-6.75 2xl:h-7.5 flex items-center justify-center gap-1 sm:gap-1.25 md:gap-1.5 lg:gap-1 xl:gap-1.25 2xl:gap-1.5 px-1.75 sm:px-2 md:px-2.25 lg:px-1.75 xl:px-2 2xl:px-2.25 border rounded-[5px] sm:rounded-md md:rounded-[7px] lg:rounded-[5px] xl:rounded-md 2xl:rounded-[7px] text-[10px] sm:text-[11px] md:text-xs lg:text-[10px] xl:text-[11px] 2xl:text-xs leading-min card-badge border-default text-default">
            <Icon className={`size-2 sm:size-2.25 md:size-2.5 lg:size-2 xl:size-2.25 2xl:size-2.5 ${isPerson ? '' : 'fill-yellow-400'}`} />
            {text}
        </span>
    )
}