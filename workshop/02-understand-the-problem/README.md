# 02 · Understand the Problem (17–21 min)

- **State**: `NOT JOINED` → `JOINED`
- **Data Structure**: Store joined quest IDs (`string[]`), not duplicate `Quest` objects.
- **Invariants**: No double-join, no joining full quests, no duplicate XP.
- **Derived State**: Calculate XP from `CURRENT_STUDENT.baseXp` + joined quest rewards.
