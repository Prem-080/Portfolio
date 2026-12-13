import { ArrowUpRight, CodeXml } from "lucide-react";
import CodingStat from "./CodingStat";
import PlatformButton from "./PlatformButton";
import useCodolioStats from "./hooks/useCodolioStats";

export default function CodingProfileCard({ profile }) {
  const snapshot = useCodolioStats(profile.username);
  const updatedAt = snapshot?.fetchedAt ?? profile.statsUpdatedAt;
  return (
    <article className="rounded-2xl border border-border p-5">
      <div className="flex items-center justify-between gap-4">
        <div>
          <h3 className="text-xl font-semibold text-foreground">{profile.title}</h3>
          <p className="mt-1 text-muted-foreground">@{profile.username}</p>
        </div>
        <CodeXml aria-hidden="true" className="size-7 shrink-0 text-primary" />
      </div>
      <dl className="mt-4 grid grid-cols-1 gap-2.5 sm:grid-cols-3">
        {profile.stats.map(stat => (
          <CodingStat key={stat.id} stat={{ ...stat, value: snapshot?.values[stat.id] ?? stat.value }} />
        ))}
      </dl>
      <nav aria-label="Coding platforms" className="mt-4 flex flex-wrap gap-2.5">
        {profile.platforms?.map(platform => <PlatformButton key={platform.id} platform={platform} />)}
      </nav>
      <p className="mt-3 text-xs text-muted-foreground">
        {snapshot ? "Synced with Codolio" : "Saved Codolio stats"}
        {updatedAt && <> · <time dateTime={updatedAt}>{new Date(updatedAt).toLocaleDateString(undefined, { month: "short", day: "numeric", year: "numeric" })}</time></>}
        <span className="block mt-1">Refreshes every 5 minutes while this page is open.</span>
      </p>
      <a
        href={profile.url}
        target="_blank"
        rel="noopener noreferrer"
        className="mt-4 flex min-h-11 items-center justify-center gap-2 rounded-full border border-foreground/20 px-4 py-2 text-center font-semibold text-foreground/80 transition-colors hover:border-primary hover:text-primary focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary"
      >
        View {profile.name} Profile
        <ArrowUpRight aria-hidden="true" className="size-4 shrink-0" />
        <span className="sr-only"> (opens in a new tab)</span>
      </a>
    </article>
  );
}
