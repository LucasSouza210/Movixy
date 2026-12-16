import type { Genre } from "../../../../../../../../types/tmdb";
import { genres as genresList } from "../../../../../../../../utils/constants";
import Badge from "./components/Badge";
import GenresSkeleton from "./GenresSkeleton";

export default function Genres({ genres, loading }: { genres: Genre[] | undefined, loading: boolean }) {

    const getIcon = (id: number) => {
        return genresList.find(i => i.value == id)?.icon ?? null
    }

    return (
        loading ? <GenresSkeleton />
            :
            <div className="flex items-center flex-wrap gap-2.5 sm:gap-3 md:gap-3.5 lg:gap-1.75 xl:gap-2.25 2xl:gap-2.75">
                {
                    genres?.slice(0, 3).map((i, index) => (
                        <Badge genre={i} icon={getIcon(i.id)} key={index} />
                    ))
                }
            </div>
    )
}