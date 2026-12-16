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
                <>
                    <img src={logoSrc} alt={"Code0 Logo"} width={20}/>
                    <span className="font-semibold tracking-normal">CodeZero</span>
                </>
            ),
        },
        links: [],
        // Cygnus is dark only; the theme is forced in app/provider.tsx.
        themeSwitch: {enabled: false},
    };
}

/** Logo URL including the base path the site is served under (previews). Call on the server only. */
export function getLogoSrc(): string {
    return `${process.env.BASE_PATH || ""}/Logo.svg`;
}
