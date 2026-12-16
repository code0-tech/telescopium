import '../global.css';
import {RootProvider} from '@/app/provider';
import {Inter} from 'next/font/google';
import type {ReactNode} from 'react';
import {source} from "@/lib/source";
import {DocsShell} from "@/src/components/layout/DocsShell";
import {getLogoSrc} from "@/app/layout.config";

const inter = Inter({
    weight: ['400', '600'],
    subsets: ['latin'],
});

export default function Layout({children}: { children: ReactNode }) {
    return (
        <html lang="en" className={`dark ${inter.className}`} style={{colorScheme: "dark"}} suppressHydrationWarning>
        <body className="flex flex-col min-h-screen bg-primary leading-normal">
        <RootProvider search={{
            options: {
                type: 'static',
                // The static index is fetched from the client, which does not prefix the base path on its own
                // (previews are served under BASE_PATH).
                api: `${process.env.BASE_PATH || ''}/api/search`,
            },
        }}>
            <DocsShell tree={source.pageTree} logoSrc={getLogoSrc()}>
                {children}
            </DocsShell>
        </RootProvider>
        </body>
        </html>
    );
}
