# screens/

Full-page components that map to a route in `app/`.

The files in `app/` are thin route entry points — they import and render the screen component from here. This keeps Expo Router's file-based routing separate from the actual screen logic and makes screens easier to test and reuse.

**Pattern:**

```
app/lesson/[id].tsx          ← route file, imports ↓
screens/LessonIntroScreen.tsx ← actual screen component
```

**Naming:** PascalCase, always suffixed with `Screen` (`LessonIntroScreen.tsx`).
