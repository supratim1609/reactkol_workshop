export type AppTab = "discover" | "my-quests" | "leaderboard" | "profile";

interface NavbarProps {
  activeTab: AppTab;
  onTabChange: (tab: AppTab) => void;
  xp: number;
}

export function Navbar({ activeTab, onTabChange, xp }: NavbarProps) {
  return (
    <header className="header">
      <div className="container header-inner">
        <div className="brand">
          <div className="brand-badge">QB</div>
          <div>
            <div className="brand-title">QuestBoard</div>
            <div className="brand-sub">Your campus. Your quests.</div>
          </div>
        </div>

        <nav className="nav-tabs" aria-label="Primary">
          {(["discover", "my-quests", "leaderboard", "profile"] as const).map((tab) => (
            <button
              key={tab}
              type="button"
              className={`nav-tab ${activeTab === tab ? "active" : ""}`}
              onClick={() => onTabChange(tab)}
            >
              {tab.charAt(0).toUpperCase() + tab.slice(1)}
            </button>
          ))}
        </nav>

        <div className="xp-pill">{xp} XP</div>
      </div>
    </header>
  );
}
