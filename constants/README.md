# constants/

App-wide constant values: colours, spacing, font sizes, config, and any magic numbers that are referenced in multiple places.

**Naming:** camelCase files by concern (`colors.ts`, `spacing.ts`, `config.ts`). Values inside are SCREAMING_SNAKE_CASE (`PRIMARY_COLOR`, `BASE_SPACING`).  
**No logic:** If a file in here has an `if` statement, it probably belongs in `lib/` instead.
