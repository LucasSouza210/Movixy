import type { Media } from "../../../../../../types/tmdb";
import Trailer from "./components/Trailer";
import Save from "./components/Save";

export default function Actions({ media, mediaType, mobile }: { media: Media | null, mediaType: string | undefined, mobile?: boolean }) {
    return (
        <div className={`flex items-center gap-3 sm:gap-3.25 md:gap-3.5 lg:gap-2 xl:gap-2.5 2xl:gap-3 flex-wrap ${mobile ? 'flex lg:hidden' : 'hidden lg:flex'}`}>
            <Trailer id={media?.id} type={mediaType} />
            <Save media={media} mediaType={mediaType} />
        </div>
    )
}