import { Quest } from "../../types/quest";

interface QuestCardProps {
  quest: Quest;
  onSelect: (quest: Quest) => void;
}

export function QuestCard({ quest, onSelect }: QuestCardProps) {
  const pct = Math.round(
    (quest.currentParticipants / quest.maxParticipants) * 100
  );
  const isFull = quest.currentParticipants >= quest.maxParticipants;

  return (
    <article className="card">
      <div>
        <div className="card-meta">
          <span className="badge">{quest.category}</span>
          <span className="xp-badge">+{quest.xpReward} XP</span>
        </div>
        <h2>{quest.title}</h2>
        <p className="card-summary">{quest.summary}</p>
      </div>

      <div>
        <div className="card-meta" style={{ marginBottom: "0.35rem" }}>
          <span>{quest.difficulty}</span>
          <span>
            {quest.currentParticipants}/{quest.maxParticipants} joined
            {isFull ? " (Full)" : ""}
          </span>
        </div>
        <div
          style={{
            height: "6px",
            background: "var(--elevated)",
            border: "1.5px solid var(--ink)",
            borderRadius: "999px",
            overflow: "hidden",
            marginBottom: "0.85rem",
          }}
        >
          <div
            style={{
              width: `${Math.min(pct, 100)}%`,
              height: "100%",
              background: isFull ? "var(--violet)" : "var(--lime)",
            }}
          />
        </div>

        <div className="card-footer">
          <span>{quest.organizer}</span>
          <button
            type="button"
            className="btn"
            onClick={() => onSelect(quest)}
          >
            Details →
          </button>
        </div>
      </div>
    </article>
  );
}
