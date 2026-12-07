"use client"

import { Button, ButtonGroup } from "@code0-tech/pictor"
import { IconLayoutSidebar, IconSearch } from "@tabler/icons-react"
import { useSearchContext } from "fumadocs-ui/contexts/search"
import { Sidebar as FumadocsSidebar, type SidebarProps, useSidebar } from "fumadocs-ui/layouts/docs/slots/sidebar"

function CollapsedToolbar() {
    const { collapsed, setCollapsed } = useSidebar()
    const { enabled: searchEnabled, setOpenSearch } = useSearchContext()

    if (!collapsed) return null

    return (
        <ButtonGroup color="secondary" className="sidebar-toolbar">
            <Button color="primary" aria-label="Expand Sidebar" onClick={() => setCollapsed(false)}>
                <IconLayoutSidebar size={16} />
            </Button>
            {searchEnabled ? (
                <Button color="primary" aria-label="Open Search" onClick={() => setOpenSearch(true)}>
                    <IconSearch size={16} />
                </Button>
            ) : (
                <></>
            )}
        </ButtonGroup>
    )
}

export function Sidebar(props: SidebarProps) {
    return (
        <>
            <FumadocsSidebar {...props} />
            <CollapsedToolbar />
        </>
    )
}
