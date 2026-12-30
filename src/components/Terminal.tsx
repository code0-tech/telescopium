"use client";
import React, { useState } from "react";
import { IconCheck, IconCopy } from "@tabler/icons-react";

export interface TerminalProps {
    command: string
    output?: string
    title?: string
    prompt?: string
}

const Terminal: React.FC<TerminalProps> = ({ command, output, title = "Terminal", prompt = "$" }) => {
    const [copied, setCopied] = useState(false);
    const lines = command.replace(/\n+$/, "").split("\n");

    const copy = async () => {
        await navigator.clipboard.writeText(lines.join("\n"));
        setCopied(true);
        setTimeout(() => setCopied(false), 1500);
    };

    return (
        <div className="not-prose my-4 overflow-hidden rounded-xl border border-fd-border bg-neutral-950 text-[13px] shadow-sm">
            <div className="flex items-center gap-2 border-b border-white/10 bg-white/5 px-3 py-2">
                <span className="size-3 rounded-full bg-red-500/80" />
                <span className="size-3 rounded-full bg-yellow-500/80" />
                <span className="size-3 rounded-full bg-green-500/80" />
                <span className="ml-2 flex-1 truncate font-mono text-xs text-neutral-400">{title}</span>
                <button type="button" onClick={copy} aria-label="Copy command"
                    className="inline-flex items-center gap-1 rounded-md px-2 py-0.5 text-xs text-neutral-400 transition-colors hover:bg-white/10 hover:text-neutral-100">
                    {copied ? <IconCheck size={14} /> : <IconCopy size={14} />}
                    {copied ? "Copied" : "Copy"}
                </button>
            </div>
            <pre className="overflow-x-auto p-4 font-mono leading-relaxed">
                {lines.map((line, i) => (
                    <div key={i} className="text-neutral-100">
                        <span className="select-none text-emerald-400">
                            {i > 0 && lines[i - 1].endsWith("\\") ? "> " : `${prompt} `}
                        </span>
                        {line}
                    </div>
                ))}
                {output && <div className="mt-2 whitespace-pre text-neutral-400">{output.replace(/\n+$/, "")}</div>}
            </pre>
        </div>
    );
};

export default Terminal;
