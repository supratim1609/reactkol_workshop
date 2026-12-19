import { useEffect, useState } from "react";
import { AppTab, Navbar } from "../components/Navbar";
import { CURRENT_STUDENT, QUESTS } from "../data/quests";
import { LeaderboardView } from "../features/leaderboard/LeaderboardView";
import { ProfileView } from "../features/profile/ProfileView";
import { QuestDashboard } from "../features/quests/QuestDashboard";
import { readStorage, writeStorage } from "../lib/storage";

const JOINED_QUESTS_STORAGE_KEY = "questboard_joined_ids";

export function App() {
  const [activeTab, setActiveTab] = useState<AppTab>("discover");
  const [joinedQuestIds, setJoinedQuestIds] = useState<string[]>(() => {
    const storedIds = readStorage<unknown>(JOINED_QUESTS_STORAGE_KEY, []);
    if (!Array.isArray(storedIds)) return [];

    return [...new Set(
      storedIds.filter(
        (id): id is string =>
          typeof id === "string" && QUESTS.some((quest) => quest.id === id)
      )
    )];
  });

  useEffect(() => {
    writeStorage(JOINED_QUESTS_STORAGE_KEY, joinedQuestIds);
  }, [joinedQuestIds]);

  const joinQuest = (id: string) => {
    const quest = QUESTS.find((item) => item.id === id);
    if (!quest) return;

    setJoinedQuestIds((currentIds) => {
      if (currentIds.includes(id)) return currentIds;
      if (quest.currentParticipants >= quest.maxParticipants) return currentIds;
      return [...currentIds, id];
    });
  };

  const leaveQuest = (id: string) => {
    setJoinedQuestIds((currentIds) =>
      currentIds.includes(id)
        ? currentIds.filter((questId) => questId !== id)
        : currentIds
    );
  };

  const totalXp =
    CURRENT_STUDENT.baseXp +
    QUESTS.filter((quest) => joinedQuestIds.includes(quest.id)).reduce(
      (sum, quest) => sum + quest.xpReward,
      0
    );

  return (
    <>
      <Navbar
        activeTab={activeTab}
        onTabChange={setActiveTab}
        xp={totalXp}
      />
      {(activeTab === "discover" || activeTab === "my-quests") && (
        <QuestDashboard
          joinedQuestIds={joinedQuestIds}
          myQuestsOnly={activeTab === "my-quests"}
          onJoin={joinQuest}
          onLeave={leaveQuest}
        />
      )}
      {activeTab === "leaderboard" && (
        <LeaderboardView
          totalXp={totalXp}
          questsCompleted={joinedQuestIds.length}
        />
      )}
      {activeTab === "profile" && <ProfileView />}
    </>
  );
}

export default App;
