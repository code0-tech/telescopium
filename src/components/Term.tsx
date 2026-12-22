"use client";
import React, { useCallback, useEffect, useId, useLayoutEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";

const terms: Record<string, { title: string, text: string }> = {
    workspace: { title: "Workspace", text: "A place for a team to work together. It holds projects, members, roles and runtimes. Every account also has a personal workspace that only belongs to you." },
    project: { title: "Project", text: "Groups the flows, modules and runtimes for one purpose inside a workspace." },
    flow: { title: "Flow", text: "An automation you build visually. It starts with a trigger and then runs the nodes connected to it." },
    trigger: { title: "Trigger", text: "What starts a flow, for example a Webhook (an HTTP request) or a schedule." },
    node: { title: "Node", text: "One step in a flow: a function with parameters, connected to the next step." },
    execution: { title: "Execution", text: "One run of a flow. You can inspect what each node received and returned." },
    runtime: { title: "Runtime", text: "The engine that executes your flows. A project uses one or more runtimes." },
    action: { title: "Action", text: "An add-on for the runtime that connects flows to other services, for example the built-in REST and cron actions." },
    member: { title: "Member", text: "A user who belongs to a workspace." },
    role: { title: "Role", text: "A set of permissions. Members get roles, and roles decide what they may do in the workspace." },
    permission: { title: "Permission", text: "Allows one thing in a workspace, for example adding members or managing flows. Permissions are bundled into roles." },
    "root administrator": { title: "Root administrator", text: "The first account of your installation. It's created from the email and password you set during the setup and can manage the whole instance." },
    slug: { title: "Slug", text: "A short, URL-friendly name, for example my-test-project. It's part of the address of your REST flows." },
    webhook: { title: "Webhook", text: "A trigger that starts a flow when an HTTP request arrives at the flow's URL." },
    endpoint: { title: "Endpoint", text: "An address (URL plus HTTP method) that answers requests, for example GET /ping." },
    "ip address": { title: "IP address", text: "The number that identifies a device in a network, for example 192.168.2.105. Other computers use it to reach your server." },
    localhost: { title: "localhost", text: "A name that always points to the computer you are using right now. http://localhost only works on the machine CodeZero runs on." },
    port: { title: "Port", text: "A numbered door on a machine that a service listens on. The IDE uses 80 (HTTP) and 443 (HTTPS) by default." },
    firewall: { title: "Firewall", text: "Decides which network connections may reach a machine. Ports CodeZero uses must be open in it to reach the IDE from other devices." },
    docker: { title: "Docker", text: "Runs software in isolated containers, so you don't have to install each part of CodeZero yourself." },
    container: { title: "Container", text: "One running part of CodeZero, packaged with everything it needs. Docker starts one container per service." },
    "docker compose": { title: "Docker Compose", text: "Starts and stops several containers together from one file. CodeZero uses it to run all its services." },
    ".env": { title: ".env file", text: "A text file with one setting per line (NAME=value). CodeZero reads its whole configuration from it." },
    token: { title: "Token", text: "A secret string a service shows to prove who it is, for example a runtime connecting to your instance." },
    secret: { title: "Secret", text: "A value that must stay private, like a password, key or token. Anyone who knows it can access or decrypt your data." },
    canary: { title: "Canary", text: "A pre-release version built from the newest code. It gets new features first, but may change between versions." },
};

const TOP_MARGIN = 72;
const SIDE_MARGIN = 12;
const GAP = 8;

export interface TermProps {
    name: string
    children?: React.ReactNode
}

const Term: React.FC<TermProps> = ({ name, children }) => {
    const id = useId();
    const triggerRef = useRef<HTMLSpanElement>(null);
    const tooltipRef = useRef<HTMLSpanElement>(null);
    const [mounted, setMounted] = useState(false);
    const [open, setOpen] = useState(false);
    const [pos, setPos] = useState<{ top: number, left: number, below: boolean } | null>(null);
    const anchor = useRef({ line: 0, x: 0 });

    const term = terms[name.toLowerCase()];
    const label = children ?? name;

    useEffect(() => setMounted(true), []);

    const place = useCallback(() => {
        const lines = triggerRef.current?.getClientRects();
        const tooltip = tooltipRef.current;
        if (!lines?.length || !tooltip) return;

        const line = lines[Math.min(anchor.current.line, lines.length - 1)];
        const { offsetWidth: width, offsetHeight: height } = tooltip;
        const below = line.top - height - GAP < TOP_MARGIN;
        const top = below ? line.bottom + GAP : line.top - height - GAP;
        const centered = line.left + anchor.current.x - width / 2;
        const left = Math.max(SIDE_MARGIN, Math.min(centered, window.innerWidth - width - SIDE_MARGIN));
        setPos({ top, left, below });
    }, []);

    const anchorToPointer = (e: React.PointerEvent) => {
        const lines = Array.from(triggerRef.current?.getClientRects() ?? []);
        if (!lines.length) return;
        let line = lines.findIndex((r) => e.clientY >= r.top && e.clientY <= r.bottom);
        if (line < 0) line = 0;
        const rect = lines[line];
        anchor.current = { line, x: Math.max(0, Math.min(e.clientX - rect.left, rect.width)) };
    };

    const anchorToFirstLine = () => {
        const first = triggerRef.current?.getClientRects()[0];
        anchor.current = { line: 0, x: first ? first.width / 2 : 0 };
    };

    useLayoutEffect(() => {
        if (!open) return;
        place();
        window.addEventListener("scroll", place, true);
        window.addEventListener("resize", place);
        return () => {
            window.removeEventListener("scroll", place, true);
            window.removeEventListener("resize", place);
        };
    }, [open, place]);

    if (!term) return <>{label}</>;

    const visible = open && pos !== null;

    return (
        <>
            <span ref={triggerRef} tabIndex={0} aria-describedby={id}
                onPointerEnter={(e) => {
                    anchorToPointer(e);
                    setOpen(true);
                }}
                onPointerMove={(e) => {
                    anchorToPointer(e);
                    place();
                }}
                onPointerLeave={() => setOpen(false)}
                onFocus={() => {
                    if (!open) anchorToFirstLine();
                    setOpen(true);
                }}
                onBlur={() => setOpen(false)}
                className="cursor-help underline decoration-fd-muted-foreground decoration-dotted underline-offset-4 outline-none focus-visible:rounded focus-visible:ring-2 focus-visible:ring-fd-ring">
                {label}
            </span>
            {mounted && createPortal(
                <span ref={tooltipRef} id={id} role="tooltip"
                    style={{ top: pos?.top ?? 0, left: pos?.left ?? 0 }}
                    className={`pointer-events-none fixed z-50 block w-72 max-w-[calc(100vw-24px)] rounded-lg border border-fd-border bg-fd-popover p-3 text-left text-sm font-normal leading-relaxed text-fd-popover-foreground shadow-lg transition-[opacity,translate] duration-150 ${visible ? "visible translate-y-0 opacity-100" : `invisible opacity-0 ${pos?.below ? "-translate-y-1" : "translate-y-1"}`
                        }`}>
                    <span className="mb-1 block font-semibold">{term.title}</span>
                    <span className="block text-fd-muted-foreground">{term.text}</span>
                </span>,
                document.body,
            )}
        </>
    );
};

export default Term;
