# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

- `npm run dev`: Vite dev server
- `npm run build`: type-check (`tsc -b`) then production build. This is the only type-check command.
- `npm run lint`: ESLint (flat config in `eslint.config.js`)
- `npx prettier --write <files>`: formatting (single quotes, semicolons, printWidth 100)

There is no test suite.

The app needs a `.env` with the `VITE_FIREBASE_*` keys (see `.env.example`). Firestore security rules live in `firestore.rules`. They must be published to the Firebase project by hand, or with `firebase deploy --only firestore:rules`.

## Stack

React 19, TypeScript (strict unused-locals/params, `verbatimModuleSyntax`, so use `import type` for types), Vite, Tailwind CSS 4, Firebase Auth + Firestore, react-router-dom 7, react-hook-form + zod. The `@/` import alias points to `src/`.

## Architecture

**Layers:** `src/api/*Api.ts` (raw Firebase calls) → `src/hooks/use*.ts` (bind the API to the current user) → `pages/` and `components/`. Components never import Firebase directly. Firebase is initialized in `src/lib/firebase.ts`.

**Data model.** All data is nested under the user, and `firestore.rules` allows access only when `request.auth.uid == uid`:

```
users/{uid}                                  { uid, name, email, createdAt, avatar? }
users/{uid}/topics/{topicId}                 { title, description, noteCount, createdAt, updatedAt }
users/{uid}/topics/{topicId}/notes/{noteId}  { title, content, createdAt, updatedAt }
```

**Invariants that span files:**
- Every note create, update or delete in `notesApi.ts` uses a `writeBatch`, which also updates the parent topic's `noteCount` (`increment(±1)`) and `updatedAt`. Topic lists are ordered by `updatedAt desc`, so writes that skip this break sorting and counts.
- `deleteTopic` fetches the topic's notes and deletes them in the same batch as the topic, because Firestore does not cascade deletes.
- Snapshot mappers (`toTopic` and `toNote`) read with `serverTimestamps: 'estimate'` and convert `Timestamp` to `Date | null` with `toDate` from `topicsApi.ts`.
- API functions log the error and rethrow it. The UI turns errors into messages with `utils/firestoreErrors.ts` (`getFirestoreErrorMessage(error, action)`) and `utils/authErrors.ts`.

**Realtime hooks pattern** (`useTopics`, `useTopic`, `useNotes`, `useProfile`): `useEffect` returns the `onSnapshot` unsubscribe function. The state stores a `key` (for example `uid/topicId`) beside the data, and the hook derives `loading` as `key !== state.key`. This avoids stale data when the route or user changes without calling `setState` synchronously in the effect. Follow this pattern for new subscriptions.

**Auth:** `AuthProvider` wraps `onAuthStateChanged`. Firebase mutates the `User` object in place (for example after `updateProfile`), so call `refreshUser()` from the context after such changes to re-render consumers. Routing (`src/app/App.tsx`) uses `GuestRoute` (login and register) and `ProtectedRoute` (home and `/topic/:id`), with lazy-loaded pages. Redirects after login and register happen in `GuestRoute`, not in the form handlers.

**Avatars** are resized in the browser to a 256×256 JPEG data URL (`utils/resizeImage.ts`) and stored in the `users/{uid}` doc. Firebase Storage is not used. When there is no custom avatar, `useProfile` falls back to `user.photoURL`.

**Styling:** Tailwind 4 with semantic color tokens (`bg`, `surface`, `surface-2`, `border`, `text`, `muted`, `primary`, `accent`, and others). They are defined as CSS variables in `src/index.css` and mapped through `@theme inline`. Use these tokens rather than raw palette colors. Dark mode is a `.dark` class on `<html>`, toggled and saved in `localStorage` by `ThemeToggle`. Shared primitives (Button, Input, Modal, ConfirmDialog, EntryFormModal, and others) live in `components/ui/`.
