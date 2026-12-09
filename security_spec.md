# Security Specification — Leaderboard Firestore Rules

## 1. Data Invariants
- Every document in `/leaderboard_entries/{entryId}` must have a valid alphanumeric/hyphen/underscore `entryId` (`<= 128` chars).
- Required and exclusive fields: `playerName`, `score`, `maxScore`, `percentage`, `letterGrade`, `durationSeconds`, `createdAt` (no shadow/extra fields).
- `playerName` must be a non-empty string (`1 <= size <= 60`).
- `maxScore` must be `100` (or legacy `30`), and `score` must be a number within `[0, maxScore]`.
- `percentage` must be a number within `[0, 100]`.
- `letterGrade` must be one of `['A', 'B', 'C', 'D', 'F']`.
- `durationSeconds` must be a number within `[0, 86400]`.
- `createdAt` must strictly equal `request.time`.
- Leaderboard entries are append-only: `update` and `delete` are permanently denied (`if false`) so scores cannot be altered or wiped.

## 2. Dirty Dozen Payloads (Must be Rejected with PERMISSION_DENIED)
1. Shadow field injection (`extraAdmin: true`) on create.
2. Missing required field (`playerName` omitted).
3. Empty `playerName` (`""`) or oversized `playerName` (`> 60` chars).
4. Invalid `entryId` (`../admin` or `> 128` chars).
5. Out-of-bounds `score` (`-1` or `101` or `"87"` string).
6. Wrong `maxScore` (`50` instead of `100`).
7. Out-of-bounds `percentage` (`150`).
8. Invalid `letterGrade` (`"S+"`).
9. Negative `durationSeconds` (`-5`) or exceeding 24h (`90000`).
10. Client-forged `createdAt` timestamp (not equal to `request.time`).
11. Attempting `update` on an existing `/leaderboard_entries/{entryId}` document.
12. Attempting `delete` on an existing `/leaderboard_entries/{entryId}` document.
