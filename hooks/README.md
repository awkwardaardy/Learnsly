# hooks/

Custom React hooks — logic that uses React primitives (useState, useEffect, useContext, etc.) but doesn't render anything.

Extract logic into a hook when the same stateful behaviour is needed in more than one place, or when a component is getting too large.

**Naming:** camelCase, always prefixed with `use` (`useStreak.ts`, `useLessonProgress.ts`).  
**No JSX:** Hooks are plain TypeScript — if a file has JSX it belongs in `components/` or `screens/`.
