import { Link } from "react-router-dom";
import { FiArrowUpRight } from "react-icons/fi";

export default function PageLink({ id, type }: { id: number | undefined, type: string | undefined }) {
    return (
        <Link to={id ? `/media/${type ?? 'movie'}/${id}` : '#'} className={`size-10 sm:size-11.5 md:size-13 lg:size-7.5 xl:size-8.75 2xl:size-10 flex items-center justify-center rounded-full border-2 backdrop-blur-[2px] ${id ? 'group badge-poster' : 'cursor-not-allowed bg-zinc-700/40 border-zinc-500/40'}`}>
            <FiArrowUpRight className={`size-3/5 text-zinc-400/80 ${id && 'group-hover:text-zinc-300/80'}`} />
        </Link>
    )
}