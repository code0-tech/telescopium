"use client"

import { Button, TextInput } from "@code0-tech/pictor"
import { IconSearch } from "@tabler/icons-react"
import { useSearchContext } from "fumadocs-ui/contexts/search"
import type { KeyboardEvent } from "react"

export function FullSearchTrigger({ hideIfDisabled, className }: { hideIfDisabled?: boolean; className?: string }) {
    const { enabled, hotKey, setOpenSearch } = useSearchContext()
    if (hideIfDisabled && !enabled) return null

    const open = () => setOpenSearch(true)
    const onKeyDown = (event: KeyboardEvent<HTMLInputElement>) => {
        if (event.key === "Enter" || event.key === " ") {
            event.preventDefault()
            open()
        }
    }

    return (
        <TextInput
            readOnly
            aria-label="Open Search"
            placeholder="Search"
            className={`search-trigger cursor-pointer ${className ?? ""}`}
            // Pictor renders the icon and the shortcut keys beside the input, so clicks on them never reach the
            // input. The whole field opens search; keyboard activation stays on the focusable input.
            wrapperComponent={{ onClick: open, className: "search-trigger__wrapper" }}
            onKeyDown={onKeyDown}
            left={<IconSearch size={13} />}
            leftType="icon"
            right={
                <span className="inline-flex gap-0.5">
                    {hotKey.map((key, i) => (
                        <kbd key={i}>{key.display}</kbd>
                    ))}
                </span>
            }
            rightType="placeholder"
        />
    )
}

export function SearchTrigger({ hideIfDisabled, className }: { hideIfDisabled?: boolean; className?: string }) {
    const { enabled, setOpenSearch } = useSearchContext()
    if (hideIfDisabled && !enabled) return null

    return (
        <Button color="primary" aria-label="Open Search" className={className} onClick={() => setOpenSearch(true)}>
            <IconSearch size={16} />
        </Button>
    )
}
