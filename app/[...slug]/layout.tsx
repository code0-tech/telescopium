import '../global.css';
import {RootProvider} from '@/app/provider';
import {Inter} from 'next/font/google';
import type {ReactNode} from 'react';
import {source} from "@/lib/source";
import {baseOptions} from "@/app/layout.config";
import {DocsLayout} from "fumadocs-ui/layouts/docs";
import {getLayoutTabs, type LayoutTab} from "fumadocs-ui/layouts/shared";
import {
    IconBook2,
    IconCode,
    IconCpu,
    IconDatabase,
    IconLayout,
    IconPackage,
    IconPlug,
    IconPuzzle,
    IconRocket,
    IconRouter,
} from "@tabler/icons-react";

const inter = Inter({
    subsets: ['latin'],
});

const sections: Record<string, { title: string, description: string, icon: ReactNode }> = {
    tutorials: {title: "Tutorials", description: "Step-by-step guides for the IDE", icon: <IconBook2/>},
    hercules: {title: "Action SDK", description: "Hercules", icon: <IconCode/>},
    centaurus: {title: "Developed Actions", description: "Centaurus", icon: <IconPuzzle/>},
    sculptor: {title: "IDE Frontend", description: "Sculptor", icon: <IconLayout/>},
    sagittarius: {title: "IDE Backend", description: "Sagittarius", icon: <IconDatabase/>},
    aquila: {title: "Runtime Gateway", description: "Aquila", icon: <IconRouter/>},
    draco: {title: "Runtime Adapters", description: "Draco", icon: <IconPlug/>},
    taurus: {title: "Runtime Execution", description: "Taurus", icon: <IconCpu/>},
    reticulum: {title: "Build & Deployment", description: "Reticulum", icon: <IconPackage/>},
};
const order = Object.keys(sections);

const tabIcon = (icon: ReactNode) => (
    <div className="size-full [&_svg]:size-full max-md:p-1.5 max-md:rounded-md max-md:border max-md:bg-fd-secondary">
        {icon}
    </div>
);

const sectionOf = (url: string) => {
    const [first = "", second] = url.split("/").filter(Boolean);
    return first === "general" && second === "tutorials" ? "tutorials" : first;
};
const normalize = (url: string) => (url.length > 1 && url.endsWith("/") ? url.slice(0, -1) : url);

function getTabs(): LayoutTab[] {
    const general: LayoutTab = {
        title: "CodeZero",
        description: "Get started and installation",
        icon: tabIcon(<IconRocket/>),
        url: "/general/introduction/",
        urls: new Set(source.getPages().filter((page) => sectionOf(page.url) === "general").map((page) => normalize(page.url))),
    };

    const components = getLayoutTabs(source.pageTree, {
        transform: (option) => {
            const section = sections[sectionOf(option.url)];
            if (!section) return null;
            return {...option, ...section, icon: tabIcon(section.icon), unlisted: false};
        },
    }).sort((a, b) => order.indexOf(sectionOf(a.url)) - order.indexOf(sectionOf(b.url)));

    return [general, ...components];
}

export default function Layout({children}: { children: ReactNode }) {
    return (
        <html lang="en" className={inter.className} suppressHydrationWarning>
        <body className="flex flex-col min-h-screen">
        <RootProvider search={{
            options: {
                type: 'static',
            },
        }}>
            <DocsLayout tree={source.pageTree} {...baseOptions} tabs={getTabs()}>
                {children}
            </DocsLayout>
        </RootProvider>
        </body>
        </html>
    );
}
