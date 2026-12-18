import { CURRENT_STUDENT } from "../../data/quests";

export function ProfileView() {
  return (
    <main className="container">
      <section className="panel">
        <p className="kicker">Student Profile</p>
        <h2>{CURRENT_STUDENT.name}</h2>
        <p className="card-summary">
          {CURRENT_STUDENT.handle} · {CURRENT_STUDENT.major}
        </p>
        <div style={{ marginTop: "1rem" }}>
          <span className="xp-badge">{CURRENT_STUDENT.baseXp} Base XP</span>
        </div>
      </section>
    </main>
  );
}
