import { useTranslate } from "../../../../translations/Translations"

export default function Title({ title }: { title: string | undefined }) {

    const { line } = useTranslate()

    return (
        <p className="font-medium text-lg sm:text-[21px] md:text-2xl lg:text-sm xl:text-base 2xl:text-lg tracking-wider leading-none text-title">
            {line(title ?? 'notInformed')}
        </p>
    )
}