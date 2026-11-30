import { deleteField, doc, onSnapshot, serverTimestamp, setDoc } from 'firebase/firestore';
import { db } from '@/lib/firebase';

export interface Profile {
  avatar: string | null;
}

const userDoc = (uid: string) => doc(db, 'users', uid);

export const subscribeProfile = (
  uid: string,
  onData: (profile: Profile) => void,
  onError: (error: Error) => void,
) =>
  onSnapshot(
    userDoc(uid),
    (snap) => onData({ avatar: (snap.data()?.avatar as string | undefined) ?? null }),
    onError,
  );

/** Save (data URL) or remove (null) the user's avatar. merge: true keeps name/email etc. */
export const updateAvatar = async (uid: string, avatar: string | null) => {
  try {
    await setDoc(
      userDoc(uid),
      { avatar: avatar ?? deleteField(), updatedAt: serverTimestamp() },
      { merge: true },
    );
  } catch (error) {
    console.error('Update avatar error:', error);
    throw error;
  }
};
