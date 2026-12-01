import { useTranslate } from "../../../translations/Translations";
import type { MouseEventHandler } from "react";

export default function HeaderButton({ className, menu, onClick, children, label }: { className?: string, menu?: boolean, onClick: MouseEventHandler, children: React.ReactNode, label?: string }) {

    const { line } = useTranslate()

    return (
        <button className={`flex items-center justify-center shrink-0 ${menu ? 'cursor-pointer transition-all duration-200 ease-in-out text-action-subtle' : 'h-10 sm:h-11 md:h-12 lg:h-7 xl:h-8 2xl:h-9 font-medium tracking-wider leading-none uppercase border rounded-lg sm:rounded-[9px] md:rounded-[10px] lg:rounded-md xl:rounded-[7px] 2xl:rounded-lg action-default text-action lg:bg-zinc-100/40 lg:dark:bg-zinc-900/40 lg:hover:bg-white/60 lg:dark:hover:bg-zinc-900/60 lg:active:bg-white/90 lg:dark:active:bg-zinc-900/90 border-action lg:border-zinc-400/40 lg:dark:border-zinc-700/40'} ${className}`} aria-label={label && line(label)} onClick={onClick}>
            {children}
        </button>
    )
}