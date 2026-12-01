import { IoMenu } from "react-icons/io5";
import useOverlay from "../../../../../hooks/ui/useOverlay";
import HeaderButton from "../../../../../components/ui/buttons/HeaderButton";
import MobileMenu from "../../../../../components/ui/overlay/components/mobile-menu/MobileMenu";

export default function MenuButton() {

    const { openOverlay } = useOverlay()

    return (
        <HeaderButton className="lg:hidden" menu label="ariaOpenMenu" onClick={() => openOverlay(<MobileMenu />, { self: true, mobileOnly: true })}>
            <IoMenu className="size-7 sm:size-7.5 md:size-8" />
        </HeaderButton>
    )
}