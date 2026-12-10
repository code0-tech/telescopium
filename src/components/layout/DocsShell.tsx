"use client"

import { DocsLayout } from "fumadocs-ui/layouts/docs"
import { SidebarProvider, SidebarTrigger, useSidebar } from "fumadocs-ui/layouts/docs/slots/sidebar"
import type * as PageTree from "fumadocs-core/page-tree"
import type { ReactNode } from "react"
import { baseOptions } from "@/app/layout.config"
import { FullSearchTrigger, SearchTrigger } from "@/src/components/search/SearchTrigger"
import { SectionSelect } from "@/src/components/sidebar/SectionSelect"
import { Sidebar } from "@/src/components/sidebar/Sidebar"

export function DocsShell({ tree, children }: { tree: PageTree.Root; children: ReactNode }) {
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
