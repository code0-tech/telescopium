import React from "react";
import { IconRoute } from "@tabler/icons-react";

export interface NextStepsProps {
    title?: string
    children: React.ReactNode
}

const NextSteps: React.FC<NextStepsProps> = ({ title = "What are my next steps?", children }) => (
    <div className="not-prose my-8 flex gap-4 rounded-xl border border-fd-primary/30 bg-fd-primary/5 p-5">
        <div className="flex size-10 shrink-0 items-center justify-center rounded-full bg-fd-primary/10 text-fd-primary ring-1 ring-fd-primary/30">
            <IconRoute size={20} stroke={1.75} />
        </div>
        <div className="min-w-0 flex-1">
            <p className="mb-1 font-semibold text-fd-foreground">{title}</p>
            <div className="text-sm leading-relaxed text-fd-muted-foreground [&_p]:my-1 [&_a]:font-medium [&_a]:text-fd-primary [&_a]:underline [&_a]:decoration-fd-primary/40 [&_a]:underline-offset-4 [&_a:hover]:decoration-fd-primary">
                {children}
            </div>
        </div>
    </div>
);

export default NextSteps;
