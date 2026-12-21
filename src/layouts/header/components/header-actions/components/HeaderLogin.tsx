import { Link } from "react-router-dom";
import { useTranslate } from "../../../../../translations/Translations";

export default function HeaderLogin() {

    const { line } = useTranslate()

    return (
        <Link to={'/auth'} className="lg:h-7.5 xl:h-8.5 2xl:h-9.5 shrink-0 hidden lg:flex items-center lg:rounded-md xl:rounded-[7px] 2xl:rounded-lg font-medium lg:text-xs xl:text-[13.5px] 2xl:text-[15px] tracking-wider leading-min lg:px-3 xl:px-3.5 2xl:px-4 action-brand text-action-alternative">
            {
                line('signInLink')
            }
        </Link>
    )
}