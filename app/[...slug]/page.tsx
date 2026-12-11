import {source} from '@/lib/source';
import {DocsBody, DocsDescription, DocsPage, DocsTitle,} from 'fumadocs-ui/page';
import {notFound} from 'next/navigation';
import {createRelativeLink} from 'fumadocs-ui/mdx';
import {getMDXComponents} from '@/mdx-components';
import { AutoTypeTable, type AutoTypeTableProps } from 'fumadocs-typescript/ui';
import type {ComponentProps, FC} from 'react';
import {createGenerator} from "fumadocs-typescript";
import FunctionCard from "@/src/components/FunctionCard";
import {Mermaid} from "@/src/components/Mermaid";
import {stripTocLinks} from "@/lib/toc";
import UnderConstruction from "@/src/components/UnderConstruction";
import ReleaseInfo from "@/src/components/ReleaseInfo";
import NextSteps from "@/src/components/NextSteps";
import Terminal from "@/src/components/Terminal";
import Badge from "@/src/components/Badge";
import {Command, CommandList} from "@/src/components/CommandList";
import ComponentCard from "@/src/components/ComponentCard";
import {EnvTable, EnvVar} from "@/src/components/EnvTable";
import {File, Files, Folder} from "fumadocs-ui/components/files";
import Term from "@/src/components/Term";
import Since from "@/src/components/Since";

export default async function Page(props: {
    params: Promise<{ slug?: string[] }>;
}) {
    const params = await props.params;
    const page = source.getPage(params.slug);
    if (!page) notFound();

    const MDXContent = page.data.body;
    const stub = /(^|\/)index\.mdx?$/.test(page.path) && isStub(page.data.structuredData);

    return (
        <DocsPage toc={stripTocLinks(page.data.toc)} full={page.data.full} tableOfContent={{
            style: 'clerk',
            single: false,
        }}>
            <DocsTitle>{page.data.title}</DocsTitle>
            <DocsDescription>{page.data.description}</DocsDescription>
            <DocsBody>
                <MDXContent
                    components={getMDXComponents({
                        FunctionCard: (props) => (
                          <FunctionCard {...props}/>
                        ),
                        AutoTypeTable: (props: Partial<AutoTypeTableProps>) => (
                            <AutoTypeTable {...props} generator={createGenerator()}/>
                        ),
                        // this allows you to link to other pages with relative file paths
                        a: createRelativeLinkWithFilenameOnly(source, page),
                        Mermaid,
                        UnderConstruction,
                        ReleaseInfo,
                        NextSteps,
                        Terminal,
                        Badge,
                        CommandList,
                        Command,
                        ComponentCard,
                        EnvTable,
                        EnvVar,
                        Files,
                        Folder,
                        File,
                        Term,
                        Since,
                    })}
                />
                {stub && <UnderConstruction/>}
            </DocsBody>
        </DocsPage>
    );
}

const STUB_MAX_CHARS = 80;

function isStub(data: { headings: unknown[]; contents: { content: string }[] }): boolean {
    const text = data.contents.map((c) => c.content).join(" ").trim();
    return data.headings.length === 0 && text.length < STUB_MAX_CHARS;
}

export const dynamicParams = false;

export async function generateStaticParams() {
    return source.generateParams();
}

export async function generateMetadata(props: {
    params: Promise<{ slug?: string[] }>;
}) {
    const params = await props.params;
    const page = source.getPage(params.slug);
    if (!page) notFound();

    return {
        title: page.data.title,
        description: page.data.description,
    };
}

type InferSource = typeof source;
type InferPage = NonNullable<ReturnType<typeof source.getPage>>;

function createRelativeLinkWithFilenameOnly(
    sourceInst: InferSource,
    page: InferPage,
): FC<ComponentProps<'a'>> {
    const RelativeLinkBase = createRelativeLink(sourceInst, page);

    return function RelativeLink({href, ...props}) {
        if (!href || href.startsWith('http')) {
            return <RelativeLinkBase {...props} href={href}/>;
        }

        let finalHref = href;

        const [path, hash] = href.split('#');

        if (path.endsWith('.md') || path.endsWith('.mdx')) {
            finalHref = `./${path}${hash ? `#${hash.toLowerCase()}` : ''}`;
        }

        return <RelativeLinkBase {...props} href={finalHref}/>;
    };
}
