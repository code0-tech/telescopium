"use client"

import { Button, Dialog, DialogClose, DialogContent, DialogDescription, DialogOverlay, DialogPortal, DialogTitle, TextInput } from "@code0-tech/pictor"
import { IconSearch } from "@tabler/icons-react"
import { SearchDialog as FumadocsSearchDialog, SearchDialogList, useSearch } from "fumadocs-ui/components/dialog/search"
import type { SharedProps } from "fumadocs-ui/contexts/search"
import { useI18n } from "fumadocs-ui/contexts/i18n"
import { useDocsSearch } from "fumadocs-core/search/client"
import type { ChangeEvent } from "react"

function SearchInput() {
    const { search, onSearchChange, isLoading } = useSearch()

    return (
        <TextInput
            autoFocus
            value={search}
            placeholder="Search"
            aria-label="Search"
            onChange={(event: ChangeEvent<HTMLInputElement>) => onSearchChange(event.currentTarget.value)}
            left={<IconSearch size={13} className={isLoading ? "animate-pulse" : undefined} />}
            leftType="icon"
            right={
                <DialogClose asChild>
                    <Button color="primary" paddingSize="xxs" aria-label="Close Search">
                        ESC
                    </Button>
                </DialogClose>
            }
            rightType="action"
        />
    )
}

export function SearchDialog({ open, onOpenChange, api, delayMs }: SharedProps & { api?: string; delayMs?: number }) {
    const { locale } = useI18n()
    const { search, setSearch, query } = useDocsSearch({ type: "static", from: api, locale, delayMs })

    return (
        <Dialog open={open} onOpenChange={onOpenChange}>
            <FumadocsSearchDialog open={open} onOpenChange={onOpenChange} search={search} onSearchChange={setSearch} isLoading={query.isLoading}>
                <DialogPortal>
                    <DialogOverlay />
                    <DialogContent className="search-dialog">
                        <DialogTitle className="sr-only">Search</DialogTitle>
                        {/* Pictor drops an explicit aria-describedby={undefined}, so the dialog gets a real description. */}
                        <DialogDescription className="sr-only">Search the documentation</DialogDescription>
                        <SearchInput />
                        <SearchDialogList items={query.data !== "empty" ? query.data : null} />
                    </DialogContent>
                </DialogPortal>
            </FumadocsSearchDialog>
        </Dialog>
    )
}
