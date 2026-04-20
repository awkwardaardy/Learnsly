# Learnsly

## Project Overview

An iOS app built with **Expo** and **React Native** in **TypeScript**. Learnsly is a Duolingo-style app that gamifies learning History — replacing language lessons with historical topics, events, and figures.

## Core Features

- **Streaks** — daily engagement tracking to encourage habit formation
- **Scores** — points earned per lesson/challenge
- **Challenges** — quiz-style interactions (multiple choice, fill-in-the-blank, timelines, etc.)

## Tech Stack

- **Framework**: Expo (managed workflow)
- **Language**: TypeScript
- **Platform target**: iOS
- **Preview**: Expo Go on iPhone (physical device)

## Planned Structure

### Screens

| Screen        | Route                    | Purpose                                                                  |
| ------------- | ------------------------ | ------------------------------------------------------------------------ |
| Home          | `/(tabs)/`               | Topic grid — shows all history units with completion state               |
| Lesson Intro  | `/lesson/[id]`           | Summary of the lesson before starting (title, # of questions, XP reward) |
| Challenge     | `/lesson/[id]/challenge` | The active quiz screen — one challenge at a time                         |
| Lesson Result | `/lesson/[id]/result`    | End-of-lesson summary (score, XP earned, streak update)                  |
| Progress      | `/(tabs)/progress`       | User's streak calendar, total XP, and completed lessons                  |
| Profile       | `/(tabs)/profile`        | Display name, settings, reset progress                                   |

### Navigation Structure

```
Root Stack
└── (tabs)                    ← Tab bar: Learn | Progress | Profile
    ├── index                 ← Home (topic grid)
    ├── progress              ← Progress tab
    └── profile               ← Profile tab
└── lesson/[id]               ← Lesson Intro (pushes onto stack, hides tab bar)
    └── challenge             ← Active challenge screen
    └── result                ← Lesson result screen
```

The tab bar is hidden during an active lesson so it doesn't distract from the quiz flow. The lesson stack sits outside the tabs so navigating back from a lesson always returns to Home.

### Data Model

```ts
// A top-level history unit (e.g. "Ancient Rome", "World War II")
type Topic = {
  id: string;
  title: string;
  era: string; // e.g. "27 BC – 476 AD"
  imageUrl: string;
  lessons: Lesson[];
};

// A single lesson within a topic — a sequence of challenges
type Lesson = {
  id: string;
  topicId: string;
  title: string; // e.g. "The Fall of Rome"
  xpReward: number;
  challenges: Challenge[];
};

// A single quiz question — union of supported challenge types
type Challenge = MultipleChoiceChallenge | FillInTheBlankChallenge | TimelineChallenge;

type MultipleChoiceChallenge = {
  type: 'multiple-choice';
  id: string;
  question: string;
  options: string[];
  correctIndex: number;
};

type FillInTheBlankChallenge = {
  type: 'fill-in-the-blank';
  id: string;
  prompt: string; // e.g. "The Roman Empire fell in ___."
  answer: string;
};

type TimelineChallenge = {
  type: 'timeline';
  id: string;
  instruction: string; // e.g. "Put these events in order"
  events: { id: string; label: string }[];
  correctOrder: string[]; // ordered event ids
};

// Persisted user state (stored locally with AsyncStorage)
type UserProgress = {
  displayName: string;
  totalXP: number;
  streakDays: number;
  lastActivityDate: string; // ISO date string — used to calculate streak
  completedLessons: CompletedLesson[];
};

type CompletedLesson = {
  lessonId: string;
  completedAt: string; // ISO date string
  score: number; // correct answers / total challenges
  xpEarned: number;
};
```

All content (topics, lessons, challenges) starts as **static local data** (a TypeScript file). `UserProgress` is the only thing persisted to device storage. A backend/database can be introduced later once the core loop is proven.

---

## Conventions

### Naming

| Thing                     | Style                        | Example                     |
| ------------------------- | ---------------------------- | --------------------------- |
| Component files & exports | PascalCase                   | `StreakBadge.tsx`           |
| Screen files & exports    | PascalCase + `Screen` suffix | `LessonIntroScreen.tsx`     |
| Hook files & exports      | camelCase + `use` prefix     | `useStreak.ts`              |
| Utility / lib files       | camelCase                    | `dateUtils.ts`              |
| Type files                | camelCase                    | `content.ts`, `progress.ts` |
| Constants files           | camelCase                    | `colors.ts`                 |
| Constant values           | SCREAMING_SNAKE_CASE         | `PRIMARY_COLOR`             |
| Functions & variables     | camelCase                    | `calculateScore()`          |

### File Organisation

```
app/           Expo Router route files only — thin, import from screens/
components/    Reusable UI — no business logic, no global state access
screens/       Full-page components, one per route
hooks/         Custom hooks (stateful logic, no JSX)
lib/           Pure utility functions (no React)
types/         Shared TypeScript types and interfaces
constants/     Colors, spacing, config values
```

- Route files in `app/` import and render from `screens/`. They should contain almost no logic.
- If a component is only ever used by one screen, it can live in `components/` but is allowed to live alongside the screen file — use judgement.
- No barrel (`index.ts`) files unless a folder grows large enough that imports become painful.

### TypeScript Style

- **Prefer `type` over `interface`** for data shapes. Use `interface` only when you need declaration merging (rare).
- **Discriminated unions** for variants — every `Challenge` has a `type` field that narrows the shape. Never use optional fields to represent variants.
- **No `any`** — if the type is truly unknown use `unknown` and narrow it explicitly.
- **No non-null assertions (`!`)** — handle the null/undefined case explicitly.
- **Explicit return types** on exported functions; inferred types are fine for internal/local functions.
- Props types are defined inline above the component they belong to, not in a separate `types/` file (unless shared across multiple components).

### General

- No comments explaining _what_ code does — name things clearly instead. Comments are for _why_ (workarounds, non-obvious constraints).
- Favour small, focused files over large ones. If a file exceeds ~150 lines, consider splitting it.
- `StyleSheet.create()` for all React Native styles — keeps styles out of JSX and enables optimisation.

---

## Developer Notes

- The developer is new to React Native — prefer clear, idiomatic patterns with minimal magic
- Favor Expo SDK libraries over bare React Native modules for compatibility with Expo Go
- Avoid bare workflow features or native modules that require `expo prebuild` / ejecting
- Keep components simple and well-named; avoid premature abstraction
