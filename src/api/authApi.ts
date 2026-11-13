import {
  createUserWithEmailAndPassword,
  updateProfile,
  signInWithEmailAndPassword,
} from 'firebase/auth';
import { doc, setDoc, serverTimestamp } from 'firebase/firestore';

import { auth, db } from '@/lib/firebase';

// REGISTER
export const registerUser = async (displayName: string, email: string, password: string) => {
  try {
    const credentials = await createUserWithEmailAndPassword(auth, email.trim(), password);

    const user = credentials.user;

    await updateProfile(user, { displayName });

    await setDoc(doc(db, 'users', user.uid), {
      uid: user.uid,
      name: user.displayName,
      email: user.email,
      createdAt: serverTimestamp(),
    });

    return user;
  } catch (error) {
    console.error('Register error:', error);
    throw error;
  }
};

//LOGIN

export const loginUser = async (email: string, password: string) => {
  try {
    const credentials = await signInWithEmailAndPassword(auth, email.trim(), password);
    console.log('Login is good!!!');
    return credentials.user;
  } catch (error) {
    console.error('Login error:', error);
    throw error;
  }
};
