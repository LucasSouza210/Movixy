import { useTranslate } from "../../../translations/Translations";
import type { MouseEventHandler } from "react";

export default function HeaderButton({ className, menu, onClick, children, label }: { className?: string, menu?: boolean, onClick: MouseEventHandler, children: React.ReactNode, label?: string }) {

    const { line } = useTranslate()

    return (
        <button className={`flex items-center justify-center shrink-0 ${menu ? 'cursor-pointer transition-all duration-200 ease-in-out text-action-subtle' : 'h-10 sm:h-11 md:h-12 lg:h-fit font-medium tracking-wider leading-none uppercase border lg:border-none rounded-lg sm:rounded-[9px] md:rounded-[10px] lg:rounded-none action-default border-action text-action lg:bg-transparent lg:hover:bg-transparent lg:active:bg-transparent lg:text-action-subtle'} ${className}`} aria-label={label && line(label)} onClick={onClick}>
            {children}
        </button>
    )
}