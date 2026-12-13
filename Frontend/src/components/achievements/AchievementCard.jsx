import { Trophy } from "lucide-react";

export default function AchievementCard({ event }) {
  return (
    <article className="relative flex gap-3">
      <div className="flex w-7 shrink-0 flex-col items-center">
        <Trophy aria-hidden="true" className="size-6 text-primary" />
        <span aria-hidden="true" className="mt-2 w-0.5 flex-1 bg-border group-last:hidden" />
      </div>
      <div className="min-w-0 pb-6 group-last:pb-0">
        <h3 className="text-lg font-semibold text-foreground">{event.name}</h3>
        <time dateTime={event.date} className="mt-0.5 block text-sm text-muted-foreground">{event.dateLabel}</time>
        <p className="mt-0.5 text-foreground/90">{event.detail}</p>
      </div>
    </article>
  );
}
