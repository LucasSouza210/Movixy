import Skeleton from "../../../../../../../../components/ui/Skeleton";

export default function GenresSkeleton() {
    return (
        <div className="flex items-center flex-wrap gap-2.5 sm:gap-3 md:gap-3.5 lg:gap-1.75 xl:gap-2.25 2xl:gap-2.75">
            {
                Array.from({ length: 3 }).map((_, index) => (
                    <Skeleton className="h-9 sm:h-10.75 md:h-12.5 lg:h-6.5 xl:h-8 2xl:h-9.5 flex items-center gap-1.5 sm:gap-2 md:gap-2.5 lg:gap-1 xl:gap-1.5 2xl:gap-2 text-xs sm:text-sm md:text-base lg:text-[8px] xl:text-[10px] 2xl:text-xs font-medium tracking-wider leading-min border rounded-lg sm:rounded-[10px] md:rounded-xl lg:rounded-md xl:rounded-[7px] 2xl:rounded-lg px-3 sm:px-3.75 md:px-4.5 lg:px-2 xl:px-2.5 2xl:px-3" key={index}>
                        textForStyle
                    </Skeleton>
                ))
            }
        </div>
    )
}