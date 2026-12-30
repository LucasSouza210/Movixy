import { AnimatePresence, motion } from "framer-motion"
import { langOptions } from "../../../../../../utils/constants"
import Option from "./components/Option"

export default function Dropdown({ open, close }: { open: boolean, close: () => void }) {
    return (
        <AnimatePresence>
            {
                open &&
                <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} transition={{ duration: 0.1 }} className={`min-w-max border rounded-xl sm:rounded-[14px] md:rounded-2xl lg:rounded-xl xl:rounded-[14px] 2xl:rounded-2xl absolute z-40 top-12 sm:top-13.5 md:top-15 lg:top-8.5 xl:top-9.75 2xl:top-11 overflow-hidden bg-default border-default`}>
                    <div className="w-full flex flex-col gap-2 sm:gap-2.25 md:gap-2.5 lg:gap-1.5 xl:gap-1.75 2xl:gap-2 p-2.5 sm:p-2.75 md:p-3 lg:p-2 xl:p-2.25 2xl:p-2.5 bg-default lg:bg-white/90 lg:dark:bg-zinc-950/50">
                        {
                            langOptions.map((i) => {

                                const Flag = i.flag

                                return (
                                    <Option option={i} label={i.label} Flag={Flag} close={close} key={i.lang} />
                                )
                            })
                        }
                    </div>
                </motion.div>
            }
        </AnimatePresence>
    )
}