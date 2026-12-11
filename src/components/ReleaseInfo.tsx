"use client";
import React, { useState } from "react";
import { IconBrandGithub, IconCheck, IconCopy, IconGitCommit, IconHash } from "@tabler/icons-react";

export interface ReleaseInfoProps {
    version: string
}

const CANARY = /^(\d+\.\d+\.\d+)-canary-(\d+)-([0-9a-f]{7,40})$/;

const chip =
    "inline-flex items-center gap-1.5 rounded-md border border-fd-border bg-fd-card px-2 py-1 " +
    "font-mono text-xs text-fd-muted-foreground";

const ReleaseInfo: React.FC<ReleaseInfoProps> = ({ version }) => {
    const [copied, setCopied] = useState(false);
    const canary = CANARY.exec(version);
    const url = `https://github.com/code0-tech/codezero/releases/tag/${encodeURIComponent(version)}`;

    const copy = async () => {
        await navigator.clipboard.writeText(version);
        setCopied(true);
        setTimeout(() => setCopied(false), 1500);
    };

    return (
        <div className="not-prose -mt-2 mb-6 flex flex-wrap items-center gap-2">
            {canary ? (
                <>
                    <span className="inline-flex items-center rounded-md bg-amber-500/10 px-2 py-1 text-xs font-medium text-amber-600 ring-1 ring-amber-500/30 dark:text-amber-400">
                        Canary
                    </span>
                    <span className={chip} title="Build number">
                        <IconHash size={14} />{canary[2]}
                    </span>
                    <span className={chip} title={`Commit ${canary[3]}`}>
                        <IconGitCommit size={14} />{canary[3].slice(0, 7)}
                    </span>
                </>
            ) : (
                <span className={chip}>{version}</span>
            )}
            <button type="button" onClick={copy} className={`${chip} transition-colors hover:text-fd-foreground`}
                title="Copy the full version, e.g. for the setup wizard">
                {copied ? <IconCheck size={14} /> : <IconCopy size={14} />}
                {copied ? "Copied" : "Copy version"}
            </button>
            <a href={url} target="_blank" rel="noreferrer"
                className={`${chip} font-sans transition-colors hover:text-fd-foreground`}>
                <IconBrandGithub size={14} />Release on GitHub
            </a>
        </div>
    );
};

export default ReleaseInfo;
