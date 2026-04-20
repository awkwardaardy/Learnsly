# types/

Shared TypeScript types and interfaces used across the project.

Put a type here when it's referenced in more than one file. Types that are only used inside a single file can stay co-located there.

**Naming:** camelCase files grouped by domain (`content.ts` for Topic/Lesson/Challenge, `progress.ts` for UserProgress).  
**Types, not classes:** Prefer `type` and `interface` over `class`. Use discriminated unions for variants (e.g. the `Challenge` type).
