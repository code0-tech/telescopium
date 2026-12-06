import type {BaseLayoutProps} from 'fumadocs-ui/layouts/shared';

/**
 * Shared layout configurations
 *
 * you can customise layouts individually from:
 * Home Layout: app/(home)/layout.tsx
 * Docs Layout: app/docs/layout.tsx
 */
export const baseOptions: BaseLayoutProps = {
    nav: {
        title: (
            <>
                <img src={`${process.env.BASE_PATH || ""}/Logo.svg`} alt={"Code0 Logo"} width={20}/>
                <span className="font-extrabold tracking-normal">CodeZero</span>
            </>
        ),
    },
    links: [],
    // Cygnus is dark only; the theme is forced in app/provider.tsx.
    themeSwitch: {enabled: false},
};
