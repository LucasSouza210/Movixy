import { TbWorld } from "react-icons/tb";
import useLang from "../../../../../hooks/utils/useLang";
import HeaderButton from "../../HeaderButton";

export default function Button({ toggle }: { toggle: () => void }) {

    const lang = useLang()

    return (
        <HeaderButton className="gap-1.25 sm:gap-1.5 md:gap-1.75 lg:gap-0 px-3.5 sm:px-4 md:px-4.5 lg:px-0 text-sm sm:text-base md:text-lgleading-min" label="ariaChangeLanguage" onClick={toggle}>
            <TbWorld className="size-3.5 sm:size-4 md:size-4.5 lg:size-5 xl:size-5.5 2xl:size-6" />
            <span className="lg:hidden">
                {lang}
            </span>
        </HeaderButton>
    )
}