import {
  addDoc,
  collection,
  doc,
  getDocs,
  onSnapshot,
  orderBy,
  query,
  serverTimestamp,
  Timestamp,
  updateDoc,
  writeBatch,
  type DocumentData,
  type DocumentSnapshot,
  type QueryDocumentSnapshot,
} from 'firebase/firestore';

import { db } from '@/lib/firebase';
import type { NewTopicData, Topic } from '@/types/topic.types';

export const topicsCol = (uid: string) => collection(db, 'users', uid, 'topics');
export const topicDoc = (uid: string, topicId: string) => doc(db, 'users', uid, 'topics', topicId);

export const toDate = (value: unknown): Date | null =>
  value instanceof Timestamp ? value.toDate() : null;

const toTopic = (snap: QueryDocumentSnapshot<DocumentData> | DocumentSnapshot<DocumentData>): Topic => {
  // serverTimestamps: 'estimate' gives local writes a real date right away
  const data = snap.data({ serverTimestamps: 'estimate' }) ?? {};
  return {
    id: snap.id,
    title: data.title ?? '',
    description: data.description ?? '',
    noteCount: data.noteCount ?? 0,
    createdAt: toDate(data.createdAt),
    updatedAt: toDate(data.updatedAt),
  };
};

// SUBSCRIBE (realtime)

export const subscribeTopics = (
  uid: string,
  onData: (topics: Topic[]) => void,
  onError: (error: Error) => void,
) =>
  onSnapshot(
    query(topicsCol(uid), orderBy('updatedAt', 'desc')),
    (snapshot) => onData(snapshot.docs.map(toTopic)),
    onError,
  );

export const subscribeTopic = (
  uid: string,
  topicId: string,
  onData: (topic: Topic | null) => void,
  onError: (error: Error) => void,
) =>
  onSnapshot(
    topicDoc(uid, topicId),
    (snap) => onData(snap.exists() ? toTopic(snap) : null),
    onError,
  );

// CREATE

export const createTopic = async (uid: string, { title, description }: NewTopicData) => {
  try {
    const ref = await addDoc(topicsCol(uid), {
      title,
      description,
      noteCount: 0,
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    });
    return ref.id;
  } catch (error) {
    console.error('Create topic error:', error);
    throw error;
  }
};

// UPDATE

export const updateTopic = async (uid: string, topicId: string, data: NewTopicData) => {
  try {
    await updateDoc(topicDoc(uid, topicId), { ...data, updatedAt: serverTimestamp() });
  } catch (error) {
    console.error('Update topic error:', error);
    throw error;
  }
};

// DELETE (topic + all its notes)

export const deleteTopic = async (uid: string, topicId: string) => {
  try {
    const notes = await getDocs(collection(topicDoc(uid, topicId), 'notes'));
    const batch = writeBatch(db);
    notes.forEach((note) => batch.delete(note.ref));
    batch.delete(topicDoc(uid, topicId));
    await batch.commit();
  } catch (error) {
    console.error('Delete topic error:', error);
    throw error;
  }
};
