import type { PersonCredit } from "../../../../types/tmdb"
import Title from "./components/Title"
import Credits from "./components/Credits"

export default function KnownFor({ credits, loading }: { credits: PersonCredit[], loading: boolean }) {
    return (
        <div className="w-full flex flex-col gap-5.5 sm:gap-6 md:gap-6.5 lg:gap-4 xl:gap-5 2xl:gap-6">
            <Title />
            <Credits credits={credits} loading={loading} />
        </div>
    )
}