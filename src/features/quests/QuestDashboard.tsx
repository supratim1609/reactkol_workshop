import { useMemo, useState } from "react";
import { QUESTS, QUEST_CATEGORIES } from "../../data/quests";
import { Quest } from "../../types/quest";
import { QuestCard } from "./QuestCard";
import { QuestModal } from "./QuestModal";

interface QuestDashboardProps {
  joinedQuestIds: string[];
  myQuestsOnly: boolean;
  onJoin: (id: string) => void;
  onLeave: (id: string) => void;
}

export function QuestDashboard({
  joinedQuestIds,
  myQuestsOnly,
  onJoin,
  onLeave,
}: QuestDashboardProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [activeQuest, setActiveQuest] = useState<Quest | null>(null);

  const filteredQuests = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return QUESTS.filter((quest) => {
      if (myQuestsOnly && !joinedQuestIds.includes(quest.id)) return false;
      const matchesCat =
        selectedCategory === "All" || quest.category === selectedCategory;
      if (!matchesCat) return false;
      if (!q) return true;
      return (
        quest.title.toLowerCase().includes(q) ||
        quest.summary.toLowerCase().includes(q) ||
        quest.organizer.toLowerCase().includes(q) ||
        quest.tags.some((t) => t.toLowerCase().includes(q))
      );
    });
  }, [searchQuery, selectedCategory, myQuestsOnly, joinedQuestIds]);

  return (
    <main className="container">
      <section className="hero">
        <p className="kicker">
          {myQuestsOnly ? "My Quests" : "Campus Challenge Feed"} · {filteredQuests.length} Quests
        </p>
        <h1>{myQuestsOnly ? "Your joined quests" : "Your campus. Your quests. Your progress."}</h1>
        <p>
          Discover challenges, earn XP, and level up across engineering,
          wellness, and community quests.
        </p>
      </section>

      <section className="controls">
        <input
          type="search"
          className="search-input"
          aria-label="Search quests"
          placeholder="Search quests, organizers, or #tags..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
        />

        <div className="filter-group" role="group" aria-label="Category filter">
          {QUEST_CATEGORIES.map((category) => (
            <button
              key={category}
              type="button"
              className={`pill ${selectedCategory === category ? "active" : ""}`}
              onClick={() => setSelectedCategory(category)}
            >
              {category}
            </button>
          ))}
        </div>
      </section>

      {filteredQuests.length > 0 ? (
        <section className="grid" aria-label="Quests">
          {filteredQuests.map((quest) => (
            <QuestCard
              key={quest.id}
              quest={quest}
              onSelect={setActiveQuest}
              isJoined={joinedQuestIds.includes(quest.id)}
              onJoin={onJoin}
              onLeave={onLeave}
            />
          ))}
        </section>
      ) : (
        <section className="panel" style={{ textAlign: "center" }}>
          <p className="kicker">
            {myQuestsOnly && joinedQuestIds.length === 0
              ? "No quests joined"
              : "No matching quests"}
          </p>
          <h2>
            {myQuestsOnly && joinedQuestIds.length === 0
              ? "Join a quest to see it here."
              : "Nothing matched your current filters."}
          </h2>
          <button
            type="button"
            className="btn"
            onClick={() => {
              setSearchQuery("");
              setSelectedCategory("All");
            }}
          >
            Reset filters
          </button>
        </section>
      )}

      <QuestModal
        quest={activeQuest}
        onClose={() => setActiveQuest(null)}
        isJoined={activeQuest ? joinedQuestIds.includes(activeQuest.id) : false}
        onJoin={onJoin}
        onLeave={onLeave}
      />
    </main>
  );
}
