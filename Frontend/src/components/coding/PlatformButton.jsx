import { ArrowUpRight } from "lucide-react";

export default function PlatformButton({ platform }) {
  return (
    <a
      href={platform.url}
      target="_blank"
      rel="noopener noreferrer"
      className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full border border-foreground/20 bg-foreground/[0.03] px-4 py-2 text-sm font-medium text-foreground/90 transition-colors hover:border-primary hover:bg-primary/5 hover:text-primary focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary"
    >
      <img src={platform.logo} alt="" aria-hidden="true" width="20" height="20" className="size-5 shrink-0" />
      {platform.name}
      <ArrowUpRight aria-hidden="true" className="size-3.5 shrink-0" />
      <span className="sr-only"> profile (opens in a new tab)</span>
    </a>
  );
}
