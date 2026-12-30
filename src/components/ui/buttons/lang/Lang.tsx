import useClickOutside from "../../../../hooks/ui/useClickOutside.ts";
import Button from "./components/Button.tsx";
import Dropdown from "./components/dropdown/Dropdown.tsx";

export default function Lang() {

    const { ref, open, toggle, close } = useClickOutside()

    return (
        <div ref={ref} className="flex flex-col items-center relative">
            <Button toggle={toggle} />
            <Dropdown open={open} close={close} />
        </div>
    )
}