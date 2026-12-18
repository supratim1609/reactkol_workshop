# 05 · Build the Product (32–47 min)

Use these **3 token-efficient prompts** one by one. Review each diff before moving to the next.

## Prompt 1 — Join/Leave + Invariants
```text
In src/app/App.tsx, src/features/quests/QuestCard.tsx, and src/features/quests/QuestModal.tsx:
1. Track joinedQuestIds as string[] in App.tsx.
2. Add joinQuest(id) and leaveQuest(id) handlers.
3. Enforce invariants: ignore if already joined, and block joining if currentParticipants >= maxParticipants.
4. Derive totalXp = CURRENT_STUDENT.baseXp + sum of joined quests' xpReward, and pass it to Navbar.
```

## Prompt 2 — localStorage Persistence
```text
In src/app/App.tsx, use readStorage and writeStorage from src/lib/storage.ts to persist joinedQuestIds under the key "questboard_joined_ids". Ensure joined quests and totalXp survive a full page reload.
```

## Prompt 3 — My Quests Tab + Empty State + Live Leaderboard
```text
In src/components/Navbar.tsx, src/app/App.tsx, and src/features/leaderboard/LeaderboardView.tsx:
1. Add a "My Quests" tab showing only joined quests, with a clear empty state when 0 quests are joined.
2. Pass totalXp and joinedQuestIds.length to LeaderboardView so "Alex Rivera (You)" updates and sorts dynamically by XP.
```
