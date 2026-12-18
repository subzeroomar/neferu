# Team feature split

Each member builds and runs their slice under a root-level folder with its own `frontend/` and `backend/`. Integrate the three apps after the feature owners finish and verify their work.

## Omar

- Accounts: registration, login, logout, session restore.
- Profiles: public profile search/view and editing.
- Communities: create, search, join, leave.
- Bonus: email-based 2FA.
- Database owner: existing MongoDB, schemas, indexes, and connection settings stay with Omar.

## Ali

- Posts: create, view, edit, delete.
- Home/community feed, vote, sort, pagination.
- Base feature: AI post summaries.
- Bonus: deployment lead and integration coordinator.

## Hagar

- Comments and nested replies; edit/delete comments.
- Creator moderation for posts/comments.
- Bonus: private/group chat using Socket.IO.

Shared contract: `/api` prefix; authenticated API calls use the HTTP-only `token` cookie or a bearer JWT whose `id` is the shared User ObjectId. Feature schema changes require Omar's coordination.
