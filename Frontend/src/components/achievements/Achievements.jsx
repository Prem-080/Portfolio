import TerminalSection from "../common/TerminalSection";
import AchievementCard from "./AchievementCard";
import competitions from "./competitions.json";

export default function Achievements() {
  return (
    <TerminalSection id="achievements" directory="achievements">
      <ul>
        {competitions.map(event => (
          <li className="group" key={event.id}><AchievementCard event={event} /></li>
        ))}
      </ul>
    </TerminalSection>
  );
}
