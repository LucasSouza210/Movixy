import { useContext, type ComponentType, type SVGProps } from "react"
import { Contexts } from "../../../../../../../contexts/ContextsProvider"
import type { Lang } from "../../../../../../../types/tmdb"

interface OptionProps {
    option: { lang: Lang, flag: ComponentType<SVGProps<SVGSVGElement>> }
    label: string
    Flag: ComponentType<{ className?: string }>
    close: () => void
}

export default function Option({ option, label, Flag, close }: OptionProps) {

    const { lang, setLang } = useContext(Contexts)!

    const handleClose = () => {
        setTimeout(() => {
            setLang(option.lang)
            close()
        }, 50)
    }

    return (
        <button type="button" aria-pressed={option.lang == lang} className={`h-9 sm:h-10 md:h-11 lg:h-8 xl:h-8.5 2xl:h-9 flex items-center gap-1.5 sm:gap-1.75 md:gap-2 lg:gap-1.5 xl:gap-1.75 2xl:gap-2 px-3 sm:px-3.25 md:px-3.5 lg:px-2.5 xl:px-2.75 2xl:px-3 border rounded-[7px] sm:rounded-lg md:rounded-[9px] lg:rounded-md xl:rounded-[7px] 2xl:rounded-lg transition-all duration-300 ease-in-out cursor-pointer focus-visible:outline-2 focus-visible:outline-solid focus-visible:-outline-offset-1 outline-orange-500 ${option.lang == lang ? 'text-title bg-zinc-100 dark:bg-zinc-800/60 border-default' : 'text-muted hover:bg-zinc-100 dark:hover:bg-zinc-800/60 border-transparent'}`} aria-label={label} onClick={handleClose}>
            <Flag className="h-2.5 sm:h-2.75 md:h-3 lg:h-2 xl:h-2.25 2xl:h-2.5 w-auto" />
            <span className="text-sm sm:text-base md:text-lg lg:text-xs xl:text-[13px] 2xl:text-sm font-semibold tracking-wider uppercase">{option.lang}</span>
        </button>
    )
}