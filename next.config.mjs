import {createMDX} from 'fumadocs-mdx/next';
import {PHASE_DEVELOPMENT_SERVER} from 'next/constants.js';

const withMDX = createMDX();

/** @type {(phase: string) => import('next').NextConfig} */
const config = (phase) => ({
    reactStrictMode: true,
    output: phase === PHASE_DEVELOPMENT_SERVER ? undefined : 'export',
    images: { unoptimized: true },
    trailingSlash: true,
    basePath: process.env.BASE_PATH || '',
    experimental: {
        globalNotFound: true,
    },
});

export default (phase) => withMDX(config(phase));
