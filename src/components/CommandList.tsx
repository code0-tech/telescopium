"use client";
import React, { useState } from "react";
import { IconCheck, IconCopy } from "@tabler/icons-react";
import Badge, { type BadgeVariant } from "@/src/components/Badge";

export interface CommandProps {
    name: string
    badges?: BadgeVariant[]
    children?: React.ReactNode
}

export const Command: React.FC<CommandProps> = ({ name, badges = [], children }) => {
    const [copied, setCopied] = useState(false);

    const copy = async () => {
        await navigator.clipboard.writeText(name);
        setCopied(true);
        setTimeout(() => setCopied(false), 1500);
    };

    return (
        <div className="group flex flex-col gap-1.5 px-4 py-3 sm:flex-row sm:items-start sm:gap-4">
            <div className="flex min-w-0 items-center gap-2 sm:w-2/5 sm:shrink-0">
                <code className="truncate font-mono text-[13px] text-fd-foreground">{name}</code>
                <button type="button" onClick={copy} aria-label={`Copy ${name}`}
                    className="shrink-0 rounded p-1 text-fd-muted-foreground opacity-60 transition hover:bg-fd-accent hover:text-fd-foreground group-hover:opacity-100">
                    {copied ? <IconCheck size={14} /> : <IconCopy size={14} />}
                </button>
            </div>
            <div className="flex-1 text-sm text-fd-muted-foreground [&_code]:rounded [&_code]:bg-fd-muted [&_code]:px-1 [&_code]:text-xs [&_p]:m-0">
                {badges.map((b) => <Badge key={b} variant={b} />)}
                {badges.length > 0 && " "}
                {children}
            </div>
        </div>
    );
};

export const CommandList: React.FC<{ children: React.ReactNode }> = ({ children }) => (
    <div className="not-prose my-6 divide-y divide-fd-border overflow-hidden rounded-xl border border-fd-border bg-fd-card">
        {children}
    </div>
);

export default CommandList;
