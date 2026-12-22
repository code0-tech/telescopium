import React from "react";
import Link from "next/link";
import { IconHistory } from "@tabler/icons-react";

export interface SinceProps {
    date: string
}

const Since: React.FC<SinceProps> = ({ date }) => {
    const parsed = new Date(`${date}T00:00:00Z`);
    if (Number.isNaN(parsed.getTime())) return null;

    const long = parsed.toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric", timeZone: "UTC" });
    const short = parsed.toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric", timeZone: "UTC" });
    const anchor = long.toLowerCase().replace(/,/g, "").replace(/\s+/g, "-");

    return (
        <Link href={`/general/changelog/#${anchor}`} title={`Available since the release of ${long}`}
            className="not-prose mx-0.5 inline-flex items-center gap-1 rounded-md bg-fd-muted px-1.5 py-0.5 align-middle text-xs font-medium text-fd-muted-foreground no-underline ring-1 ring-inset ring-fd-border transition-colors hover:text-fd-foreground">
            <IconHistory size={12} />Since {short}
        </Link>
    );
};

export default Since;
