needs: 000060
gate: port/gates/go.sh passport
mode: yolo
commit: feat(passport): issue and revoke access tokens
---
Extend `api-go/passport/`: issue tokens in the same format as Laravel Passport personal access tokens, so that tokens issued by Go are accepted by the PHP API.

Read how PHP logs a user in: search `api/packages/auth/src` for `createToken` and read the login controller and service around it (only those functions).

Build:
1. `Issue(ctx, user, name, scopes)`: inserts the `oauth_access_tokens` row (40 hex character id, client id of the tenant's personal access client, name, scopes as JSON, expiry as PHP configures it) and returns an RS256 JWT with the same claims and the same header as Passport.
2. `Revoke(ctx, jti)` and `RevokeAll(ctx, userID)`.
3. Password check compatible with Laravel hashes (bcrypt `$2y$`; treat `$2y$` as `$2a$`), in `passport.CheckPassword`.

Tests: issue then verify round trip; revoked token is rejected; a bcrypt hash produced by PHP (hard-code one generated for the password `secret`: find one in the PHP factories or seeders) verifies; the token of tenant A fails on tenant B.
