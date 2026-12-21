import { TbWorld } from "react-icons/tb";
import useClickOutside from "../../../../hooks/ui/useClickOutside.ts";
import LangDropdown from "./components/LangDropdown.tsx";
import useLang from "../../../../hooks/utils/useLang.ts";
import HeaderButton from "../HeaderButton.tsx";

export default function LangButton() {

    const lang = useLang()

    const { ref, open, toggle, close } = useClickOutside()

    return (
        <div ref={ref} className="flex flex-col items-center relative">
            <HeaderButton className="gap-1.25 sm:gap-1.5 md:gap-1.75 lg:gap-0 px-3.5 sm:px-4 md:px-4.5 lg:px-0 text-sm sm:text-base md:text-lgleading-min" label="ariaChangeLanguage" onClick={toggle}>
                <TbWorld className="size-3.5 sm:size-4 md:size-4.5 lg:size-5 xl:size-5.5 2xl:size-6" />
                <span className="lg:hidden">
                    {lang}
                </span>
            </HeaderButton>
            <LangDropdown open={open} close={close} />
        </div>
    )
}