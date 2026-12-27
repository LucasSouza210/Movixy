import DataSource from "./components/data-source/DataSource";
import TmdbDescription from "./components/TmdbDescription";
import TmdbLink from "./components/TmdbLink";

export default function TmdbCredtis() {
    return (
        <div className="flex flex-col gap-4 sm:gap-4.5 md:gap-5 lg:gap-3 xl:gap-3.5 2xl:gap-4 pb-5 sm:pb-5.5 md:pb-6 lg:pb-3.5 xl:pb-4.5 2xl:pb-5.5 border-b border-zinc-300/50 dark:border-zinc-700/50">
            <DataSource />
            <TmdbDescription />
            <TmdbLink />
        </div>
    )
}