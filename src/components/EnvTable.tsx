"use client";
import React, { createContext, useContext, useState } from "react";
import { IconSearch } from "@tabler/icons-react";
import Badge from "@/src/components/Badge";

const Filter = createContext({ query: "", secretsOnly: false });

export interface EnvVarProps {
    name: string
    default?: string
    secret?: boolean
    services?: string[]
    children?: React.ReactNode
}

export const EnvVar: React.FC<EnvVarProps> = ({ name, default: defaultValue, secret, services = [], children }) => {
    const { query, secretsOnly } = useContext(Filter);
    const haystack = [name, defaultValue ?? "", ...services].join(" ").toLowerCase();
    if (secretsOnly && !secret) return null;
    if (query && !haystack.includes(query.toLowerCase())) return null;

    return (
        <div className="flex flex-col gap-2 px-4 py-3">
            <div className="flex flex-wrap items-center gap-2">
                <code className="font-mono text-[13px] font-medium text-fd-foreground">{name}</code>
                {secret && <Badge variant="secret" />}
                {defaultValue !== undefined && (
                    <span className="text-xs text-fd-muted-foreground">
                        default <code className="rounded bg-fd-muted px-1 font-mono">{defaultValue || "(empty)"}</code>
                    </span>
                )}
            </div>
            {children && (
                <div className="text-sm text-fd-muted-foreground [&_code]:rounded [&_code]:bg-fd-muted [&_code]:px-1 [&_code]:text-xs [&_p]:m-0">
                    {children}
                </div>
            )}
            {services.length > 0 && (
                <div className="flex flex-wrap gap-1.5">
                    {services.map((s) => (
                        <span key={s} className="rounded-md border border-fd-border px-1.5 py-0.5 text-xs text-fd-muted-foreground">{s}</span>
                    ))}
                </div>
            )}
        </div>
    );
};

export const EnvTable: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    const [query, setQuery] = useState("");
    const [secretsOnly, setSecretsOnly] = useState(false);

    return (
        <div className="not-prose my-6 overflow-hidden rounded-xl border border-fd-border bg-fd-card">
            <div className="flex flex-wrap items-center gap-3 border-b border-fd-border bg-fd-muted/50 px-4 py-2.5">
                <label className="flex min-w-48 flex-1 items-center gap-2 text-sm text-fd-muted-foreground">
                    <IconSearch size={15} />
                    <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Filter by name, value or service"
                        className="w-full bg-transparent text-fd-foreground outline-none placeholder:text-fd-muted-foreground" />
                </label>
                <label className="flex cursor-pointer items-center gap-2 text-xs text-fd-muted-foreground">
                    <input type="checkbox" checked={secretsOnly} onChange={(e) => setSecretsOnly(e.target.checked)}
                        className="accent-[var(--color-fd-primary)]" />
                    Secrets only
                </label>
            </div>
            <Filter.Provider value={{ query, secretsOnly }}>
                <div className="divide-y divide-fd-border">{children}</div>
            </Filter.Provider>
        </div>
    );
};

export default EnvTable;
