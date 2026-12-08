import { useContext, useEffect } from "react";
import HeaderSearchProvider, { HeaderSearchContexts } from "../../../../contexts/HeaderSearchProvider";
import SearchField from "./components/search-field/SearchField";
import useClickOutside from "../../../../hooks/ui/useClickOutside";
import Dropdown from "./components/dropdown/Dropdown";

function HeaderSearchWrapper() {
    return (
        <HeaderSearchProvider>
            <HeaderSearch />
        </HeaderSearchProvider>
    )
}

function HeaderSearch() {

    const { setSearch, cardClicked, setCardClicked } = useContext(HeaderSearchContexts)!

    const { ref, open, toggle } = useClickOutside()

    useEffect(() => {
        toggle('close')
        setSearch('')
        setCardClicked(false)
    }, [cardClicked])

    return (
        <div className="size-full flex justify-center">
            <div className="w-full lg:w-72 xl:w-86 2xl:w-100 flex flex-col justify-center items-center relative" ref={ref}>
                <SearchField toggle={(option: 'open' | 'close') => toggle(option)} />
                <Dropdown open={open} />
            </div>
        </div>
    )
}

export default HeaderSearchWrapper