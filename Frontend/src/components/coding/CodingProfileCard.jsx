export default function CodingProfileCard({ profile }) {
  return (
    <article className="border border-border rounded-xl p-5">
      <h3 className="text-xl font-semibold text-foreground">{profile.name}</h3>
      <p className="text-sm text-muted-foreground mt-1">@{profile.username}</p>
      <p className="text-sm text-muted-foreground mt-2">{profile.description}</p>
      <a href={profile.url} target="_blank" rel="noopener noreferrer" className="inline-block mt-4 text-primary hover:underline">
        View {profile.name} profile ↗
      </a>
    </article>
  );
}
