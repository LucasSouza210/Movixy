import { useAuth } from "../../../../hooks/auth/useAuth";
import HeaderNav from "../HeaderNav";
import HeaderSearchWrapper from "../header-search/HeaderSearch";
import LangButton from "../../../../components/ui/buttons/lang-button/LangButton";
import ModeButton from "../../../../components/ui/buttons/ModeButton";
import Avatar from "./components/Avatar";
import HeaderLogin from "./components/HeaderLogin";
import MenuButton from "./components/MenuButton";

export default function HeaderActions() {

    const { session } = useAuth()

    return (
        <div className="w-full h-full flex items-center justify-end lg:justify-between gap-4 sm:gap-4.5 md:gap-5 lg:gap-6">
            <HeaderNav />
            <HeaderSearchWrapper />
            <div className="lg:h-full hidden lg:flex items-center lg:gap-4 xl:gap-4.5 2xl:gap-5">
                <div className="lg:h-fit flex items-center lg:gap-2 xl:gap-2.25 2xl:gap-2.5">
                    <LangButton />
                    <ModeButton />
                </div>
                {
                    session ?
                        <Avatar />
                        :
                        <HeaderLogin />
                }
            </div>
            <MenuButton />
        </div>
    )
}