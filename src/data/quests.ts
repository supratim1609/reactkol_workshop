import { LeaderboardEntry, Quest, StudentProfile } from "../types/quest";

export const QUEST_CATEGORIES = [
  "All",
  "Code",
  "Hackathon",
  "Wellness",
  "Community",
  "Career",
] as const;

export const CURRENT_STUDENT: StudentProfile = {
  id: "stu-you",
  name: "Alex Rivera",
  handle: "@arivera",
  major: "Computer Science '27",
  baseXp: 450,
};

export const SAMPLE_LEADERBOARD: LeaderboardEntry[] = [
  { id: "stu-1", name: "Maya Lin", handle: "@mlin", xp: 1420, questsCompleted: 9 },
  { id: "stu-2", name: "Devon Brooks", handle: "@dbrooks", xp: 1180, questsCompleted: 7 },
  { id: "stu-3", name: "Priya Nair", handle: "@pnair", xp: 940, questsCompleted: 6 },
  { id: "stu-you", name: "Alex Rivera (You)", handle: "@arivera", xp: 450, questsCompleted: 3 },
];

export const QUESTS: Quest[] = [
  {
    id: "q-01",
    title: "Ship Your First PR",
    summary: "Find a good-first-issue in a campus open-source repo and get a pull request merged.",
    description:
      "Pick any student-maintained repository, fix a real bug or docs gap, write a clean commit message, and survive code review without force-pushing main.",
    category: "Code",
    difficulty: "Easy",
    xpReward: 150,
    maxParticipants: 40,
    currentParticipants: 28,
    deadline: "2026-10-20",
    organizer: "Open Source Club",
    tags: ["Git", "Open Source", "PR"],
  },
  {
    id: "q-02",
    title: "Touch Some Grass",
    summary: "Step away from your terminal for 45 minutes and walk the campus botanical loop.",
    description:
      "Zero screens, zero Slack, zero Stack Overflow. Bonus points if you don't mentally debug a race condition while looking at a tree.",
    category: "Wellness",
    difficulty: "Easy",
    xpReward: 100,
    maxParticipants: 100,
    currentParticipants: 64,
    deadline: "2026-10-18",
    organizer: "CS Wellness Guild",
    tags: ["Outdoors", "Reset", "IRL"],
  },
  {
    id: "q-03",
    title: "Build Something That Moves",
    summary: "Create a physical or canvas-based interactive prototype that responds to real input.",
    description:
      "Whether it's an Arduino servo, a WebGL physics toy, or a 60fps CSS spring—make something on screen or on a desk actually move.",
    category: "Code",
    difficulty: "Medium",
    xpReward: 250,
    maxParticipants: 25,
    currentParticipants: 25,
    deadline: "2026-10-25",
    organizer: "Robotics & Creative Tech",
    tags: ["Hardware", "Canvas", "Motion"],
  },
  {
    id: "q-04",
    title: "Survive a 24-Hour Hackathon",
    summary: "Form a team, ship a working demo by Sunday morning, and present without crashing.",
    description:
      "Free cold brew, questionable sleep schedules, and 24 hours to turn a whiteboard sketch into a live demo.",
    category: "Hackathon",
    difficulty: "Boss",
    xpReward: 500,
    maxParticipants: 60,
    currentParticipants: 52,
    deadline: "2026-10-27",
    organizer: "Campus Hackathon Committee",
    tags: ["Hackathon", "Demo", "Team"],
  },
  {
    id: "q-05",
    title: "Explain Recursion Without Crying",
    summary: "Teach base cases and call stacks to a first-year student in under 10 minutes.",
    description:
      "If you can't explain it without saying 'it just calls itself until it stops', you owe the lab a box of donuts.",
    category: "Community",
    difficulty: "Medium",
    xpReward: 200,
    maxParticipants: 20,
    currentParticipants: 14,
    deadline: "2026-10-22",
    organizer: "ACM Peer Mentors",
    tags: ["Teaching", "CS101", "Mentorship"],
  },
  {
    id: "q-06",
    title: "Fix That One Bug",
    summary: "Track down the flaky state bug you've been ignoring for three weeks and write a test.",
    description:
      "Reproduce it deterministically, inspect the root cause, fix it cleanly, and add a regression test so it never comes back.",
    category: "Code",
    difficulty: "Hard",
    xpReward: 300,
    maxParticipants: 30,
    currentParticipants: 19,
    deadline: "2026-10-29",
    organizer: "DevEx Society",
    tags: ["Debugging", "Testing", "Quality"],
  },
  {
    id: "q-07",
    title: "Attend a Tech Meetup",
    summary: "Show up to an evening engineering talk on campus and ask at least one real question.",
    description:
      "Meet builders outside your own friend group, listen to a lightning talk, and stay for the pizza.",
    category: "Community",
    difficulty: "Easy",
    xpReward: 120,
    maxParticipants: 80,
    currentParticipants: 47,
    deadline: "2026-10-24",
    organizer: "Founders & Builders",
    tags: ["Networking", "Talks", "Community"],
  },
  {
    id: "q-08",
    title: "Build a Personal Portfolio",
    summary: "Deploy a fast, accessible portfolio site showcasing two real projects and clean writing.",
    description:
      "No 'coming soon' placeholders. Ship a real URL with project write-ups, architecture notes, and working links.",
    category: "Career",
    difficulty: "Medium",
    xpReward: 220,
    maxParticipants: 50,
    currentParticipants: 33,
    deadline: "2026-11-02",
    organizer: "Career & Industry Office",
    tags: ["Portfolio", "Web", "Career"],
  },
];
