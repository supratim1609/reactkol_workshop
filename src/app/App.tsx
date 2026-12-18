import { useState } from "react";
import { AppTab, Navbar } from "../components/Navbar";
import { CURRENT_STUDENT } from "../data/quests";
import { LeaderboardView } from "../features/leaderboard/LeaderboardView";
import { ProfileView } from "../features/profile/ProfileView";
import { QuestDashboard } from "../features/quests/QuestDashboard";

export function App() {
  const [activeTab, setActiveTab] = useState<AppTab>("discover");

  return (
    <>
      <Navbar
        activeTab={activeTab}
        onTabChange={setActiveTab}
        xp={CURRENT_STUDENT.baseXp}
      />
      {activeTab === "discover" && <QuestDashboard />}
      {activeTab === "leaderboard" && <LeaderboardView />}
      {activeTab === "profile" && <ProfileView />}
    </>
  );
}

export default App;
