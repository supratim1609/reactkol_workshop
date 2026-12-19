import { useEffect } from "react";
import { Quest } from "../../types/quest";

interface QuestModalProps {
  quest: Quest | null;
  onClose: () => void;
  isJoined: boolean;
  onJoin: (id: string) => void;
  onLeave: (id: string) => void;
}

export function QuestModal({
  quest,
  onClose,
  isJoined,
  onJoin,
  onLeave,
}: QuestModalProps) {
  useEffect(() => {
    if (!quest) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [quest, onClose]);

  if (!quest) return null;
  const displayedParticipants =
    isJoined && quest.currentParticipants < quest.maxParticipants
      ? quest.currentParticipants + 1
      : quest.currentParticipants;
  const isFull = displayedParticipants >= quest.maxParticipants;

  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="quest-modal-title"
      onClick={onClose}
    >
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        <div className="card-meta">
          <div style={{ display: "flex", gap: "0.5rem" }}>
            <span className="badge">{quest.category}</span>
            <span className="xp-badge">+{quest.xpReward} XP</span>
          </div>
          <button type="button" className="btn" onClick={onClose}>
            ESC
          </button>
        </div>

        <h2 id="quest-modal-title" style={{ marginTop: "0.75rem" }}>
          {quest.title}
        </h2>
        <p className="card-summary" style={{ marginTop: "0.5rem" }}>
          {quest.description}
        </p>

        <div className="modal-grid">
          <div>
            <div className="brand-sub">Difficulty</div>
            <div>{quest.difficulty}</div>
          </div>
          <div>
            <div className="brand-sub">Deadline</div>
            <div>{quest.deadline}</div>
          </div>
          <div>
            <div className="brand-sub">Organizer</div>
            <div>{quest.organizer}</div>
          </div>
          <div>
            <div className="brand-sub">Capacity</div>
            <div>
              {displayedParticipants} / {quest.maxParticipants} participants
            </div>
          </div>
        </div>

        {isJoined ? (
          <button
            type="button"
            className="btn"
            onClick={() => onLeave(quest.id)}
            aria-label={`Leave ${quest.title}`}
          >
            Joined · Leave Quest
          </button>
        ) : (
          <button
            type="button"
            className="btn"
            onClick={() => onJoin(quest.id)}
            disabled={isFull}
            aria-label={`Join ${quest.title}`}
          >
            {isFull ? "Quest Full" : "Join Quest"}
          </button>
        )}
      </div>
    </div>
  );
}
