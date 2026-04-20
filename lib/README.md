# lib/

Pure utility functions and helpers — no React, no side effects.

Good candidates: date formatting, score calculation, streak logic, data transformation, AsyncStorage wrappers.

**Naming:** camelCase files grouped by concern (`dateUtils.ts`, `scoreUtils.ts`, `storage.ts`).  
**Pure where possible:** Functions here should be easy to unit test — given input X, return output Y, no surprises.
