import type { SearchContent } from "../../../../../../types/tmdb";
import Meta from "./components/Meta";
import Type from "./components/Type";

export default function Info({ content }: { content: SearchContent, }) {
    return (
        <div className="flex items-center gap-2 sm:gap-2.25 md:gap-2.5 lg:gap-2 xl:gap-2.25 2xl:gap-2.5 absolute bottom-0 right-0">
            <Meta content={content} />
            <Type type={content?.media_type} />
        </div>
    )
}