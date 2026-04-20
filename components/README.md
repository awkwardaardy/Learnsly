# components/

Reusable UI pieces that are not tied to any specific screen.

A component belongs here if it could reasonably appear on more than one screen — buttons, cards, progress bars, icons, etc.

**Naming:** PascalCase files and exports (`StreakBadge.tsx`, not `streakBadge.tsx`).  
**No business logic:** Components receive data via props and emit events via callbacks. They don't fetch data or read from global state directly.
