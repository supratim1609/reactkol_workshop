import { useMemo, useState } from "react";
import { QUESTS, QUEST_CATEGORIES } from "../../data/quests";
import { Quest } from "../../types/quest";
import { QuestCard } from "./QuestCard";
import { QuestModal } from "./QuestModal";

export function QuestDashboard() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [activeQuest, setActiveQuest] = useState<Quest | null>(null);

  const filteredQuests = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return QUESTS.filter((quest) => {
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
  }, [searchQuery, selectedCategory]);

  return (
    <main className="container">
      <section className="hero">
        <p className="kicker">Campus Challenge Feed · {filteredQuests.length} Quests</p>
        <h1>Your campus. Your quests. Your progress.</h1>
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
            />
          ))}
        </section>
      ) : (
        <section className="panel" style={{ textAlign: "center" }}>
          <p className="kicker">No matching quests</p>
          <h2>Nothing matched your current filters.</h2>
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

      <QuestModal quest={activeQuest} onClose={() => setActiveQuest(null)} />
    </main>
  );
}
