import defaultMdxComponents from 'fumadocs-ui/mdx';
import {Heading} from 'fumadocs-ui/components/heading';
import type {MDXComponents} from 'mdx/types';
import {Children, isValidElement, type ComponentProps, type ReactNode} from 'react';

type HeadingTag = 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6';

/** Whether any element in the tree is a link (MDX links arrive as elements with an `href` prop). */
function containsLink(children: ReactNode): boolean {
    return Children.toArray(children).some((child) => {
        if (!isValidElement<{ href?: unknown; children?: ReactNode }>(child)) return false;
        return child.props.href != null || containsLink(child.props.children);
    });
}

/*
 * Fumadocs wraps every heading in an anchor link to itself. Headings that already contain a link (e.g. the release
 * links in changelogs) would then nest <a> in <a>, which is invalid HTML and breaks hydration. Those headings keep
 * their id (for the table of contents and #links) but skip the self-link.
 */
function createHeading(as: HeadingTag) {
    return function MdxHeading({className, ...props}: ComponentProps<HeadingTag>) {
        if (props.id && containsLink(props.children)) {
            const As = as;
            return <As className={`flex scroll-m-28 flex-row items-center gap-2 ${className ?? ''}`} {...props}/>;
        }
        return <Heading as={as} className={className} {...props}/>;
    };
}

const MAX_UNBROKEN_CODE = 28;

function MdxCode(props: ComponentProps<'code'>) {
    const long = typeof props.children === 'string' && props.children.length > MAX_UNBROKEN_CODE;
    return <code data-long={long ? '' : undefined} {...props}/>;
}

// use this function to get MDX components, you will need it for rendering MDX
export function getMDXComponents(components?: MDXComponents): MDXComponents {
    return {
        ...defaultMdxComponents,
        code: MdxCode,
        h1: createHeading('h1'),
        h2: createHeading('h2'),
        h3: createHeading('h3'),
        h4: createHeading('h4'),
        h5: createHeading('h5'),
        h6: createHeading('h6'),
        ...components,
    };
}
