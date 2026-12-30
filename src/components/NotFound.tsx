"use client";
import React, { useEffect, useState } from "react";
import Link from "next/link";
import { useSearchContext } from "fumadocs-ui/contexts/search";
import { IconBug, IconHome, IconMapQuestion, IconSearch } from "@tabler/icons-react";

const button =
    "inline-flex items-center gap-2 rounded-lg border border-fd-border px-4 py-2 text-sm font-medium " +
    "transition-colors hover:bg-fd-accent hover:text-fd-accent-foreground";

const NotFound: React.FC = () => {
    const { setOpenSearch } = useSearchContext();
    const [path, setPath] = useState<string | null>(null);
    useEffect(() => setPath(window.location.pathname), []);

    const issue = new URL("https://github.com/code0-tech/telescopium/issues/new");
    issue.searchParams.set("title", `Broken link: ${path ?? ""}`);

    return (
        <main className="flex min-h-[80vh] flex-1 items-center justify-center px-6 py-16">
            <div className="flex max-w-lg flex-col items-center gap-4 text-center">
                <div className="flex size-16 items-center justify-center rounded-full bg-fd-primary/10 text-fd-primary ring-1 ring-fd-primary/30">
                    <IconMapQuestion size={32} stroke={1.75} />
                </div>
                <p className="font-mono text-sm text-fd-muted-foreground">404</p>
                <h1 className="text-3xl font-semibold text-fd-foreground">This page doesn&apos;t exist</h1>
                <p className="text-fd-muted-foreground">
                    The page may have moved or been renamed while we reorganize the docs. Search for it, or start
                    again from the introduction.
                </p>
                {path && (
                    <code className="max-w-full truncate rounded-md bg-fd-muted px-2 py-1 text-xs text-fd-muted-foreground">
                        {path}
                    </code>
                )}
                <div className="mt-2 flex flex-wrap justify-center gap-3">
                    <button type="button" onClick={() => setOpenSearch(true)}
                        className={`${button} bg-fd-primary text-fd-primary-foreground border-transparent hover:bg-fd-primary/90 hover:text-fd-primary-foreground`}>
                        <IconSearch size={16} /> Search the docs
                    </button>
                    <Link href="/general/introduction/" className={button}>
                        <IconHome size={16} /> Introduction
                    </Link>
                    <a href={issue.toString()} target="_blank" rel="noreferrer" className={button}>
                        <IconBug size={16} /> Report broken link
                    </a>
                </div>
            </div>
        </main>
    );
};

export default NotFound;
