# MakX CRUNCH Security Specification

## 1. Data Invariants

1. `storyPanels/{panelId}` metadata is publicly readable so all visitors see the MakX Story Gallery, but only verified brand admins (`request.auth.token.email_verified == true` matching the bootstrapped owner email or `/admins/{uid}`) may create, update, or delete panels.
2. `storyMedia/{mediaId}` stores compressed uploaded image data URLs capped strictly at `750,000` bytes with validated MIME types (`image/webp`, `image/jpeg`, `image/png`) and owner UID integrity.
3. `inquiries/{inquiryId}` accepts validated public `create` submissions strictly with `status == 'new'` and `createdAt == request.time`. Reading, listing, updating, and deleting inquiries is strictly restricted to verified admins to isolate sender PII (`email`, `phone`).
4. `admins/{adminId}` is console-managed only (`allow write: if false`). Users may read only their own membership doc or admins may read.
5. `ownerUid` and `createdAt` are immortal fields after creation. All updates use explicit `affectedKeys().hasOnly(...)` action branches wrapped by `isValid[Entity]`.

## 2. Adversarial "Dirty Dozen" Payloads

1. Unauthenticated `create` on `/storyPanels/hack1` -> **DENY**
2. Signed-in non-admin `create` on `/storyPanels/hack2` -> **DENY**
3. Spoofed admin email with `email_verified: false` attempting `delete` on `/storyPanels/p1` -> **DENY**
4. Admin `create` on `/storyPanels/p1` with shadow field `isFeatured: true` -> **DENY**
5. Admin `create` on `/storyPanels/p1` with spoofed `ownerUid: "someone-else"` -> **DENY**
6. Admin `create` on `/storyMedia/m1` with `dataUrl` exceeding `750000` bytes or `data:text/html` -> **DENY**
7. Admin `update` on `/storyPanels/p1` mutating `createdAt` or `ownerUid` -> **DENY**
8. Public `get` or `list` on `/inquiries` (PII leak attempt) -> **DENY**
9. Signed-in non-admin `list` on `/inquiries` (PII leak attempt) -> **DENY**
10. Public `create` on `/inquiries/inq1` setting `status: "reviewed"` instead of `"new"` -> **DENY**
11. Public `create` on `/inquiries/inq2` with invalid email or shadow field `isSpam: false` -> **DENY**
12. Non-admin `create` on `/admins/{uid}` (self-assigned role escalation) -> **DENY**
