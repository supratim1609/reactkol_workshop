import { SAMPLE_LEADERBOARD } from "../../data/quests";

interface LeaderboardViewProps {
  totalXp: number;
  questsCompleted: number;
}

export function LeaderboardView({
  totalXp,
  questsCompleted,
}: LeaderboardViewProps) {
  const leaderboard = SAMPLE_LEADERBOARD.map((entry) =>
    entry.id === "stu-you"
      ? { ...entry, xp: totalXp, questsCompleted }
      : entry
  ).sort((a, b) => b.xp - a.xp);

  return (
    <main className="container">
      <section className="panel">
        <p className="kicker">Campus Leaderboard</p>
        <h2>Top Quest Hunters</h2>
        <div style={{ display: "grid", gap: "0.75rem", marginTop: "1rem" }}>
          {leaderboard.map((entry, idx) => (
            <div
              key={entry.id}
              className="card"
              style={{ flexDirection: "row", alignItems: "center", padding: "0.9rem 1.1rem" }}
            >
              <div>
                <strong style={{ fontFamily: "var(--font-mono)" }}>
                  #{idx + 1}
                </strong>{" "}
                <span>{entry.name}</span>{" "}
                <span style={{ color: "var(--dim)", fontSize: "0.82rem" }}>
                  {entry.handle}
                </span>
                {entry.id === "stu-you" && (
                  <span style={{ color: "var(--dim)", fontSize: "0.82rem" }}>
                    {" "}· {entry.questsCompleted} quests
                  </span>
                )}
              </div>
              <span className="xp-badge">{entry.xp} XP</span>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
