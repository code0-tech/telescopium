import React from "react";
import {IconBarrierBlock} from "@tabler/icons-react";

export interface UnderConstructionProps {
    title?: string
    children?: React.ReactNode
}

const tape: React.CSSProperties = {
    backgroundImage: "repeating-linear-gradient(-45deg, #f59e0b 0 14px, transparent 14px 28px)",
}

const UnderConstruction: React.FC<UnderConstructionProps> = ({title = "Under construction", children}) => (
    <div className="not-prose my-8 overflow-hidden rounded-xl border border-fd-border bg-fd-card">
        <div className="h-2 opacity-70" style={tape}/>
        <div className="flex flex-col items-center gap-3 px-6 py-10 text-center">
            <div className="flex size-14 items-center justify-center rounded-full bg-amber-500/10 text-amber-500 ring-1 ring-amber-500/30">
                <IconBarrierBlock size={28} stroke={1.75}/>
            </div>
            <p className="text-lg font-semibold text-fd-foreground">{title}</p>
            {children ? (
                <div className="max-w-md text-sm text-fd-muted-foreground [&_a]:font-medium [&_a]:text-fd-foreground [&_a]:underline [&_a]:underline-offset-4">
                    {children}
                </div>
            ) : (
                <p className="max-w-md text-sm text-fd-muted-foreground">
                    We&apos;re still writing this page. Check back soon.
                </p>
            )}
        </div>
        <div className="h-2 opacity-70" style={tape}/>
    </div>
)

export default UnderConstruction
