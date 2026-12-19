import { Quest } from "../../types/quest";

interface QuestCardProps {
  quest: Quest;
  onSelect: (quest: Quest) => void;
  isJoined: boolean;
  onJoin: (id: string) => void;
  onLeave: (id: string) => void;
}

export function QuestCard({
  quest,
  onSelect,
  isJoined,
  onJoin,
  onLeave,
}: QuestCardProps) {
  const displayedParticipants =
    isJoined && quest.currentParticipants < quest.maxParticipants
      ? quest.currentParticipants + 1
      : quest.currentParticipants;
  const pct = Math.round(
    (displayedParticipants / quest.maxParticipants) * 100
  );
  const isFull = displayedParticipants >= quest.maxParticipants;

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
            {displayedParticipants}/{quest.maxParticipants} joined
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
          <div style={{ display: "flex", gap: "0.5rem" }}>
            {isJoined ? (
              <button
                type="button"
                className="btn"
                onClick={() => onLeave(quest.id)}
                aria-label={`Leave ${quest.title}`}
              >
                Joined · Leave
              </button>
            ) : (
              <button
                type="button"
                className="btn"
                onClick={() => onJoin(quest.id)}
                disabled={isFull}
                aria-label={`Join ${quest.title}`}
              >
                {isFull ? "Full" : "Join"}
              </button>
            )}
            <button
              type="button"
              className="btn"
              onClick={() => onSelect(quest)}
            >
              Details →
            </button>
          </div>
        </div>
      </div>
    </article>
  );
}
