import './global.css';
import type {Metadata} from 'next';
import {Inter} from 'next/font/google';
import {RootProvider} from '@/app/provider';
import {getLogoSrc} from '@/app/layout.config';
import {source} from '@/lib/source';
import {DocsShell} from '@/src/components/layout/DocsShell';
import NotFound from '@/src/components/NotFound';

const inter = Inter({
    weight: ['400', '600'],
    subsets: ['latin'],
});

export const metadata: Metadata = {
    title: 'Page not found',
    description: 'This page of the CodeZero documentation does not exist.',
};

export default function GlobalNotFound() {
    return (
        <html lang="en" className={`dark ${inter.className}`} style={{colorScheme: "dark"}} suppressHydrationWarning>
        <body className="flex flex-col min-h-screen bg-primary leading-normal">
        <RootProvider search={{
            options: {
                type: 'static',
                api: `${process.env.BASE_PATH || ''}/api/search`,
            },
        }}>
            <DocsShell tree={source.pageTree} logoSrc={getLogoSrc()}>
                <NotFound/>
            </DocsShell>
        </RootProvider>
        </body>
        </html>
    );
}
