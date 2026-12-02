import PageLink from "./links/PageLink";
import TrailerLink from "./links/TrailerLink";

export default function Links({ id, type }: { id: number | undefined, type: string | undefined }) {
    return (
        <div className="flex items-center gap-3.5 sm:gap-4 md:gap-4.5 lg:gap-3 xl:gap-3.5 2xl:gap-4">
            <TrailerLink id={id} type={type} />
            <PageLink id={id} type={type} />
        </div>
    )
}