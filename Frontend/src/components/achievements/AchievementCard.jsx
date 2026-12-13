export default function AchievementCard({ event }) {
  return (
    <article>
      <h3 className="text-lg font-semibold text-foreground">{event.name}</h3>
      <p className="text-sm text-muted-foreground mt-1">{event.detail}</p>
    </article>
  );
}
