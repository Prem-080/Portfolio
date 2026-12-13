import TerminalSection from "../common/TerminalSection";
import AchievementCard from "./AchievementCard";
import competitions from "./competitions.json";

export default function Achievements() {
  return (
    <TerminalSection id="achievements" directory="competitions">
      <ul className="border-l border-border pl-5 space-y-6">
        {competitions.map(event => (
          <li key={event.id}><AchievementCard event={event} /></li>
        ))}
      </ul>
    </TerminalSection>
  );
}
