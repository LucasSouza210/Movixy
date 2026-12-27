import Copyright from "./components/Copyright";
import TmdbCredtis from "./components/tmdb-credits/TmdbCredits";

export default function Footer() {
    return (
        <div className="w-full flex justify-center border-t px-8 sm:px-0 py-6 sm:py-6.5 md:py-7 lg:py-4 xl:py-5 2xl:py-6 backdrop-blur-md bg-layout border-default">
            <div className="w-full sm:max-w-96 md:max-w-md lg:max-w-156 xl:max-w-3xl 2xl:max-w-4xl flex flex-col items-center gap-6 sm:gap-6.5 md:gap-7 lg:gap-4 xl:gap-5 2xl:gap-6">
                <TmdbCredtis />
                <Copyright />
            </div>
        </div>
    )
}