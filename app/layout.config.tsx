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
            <span role="img" aria-label="CodeZero" className="block h-[18px] aspect-[71.37/14.1] bg-current" style={{
                mask: `url(${process.env.BASE_PATH || ""}/codeZeroLogo.svg) no-repeat center / contain`,
                WebkitMask: `url(${process.env.BASE_PATH || ""}/codeZeroLogo.svg) no-repeat center / contain`,
            }}/>
        ),
    },
    links: [],
};
