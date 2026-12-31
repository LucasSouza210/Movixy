import useUserRating, { type RatingTarget } from "../../../../hooks/data/useUserRating"
import Info from "./components/info/Info"
import RemoveRating from "../../buttons/RemoveRating"
import Slider from "./components/Slider"
import RatingBadge from "./components/Badge"

type RatingPanelTheme = "card" | "overlay"

type RatingPanelProps = {
    target: RatingTarget
    theme?: RatingPanelTheme
}

type ThemeClassNames = {
    container: string
    row: string
    slider: string
    badge: string
    title: string
    description: string
}

const themes: Record<RatingPanelTheme, ThemeClassNames> = {
    card: {
        container: "w-full flex flex-col gap-4 sm:gap-4.5 md:gap-5 lg:gap-3 xl:gap-3.75 2xl:gap-4.5 lg:col-span-3 relative border rounded-[20px] sm:rounded-[22px] md:rounded-3xl lg:rounded-[14px] xl:rounded-[17px] 2xl:rounded-[20px] p-6 sm:p-7 md:p-8 lg:p-5 xl:p-6 2xl:p-7 bg-default border-default",
        row: "justify-between",
        slider: "",
        badge: "",
        title: "",
        description: ""
    },
    overlay: {
        container: "w-full flex flex-col justify-center p-6 sm:p-7 md:p-8 lg:p-0 gap-4 sm:gap-4.5 md:gap-5 lg:gap-3 xl:gap-4.5 2xl:gap-5 relative border-t lg:border-none shrink-0 bg-transparent border-default",
        row: "",
        slider: "lg:w-3/5 lg:bg-zinc-900/50 lg:border-zinc-700/60",
        badge: "lg:bg-zinc-900/50 lg:border-zinc-700/60 lg:text-zinc-300",
        title: "lg:text-white",
        description: "lg:text-zinc-300"
    }
}

export default function RatingPanel({ target, theme = "card" }: RatingPanelProps) {

    const { draft, setDraft, hasRating, commit, canRate, requireRateLogin } = useUserRating(target)

    const styles = themes[theme]

    const removeProps = {
        mediaId: target.id,
        mediaType: target.mediaType,
        episode: target.season !== undefined && target.episode !== undefined ? { season: target.season, number: target.episode } : undefined
    }

    return (
        <div className={styles.container}>
            {
                canRate && theme === "card" &&
                <RemoveRating {...removeProps} defaultStyle />
            }
            <Info titleClassName={styles.title} subtitleClassName={styles.description} />
            <div className={`w-full flex items-center gap-4 sm:gap-5 md:gap-6 lg:gap-4 xl:gap-5 2xl:gap-6 ${styles.row}`}>
                <Slider draft={draft} onDraftChange={setDraft} onCommit={commit} onBegin={requireRateLogin} className={styles.slider} />
                <div className="flex items-center lg:gap-2 xl:gap-2.5 2xl:gap-3">
                    <RatingBadge rating={hasRating ? draft : null} className={styles.badge} />
                    {
                        canRate && theme === "overlay" &&
                        <RemoveRating {...removeProps} />
                    }
                </div>
            </div>
            {
                canRate && theme === "overlay" &&
                <RemoveRating {...removeProps} mobile />
            }
        </div>
    )
}