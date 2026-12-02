import type { Media } from "../../../../types/tmdb"
import Skeleton from "../../Skeleton"
import Backdrop from "./components/Backdrop"
import Info from "./components/info/Info"

export default function WeeklyCard({ media }: { media: Media | null }) {

    if (!media) {
        return (
            <Skeleton className="w-full aspect-2/3 lg:aspect-video rounded-4xl sm:rounded-[37px] md:rounded-[42px] lg:rounded-3xl xl:rounded-[30px] 2xl:rounded-[36px] border border-transparent" />
        )
    }
    else {
        return (
            <div className="w-full aspect-2/3 lg:aspect-video flex rounded-4xl sm:rounded-[37px] md:rounded-[42px] lg:rounded-3xl xl:rounded-[30px] 2xl:rounded-[36px] overflow-hidden border border-default relative">
                <Backdrop poster={media?.poster_path} backdrop={media?.backdrop_path} title={media?.title} />
                <Info media={media} />
            </div>
        )
    }
}