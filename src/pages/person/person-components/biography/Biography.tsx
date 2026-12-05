import type { PersonCredit, PersonDetails } from "../../../../types/tmdb"
import PersonInfo from "../perfil/components/info/Info"
import PersonName from "../perfil/components/info/components/Name"
import Title from "./components/Title"
import BioSkeleton from "./components/BioSkeleton"
import Bio from "./components/Bio"

export default function Biography({ person, credits, loading }: { person: PersonDetails | null, credits: PersonCredit[], loading: boolean }) {
    return (
        <div className="w-full flex flex-col lg:gap-2.5 xl:gap-3 2xl:gap-3.5">
            <PersonName name={person?.name} loading={loading} />
            <div className="flex flex-col gap-3 sm:gap-3.5 md:gap-4 lg:gap-2.5 xl:gap-2.75 2xl:gap-3 lg:mt-0.5 xl:mt-0.75 2xl:mt-1">
                <Title />
                {
                    loading ?
                        <BioSkeleton />
                        :
                        <Bio biography={person?.biography} />
                }
            </div>
            <PersonInfo person={person} credits={credits} loading={loading} />
        </div>
    )
}