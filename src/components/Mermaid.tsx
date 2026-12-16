'use client';

import { use, useEffect, useId, useState } from 'react';

export function Mermaid({ chart }: { chart: string }) {
    const [mounted, setMounted] = useState(false);

    useEffect(() => {
        setMounted(true);
    }, []);

    if (!mounted) return;
    return <MermaidContent chart={chart} />;
}

const cache = new Map<string, Promise<unknown>>();

function cachePromise<T>(key: string, setPromise: () => Promise<T>): Promise<T> {
    const cached = cache.get(key);
    if (cached) return cached as Promise<T>;

    const promise = setPromise();
    cache.set(key, promise);
    return promise;
}

function MermaidContent({ chart }: { chart: string }) {
    const id = useId();
    const { default: mermaid } = use(cachePromise('mermaid', () => import('mermaid')));

    // The docs are dark only and next-themes is disabled (app/provider.tsx), so there is no resolved theme to follow.
    mermaid.initialize({
        startOnLoad: false,
        securityLevel: 'loose',
        fontFamily: 'inherit',
        themeCSS: 'margin: 1.5rem auto 0;',
        theme: 'dark',
    });

    const { svg, bindFunctions } = use(
        cachePromise(`${chart}-dark`, () => {
            return mermaid.render(id, chart.replaceAll('\\n', '\n'));
        }),
    );

    return (
        <div
            ref={(container) => {
                if (container) bindFunctions?.(container);
            }}
            dangerouslySetInnerHTML={{ __html: svg }}
        />
    );
}
