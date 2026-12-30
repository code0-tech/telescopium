import type {BaseLayoutProps} from 'fumadocs-ui/layouts/shared';

/**
 * Shared layout configurations
 *
 * you can customise layouts individually from:
 * Home Layout: app/(home)/layout.tsx
 * Docs Layout: app/docs/layout.tsx
 *
 * The options are rendered on the client (src/components/layout/DocsShell.tsx), where BASE_PATH is not available.
 * The logo URL is therefore resolved on the server and passed in.
 */
export function createBaseOptions(logoSrc: string): BaseLayoutProps {
    return {
        nav: {
            title: (
                <span role="img" aria-label="CodeZero" className="block h-[18px] aspect-[71.37/14.1] bg-current" style={{
                    mask: `url(${logoSrc}) no-repeat center / contain`,
                    WebkitMask: `url(${logoSrc}) no-repeat center / contain`,
                }}/>
            ),
        },
        links: [],
        // Cygnus is dark only; the theme is forced in app/provider.tsx.
        themeSwitch: {enabled: false},
    };
}

/** Logo URL including the base path the site is served under (previews). Call on the server only. */
export function getLogoSrc(): string {
    return `${process.env.BASE_PATH || ""}/codeZeroLogo.svg`;
}
