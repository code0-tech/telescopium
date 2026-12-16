import {Children, cloneElement, isValidElement, type ReactNode} from 'react';

/** Replaces every link in the tree (an element with an `href` prop) by its children. */
function stripLinks(node: ReactNode): ReactNode {
    if (Array.isArray(node)) return Children.map(node, stripLinks);
    if (!isValidElement<{ href?: unknown; children?: ReactNode }>(node)) return node;

    const children = node.props.children;
    if (node.props.href != null) return <>{stripLinks(children)}</>;
    if (children == null) return node;
    return cloneElement(node, undefined, stripLinks(children));
}

/*
 * Every table of contents entry is itself a link to its heading. Headings that contain a link (e.g. the release links
 * in changelogs) would nest <a> in <a> there, which is invalid HTML and breaks hydration. The article keeps the links,
 * only the table of contents titles lose them.
 */
export function stripTocLinks<T extends { title: ReactNode }>(toc: T[]): T[] {
    return toc.map((item) => ({...item, title: stripLinks(item.title)}));
}
