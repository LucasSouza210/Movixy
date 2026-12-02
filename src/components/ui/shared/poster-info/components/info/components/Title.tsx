import { useTranslate } from "../../../../../../../translations/Translations"

export default function Title({ title }: { title: string | undefined }) {

    const { line } = useTranslate()

    return (
        <p className="max-w-full lg:max-w-none font-semibold text-base sm:text-lg md:text-xl lg:text-sm xl:text-base 2xl:text-lg leading-6.5 sm:leading-7.5 md:leading-8.5 lg:leading-normal tracking-widest lg:tracking-wider xl:tracking-widest line-clamp-2 text-white">
            {
                title ?? line('unavailableTitle')
            }
        </p>
    )
}