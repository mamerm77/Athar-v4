# Firestore Security Rules — Draft Reference (Brief 125)

> **DRAFT DOCS ONLY — NOT DEPLOYED.**
> No live `firestore.rules` file is active, no Firebase project/keys are provisioned, and no backend writes are enabled in ATHAR (`local-first` default). Before any future deployment, rules must be authored via `firestore-rules-author`, audited with the Firebase Emulator Suite, and explicitly signed off by Arwa + Security.

## Security Design Principles
1. **Default-deny catch-all** (`allow read, write: if false;` on `/{document=**}`).
2. **Owner-only private user records** (`/users/{uid}` and private subcollections).
3. **Zero client-writable privilege/role fields**: `role`, `roles`, `isAdmin`, `isModerator`, `verified`, `trustLevel`, and `banned` may ONLY be written by trusted server Admin SDK (and moderator checks read Firebase Auth custom claims `request.auth.token.moderator == true`, never a client-editable document field).
4. **Append-only reports** (authenticated user creates with `status == 'open'`, `reporterUid == request.auth.uid`; only moderators read/update/resolve).
5. **Strict schema, type, and size caps** to block resource exhaustion and malformed writes.
6. **Child-safety & women-lockdown defaults**: `visibility` defaults to `'private'`; private profiles cannot be read or listed by non-owners even by direct ID.

## Draft Rules (Reference Only)
```cel
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {

    function signedIn() {
      return request.auth != null;
    }
    function isOwner(uid) {
      return signedIn() && request.auth.uid == uid;
    }
    function isModerator() {
      return signedIn() && request.auth.token.moderator == true;
    }
    function isAdmin() {
      return signedIn() && request.auth.token.admin == true;
    }
    function noPrivilegedKeysOnCreate() {
      return !request.resource.data.keys().hasAny([
        'role', 'roles', 'isAdmin', 'isModerator', 'verified', 'trustLevel', 'banned'
      ]);
    }
    function noPrivilegedKeysOnUpdate() {
      return !request.resource.data.diff(resource.data).affectedKeys().hasAny([
        'role', 'roles', 'isAdmin', 'isModerator', 'verified', 'trustLevel', 'banned', 'createdAt', 'ownerUid'
      ]);
    }

    // Owner-only private profile & preferences
    match /users/{uid} {
      allow read: if isOwner(uid) || isModerator();
      allow create: if isOwner(uid)
        && request.resource.data.ownerUid == uid
        && request.resource.data.visibility in ['private', 'circle']
        && request.resource.data.displayName is string
        && request.resource.data.displayName.size() >= 1
        && request.resource.data.displayName.size() <= 40
        && noPrivilegedKeysOnCreate();
      allow update: if isOwner(uid)
        && request.resource.data.visibility in ['private', 'circle']
        && noPrivilegedKeysOnUpdate();
      allow delete: if isOwner(uid) || isAdmin();

      // Private user state (khatmah, fawasil, bookmarks, settings) — never readable by moderators
      match /private/{docId} {
        allow read, write: if isOwner(uid);
      }
    }

    // Riyad posts — public feed remains gated; server-side moderation controls status
    match /posts/{postId} {
      allow read: if (resource.data.status == 'published' && resource.data.visibility == 'public')
        || (signedIn() && resource.data.authorUid == request.auth.uid)
        || isModerator();
      allow create: if signedIn()
        && request.resource.data.authorUid == request.auth.uid
        && request.resource.data.status == 'pending'
        && request.resource.data.body is string
        && request.resource.data.body.size() >= 1
        && request.resource.data.body.size() <= 2000
        && noPrivilegedKeysOnCreate();
      allow update: if isModerator()
        && request.resource.data.status in ['pending', 'published', 'hidden', 'removed'];
      allow delete: if (signedIn() && resource.data.authorUid == request.auth.uid) || isModerator();
    }

    // Append-only abuse/content reports
    match /reports/{reportId} {
      allow read, update: if isModerator();
      allow create: if signedIn()
        && request.resource.data.reporterUid == request.auth.uid
        && request.resource.data.status == 'open'
        && request.resource.data.targetId is string
        && request.resource.data.reason is string
        && request.resource.data.reason.size() >= 3
        && request.resource.data.reason.size() <= 500
        && noPrivilegedKeysOnCreate();
      allow delete: if isAdmin();
    }

    // Immutable audit trail — Admin SDK writes only; admin/moderator read-only
    match /audit_log/{entryId} {
      allow read: if isModerator() || isAdmin();
      allow write: if false;
    }

    // Default-deny catch-all
    match /{document=**} {
      allow read, write: if false;
    }
  }
}
```
