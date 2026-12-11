import './global.css';
import type {Metadata} from 'next';
import {Inter} from 'next/font/google';
import {DocsLayout} from 'fumadocs-ui/layouts/docs';
import {RootProvider} from '@/app/provider';
import {baseOptions} from '@/app/layout.config';
import {source} from '@/lib/source';
import NotFound from '@/src/components/NotFound';

const inter = Inter({
    subsets: ['latin'],
});

export const metadata: Metadata = {
    title: 'Page not found',
    description: 'This page of the CodeZero documentation does not exist.',
};

export default function GlobalNotFound() {
    return (
        <html lang="en" className={inter.className} suppressHydrationWarning>
        <body className="flex flex-col min-h-screen">
        <RootProvider search={{
            options: {
                type: 'static',
            },
        }}>
            <DocsLayout tree={source.pageTree} {...baseOptions}>
                <NotFound/>
            </DocsLayout>
        </RootProvider>
        </body>
        </html>
    );
}
