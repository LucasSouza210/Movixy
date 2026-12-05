import type { Profile } from "../../../../../../types/profile"
import EditProfileForm from "./components/form/EditForm"

type EditPerfilModalProps = {
    profile: Profile
    onSaved: (profile: Profile) => void
}

export default function EditPerfilModal({ profile, onSaved }: EditPerfilModalProps) {
    return (
        <div className="w-full sm:w-88 md:w-96 lg:w-64 xl:w-72 2xl:w-80 flex flex-col p-6 sm:p-7 md:p-8 lg:p-5 xl:p-6 2xl:p-7 rounded-[26px] sm:rounded-[28px] md:rounded-[30px] lg:rounded-3xl xl:rounded-[26px] 2xl:rounded-[28px] border bg-default border-default">
            <EditProfileForm profile={profile} onSaved={onSaved} />
        </div>
    )
}