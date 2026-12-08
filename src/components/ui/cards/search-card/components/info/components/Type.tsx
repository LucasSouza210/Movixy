import { LuFilm, LuTv, LuUser, LuCircleDashed } from "react-icons/lu";

export default function Type({ type }: { type: string | undefined }) {

    const getIcon = () => {
        switch (type) {
            case "movie":
                return LuFilm;
            case "tv":
                return LuTv;
            case "person":
                return LuUser;
            default:
                return LuCircleDashed;
        }
    }

    const Icon = getIcon()

    return (
        <span className="size-7 sm:size-7.75 md:size-8.5 lg:size-7 xl:size-7.75 2xl:size-8.5 flex items-center justify-center border border-default rounded-full card-badge">
            <Icon className="size-45/100 text-default" />
        </span>
    )
}