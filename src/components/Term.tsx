import React, {useId} from "react";
import Link from "next/link";

const terms: Record<string, string> = {
    workspace: "A place for a team to work together. It holds projects, members, roles and runtimes. Every account also has a personal workspace that only belongs to you.",
    project: "Groups the flows, modules and runtimes for one purpose inside a workspace.",
    flow: "An automation you build visually. It starts with a trigger and then runs the nodes connected to it.",
    trigger: "What starts a flow, for example a Webhook (an HTTP request) or a schedule.",
    node: "One step in a flow: a function with parameters, connected to the next step.",
    execution: "One run of a flow. You can inspect what each node received and returned.",
    runtime: "The engine that executes your flows. A project uses one or more runtimes.",
    action: "An add-on for the runtime that connects flows to other services, for example the built-in REST and cron actions.",
    member: "A user who belongs to a workspace.",
    role: "A set of permissions. Members get roles, and roles decide what they may do in the workspace.",
};

export interface TermProps {
    name: string
    children?: React.ReactNode
}

const Term: React.FC<TermProps> = ({name, children}) => {
    const id = useId();
    const key = name.toLowerCase();
    const definition = terms[key];
    const label = children ?? name;
    if (!definition) return <>{label}</>;

    return (
        <span className="group/term relative inline-block">
            <span tabIndex={0} aria-describedby={id}
                  className="cursor-help underline decoration-fd-muted-foreground decoration-dotted underline-offset-4 outline-none focus-visible:rounded focus-visible:ring-2 focus-visible:ring-fd-ring">
                {label}
            </span>
            <span id={id} role="tooltip"
                  className="not-prose invisible absolute bottom-full left-1/2 z-50 mb-2 w-72 -translate-x-1/2 translate-y-1 rounded-lg border border-fd-border bg-fd-popover p-3 text-left text-sm font-normal leading-relaxed text-fd-popover-foreground opacity-0 shadow-lg transition group-hover/term:visible group-hover/term:translate-y-0 group-hover/term:opacity-100 group-focus-within/term:visible group-focus-within/term:translate-y-0 group-focus-within/term:opacity-100">
                <span className="mb-1 block font-semibold capitalize">{key}</span>
                <span className="block text-fd-muted-foreground">{definition}</span>
                <Link href="/general/concepts/#what-you-work-with" className="mt-2 block text-xs font-medium text-fd-primary hover:underline">
                    All terms in Concepts →
                </Link>
            </span>
        </span>
    );
};

export default Term;
