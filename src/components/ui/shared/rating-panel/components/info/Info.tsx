import Title from "./components/Title";
import Subtitle from "./components/Subtitle";

type InfoProps = {
    titleClassName?: string
    subtitleClassName?: string
}

export default function Info({ titleClassName, subtitleClassName }: InfoProps) {
    return (
        <div className="flex flex-col gap-1.5 sm:gap-1.75 md:gap-2 lg:gap-1.5 xl:gap-1.75 2xl:gap-2">
            <Title className={titleClassName} />
            <Subtitle className={subtitleClassName} />
        </div>
    )
}