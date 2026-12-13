import TerminalSection from "../common/TerminalSection";
import CodingProfileCard from "./CodingProfileCard";
import profiles from "./codingProfiles.json";

export default function Coding() {
  return (
    <TerminalSection id="coding" directory="coding">
      <div className="grid grid-cols-1 gap-5">
        {profiles.map(profile => <CodingProfileCard key={profile.id} profile={profile} />)}
      </div>
    </TerminalSection>
  );
}
