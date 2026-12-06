import '../global.css';
import {RootProvider} from '@/app/provider';
import {Inter} from 'next/font/google';
import type {ReactNode} from 'react';
import {source} from "@/lib/source";
import {baseOptions} from "@/app/layout.config";
import {DocsLayout} from "fumadocs-ui/layouts/docs";

const inter = Inter({
    weight: ['400', '600', '800'],
    subsets: ['latin'],
});

export default function Layout({children}: { children: ReactNode }) {
    return (
        <html lang="en" className={`dark ${inter.className}`} style={{colorScheme: "dark"}} suppressHydrationWarning>
        <body className="flex flex-col min-h-screen bg-primary leading-normal">
        <RootProvider search={{
            options: {
                type: 'static',
            },
        }}>
            <DocsLayout tree={source.pageTree} {...baseOptions}>
                {children}
            </DocsLayout>
        </RootProvider>
        </body>
        </html>
    );
}
