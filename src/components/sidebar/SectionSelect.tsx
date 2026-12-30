"use client"

import { SelectContent, SelectInput, SelectItem, SelectItemText, SelectPortal, SelectTrigger, SelectValue, SelectViewport } from "@code0-tech/pictor"
import { IconSelector } from "@tabler/icons-react"
import { usePathname, useRouter } from "fumadocs-core/framework"
import { useTreeContext } from "fumadocs-ui/contexts/tree"
import { getLayoutTabs, isLayoutTabActive } from "fumadocs-ui/layouts/shared"
import { useMemo } from "react"

/**
 * Section switcher at the top of the sidebar as a Pictor select. Same data and rules as fumadocs' own tab dropdown,
 * which it replaces: the root folders of the page tree, the last active one selected, unlisted ones only while active.
 */
export function SectionSelect() {
    const { full: tree } = useTreeContext()
    const pathname = usePathname()
    const router = useRouter()

    const tabs = useMemo(() => getLayoutTabs(tree), [tree])
    const topLevel = useMemo(() => {
        const first = tree.children.find((node) => node.type === "page")
        return first ? { title: "Get started", url: first.url } : undefined
    }, [tree])
    const active = tabs.findLast((tab) => isLayoutTabActive(tab, pathname)) ?? topLevel
    const visible = [...(topLevel ? [topLevel] : []), ...tabs.filter((tab) => !tab.unlisted || tab === active)]

    if (visible.length === 0) return null

    return (
        <SelectInput
            value={active?.url}
            // fumadocs' framework router: in the artifact preview it adds the index.html suffix (app/provider.tsx).
            onValueChange={(url) => router.push(url)}
        >
            <SelectTrigger className="input__control section-select" aria-label="Select section">
                <SelectValue placeholder="Select section" />
                <IconSelector size={13} aria-hidden="true" className="ms-auto shrink-0" />
            </SelectTrigger>
            <SelectPortal>
                <SelectContent position="popper" sideOffset={4} className="section-select__content">
                    <SelectViewport>
                        {visible.map((tab) => (
                            <SelectItem key={tab.url} value={tab.url}>
                                <SelectItemText>{tab.title}</SelectItemText>
                            </SelectItem>
                        ))}
                    </SelectViewport>
                </SelectContent>
            </SelectPortal>
        </SelectInput>
    )
}
