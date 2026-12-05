import Skeleton from "../../../../../../components/ui/Skeleton";

export default function MetaSkeleton({ mobile }: { mobile?: boolean }) {
    return (
        <div className={`items-center gap-2 sm:gap-2.5 md:gap-3 lg:gap-2 xl:gap-2.25 2xl:gap-2.5 flex-wrap ${mobile ? 'flex lg:hidden' : 'hidden lg:flex'}`}>
            <Skeleton className="size-8.5 sm:size-10 md:size-11.5 lg:size-7.5 xl:size-8.75 2xl:size-10 rounded-full border border-transparent" />
            <Skeleton className="h-7 sm:h-8.25 md:h-9.5 lg:h-6.5 xl:h-7.5 2xl:h-8.5 aspect-video rounded-md sm:rounded-[7px] md:rounded-lg lg:rounded-[5px] xl:rounded-md 2xl:rounded-[7px] border border-transparent" />
            <Skeleton className="h-7 sm:h-8.25 md:h-9.5 lg:h-6.5 xl:h-7.5 2xl:h-8.5 aspect-video rounded-md sm:rounded-[7px] md:rounded-lg lg:rounded-[5px] xl:rounded-md 2xl:rounded-[7px] border border-transparent" />
        </div>
    )
}