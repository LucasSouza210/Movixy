import type { IconType } from "react-icons";

export default function Badge({ text, icon, rating }: { text: string | number, icon: IconType, rating: boolean }) {

    const Icon = icon

    return (
        <span className="w-fit h-7 sm:h-8.25 md:h-9.5 lg:h-6.5 xl:h-7.5 2xl:h-8.5 flex items-center gap-1 sm:gap-1.25 md:gap-1.5 lg:gap-1 xl:gap-1.25 2xl:gap-1.5 px-2 sm:px-3.25 md:px-3 lg:px-2 xl:px-3 2xl:px-2.5 border rounded-md sm:rounded-[7px] md:rounded-lg lg:rounded-[5px] xl:rounded-md 2xl:rounded-[7px] text-xs sm:text-sm md:text-base lg:text-[10px] xl:text-xs 2xl:text-sm font-medium tracking-wide leading-min bg-default border-default text-default">
            <Icon className={`size-2.5 sm:size-3 md:size-3.5 lg:size-2.25 xl:size-2.75 2xl:size-3.25 ${rating && 'fill-yellow-400'}`} />
            {text}
        </span>
    )
}