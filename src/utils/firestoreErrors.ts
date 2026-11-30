import { FirestoreError } from 'firebase/firestore';

/** Human-readable explanation of a Firestore error, including its code for debugging. */
export const getFirestoreErrorMessage = (error: unknown, action: string): string => {
  if (!(error instanceof FirestoreError)) return `Could not ${action}. Please try again.`;

  switch (error.code) {
    case 'permission-denied':
      return `Could not ${action}: permission denied. Publish the rules from firestore.rules in Firebase console → Firestore Database → Rules.`;
    case 'unavailable':
      return `Could not ${action}: Firestore is unreachable. Check your internet connection (or an ad blocker blocking firestore.googleapis.com).`;
    case 'not-found':
      return `Could not ${action}: the Firestore database was not found. Create it in Firebase console → Firestore Database.`;
    case 'failed-precondition':
      return `Could not ${action}: ${error.message}`;
    default:
      return `Could not ${action} (${error.code}): ${error.message}`;
  }
};
