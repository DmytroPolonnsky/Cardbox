# Interview Prep

A small app for preparing for technical interviews. Create **topics** (JavaScript, React, HTTP…) and collect **notes** for each one: questions, answers, code snippets and key points.

Built with React 19, TypeScript, Vite, Tailwind CSS 4 and Firebase (Auth + Firestore).

## Features

- Email/password registration and login (Firebase Auth)
- Private, per-user topics and notes stored in Cloud Firestore with realtime updates
- Create, edit and delete topics. Deleting a topic also deletes its notes.
- Topic page with a searchable notes list. You can create, edit and delete notes, and long notes expand.
- Profile avatar upload. Images are resized in the browser to a 256×256 JPEG and stored in the user's Firestore document, so Firebase Storage isn't needed.
- Light and dark theme, responsive layout, keyboard-accessible modals (Esc to close)

## Getting started

```bash
npm install
cp .env.example .env   # then fill in your Firebase web app config
npm run dev
```

### Firebase setup

1. Create a project in the [Firebase console](https://console.firebase.google.com/).
2. **Authentication** → Sign-in method → enable **Email/Password**.
3. **Firestore Database** → create a database.
4. **Firestore → Rules**: paste the contents of [`firestore.rules`](./firestore.rules) and publish. Or deploy them with the Firebase CLI: `firebase deploy --only firestore:rules`.
5. **Project settings** → Your apps → Web app: copy the config values into `.env`:

```
VITE_FIREBASE_API_KEY=
VITE_FIREBASE_AUTH_DOMAIN=
VITE_FIREBASE_PROJECT_ID=
VITE_FIREBASE_STORAGE_BUCKET=
VITE_FIREBASE_MESSAGING_SENDER_ID=
VITE_FIREBASE_APP_ID=
```

## Data model

```
users/{uid}                                  { uid, name, email, createdAt, avatar? }
users/{uid}/topics/{topicId}                 { title, description, noteCount, createdAt, updatedAt }
users/{uid}/topics/{topicId}/notes/{noteId}  { title, content, createdAt, updatedAt }
```

`noteCount` and the topic's `updatedAt` are updated in the same batch whenever a note is added, edited or deleted.

## Scripts

| Command           | Description                      |
| ----------------- | -------------------------------- |
| `npm run dev`     | Start the dev server             |
| `npm run build`   | Type-check and build for production |
| `npm run preview` | Preview the production build     |
| `npm run lint`    | Run ESLint                       |

## Project structure

```
src/
  api/          Firebase calls (auth, topics, notes)
  app/          App routes, ProtectedRoute, GuestRoute
  components/   UI components (ui/, notes/, topic/, layout/)
  context/      Auth context + provider
  hooks/        useAuth, useTopics, useTopic, useNotes, useAuthForms…
  pages/        Home, Topic, Login, Register, NotFound
  types/        Shared TypeScript types
  utils/        Validation, auth error messages, date formatting
```
