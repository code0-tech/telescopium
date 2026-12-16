"use client"

import { DocsLayout } from "fumadocs-ui/layouts/docs"
import { SidebarProvider, SidebarTrigger, useSidebar } from "fumadocs-ui/layouts/docs/slots/sidebar"
import type * as PageTree from "fumadocs-core/page-tree"
import { type ReactNode, useMemo } from "react"
import { createBaseOptions } from "@/app/layout.config"
import { FullSearchTrigger, SearchTrigger } from "@/src/components/search/SearchTrigger"
import { SectionSelect } from "@/src/components/sidebar/SectionSelect"
import { Sidebar } from "@/src/components/sidebar/Sidebar"

/** `logoSrc` is resolved on the server: BASE_PATH (preview job path) is not available on the client. */
export function DocsShell({ tree, logoSrc, children }: { tree: PageTree.Root; logoSrc: string; children: ReactNode }) {
    const baseOptions = useMemo(() => createBaseOptions(logoSrc), [logoSrc])

    return (
        <DocsLayout
            tree={tree}
            {...baseOptions}
            tabs={false}
            sidebar={{ banner: <SectionSelect /> }}
            slots={{
                searchTrigger: { sm: SearchTrigger, full: FullSearchTrigger },
                sidebar: { provider: SidebarProvider, root: Sidebar, trigger: SidebarTrigger, useSidebar },
            }}
        >
            {children}
        </DocsLayout>
    )
}
