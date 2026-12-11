import React from "react";

const variants = {
    default: { label: "", className: "bg-fd-muted text-fd-muted-foreground ring-fd-border" },
    new: { label: "New", className: "bg-emerald-500/10 text-emerald-600 ring-emerald-500/30 dark:text-emerald-400" },
    experimental: { label: "Experimental", className: "bg-amber-500/10 text-amber-600 ring-amber-500/30 dark:text-amber-400" },
    destructive: { label: "Destructive", className: "bg-red-500/10 text-red-600 ring-red-500/30 dark:text-red-400" },
    deprecated: { label: "Deprecated", className: "bg-neutral-500/10 text-neutral-500 ring-neutral-500/30 line-through" },
    admin: { label: "Admin only", className: "bg-violet-500/10 text-violet-600 ring-violet-500/30 dark:text-violet-400" },
    secret: { label: "Secret", className: "bg-rose-500/10 text-rose-600 ring-rose-500/30 dark:text-rose-400" },
    ce: { label: "CE", className: "bg-sky-500/10 text-sky-600 ring-sky-500/30 dark:text-sky-400" },
    cc: { label: "CC", className: "bg-indigo-500/10 text-indigo-600 ring-indigo-500/30 dark:text-indigo-400" },
} as const;

export type BadgeVariant = keyof typeof variants;

export interface BadgeProps {
    variant?: BadgeVariant
    children?: React.ReactNode
}

const Badge: React.FC<BadgeProps> = ({ variant = "default", children }) => {
    const v = variants[variant] ?? variants.default;
    return (
        <span className={`not-prose mx-0.5 inline-flex items-center rounded-md px-1.5 py-0.5 align-middle text-xs font-medium ring-1 ring-inset ${v.className}`}>
            {children ?? v.label}
        </span>
    );
};

export default Badge;
