import React from "react";
import { IconBrandGithub, IconBox, IconCode, IconTag } from "@tabler/icons-react";

export interface ComponentCardProps {
    name: string
    role: string
    repo: string
    language?: string
    version?: string
    children?: React.ReactNode
}

const meta = "inline-flex items-center gap-1 rounded-md border border-fd-border px-2 py-0.5 text-xs text-fd-muted-foreground";

const ComponentCard: React.FC<ComponentCardProps> = ({ name, role, repo, language, version, children }) => (
    <div className="not-prose my-6 rounded-xl border border-fd-border bg-fd-card p-5">
        <div className="flex items-start gap-4">
            <div className="flex size-11 shrink-0 items-center justify-center rounded-lg bg-fd-primary/10 text-fd-primary ring-1 ring-fd-primary/30">
                <IconBox size={22} stroke={1.75} />
            </div>
            <div className="min-w-0 flex-1">
                <p className="text-lg font-semibold leading-tight text-fd-foreground">{name}</p>
                <p className="text-sm text-fd-muted-foreground">{role}</p>
            </div>
        </div>
        {children && (
            <div className="mt-4 text-sm leading-relaxed text-fd-muted-foreground [&_p]:my-1 [&_a]:text-fd-foreground [&_a]:underline [&_a]:underline-offset-4">
                {children}
            </div>
        )}
        <div className="mt-4 flex flex-wrap gap-2">
            {language && <span className={meta}><IconCode size={13} />{language}</span>}
            {version && <span className={`${meta} font-mono`}><IconTag size={13} />{version}</span>}
            <a href={`https://github.com/${repo}`} target="_blank" rel="noreferrer"
                className={`${meta} transition-colors hover:text-fd-foreground`}>
                <IconBrandGithub size={13} />{repo}
            </a>
        </div>
    </div>
);

export default ComponentCard;
