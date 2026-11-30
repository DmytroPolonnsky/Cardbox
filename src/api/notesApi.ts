import {
  collection,
  doc,
  increment,
  onSnapshot,
  orderBy,
  query,
  serverTimestamp,
  writeBatch,
  type DocumentData,
  type QueryDocumentSnapshot,
} from 'firebase/firestore';

import { db } from '@/lib/firebase';
import { toDate, topicDoc } from '@/api/topicsApi';
import type { NewNoteData, Note } from '@/types/topic.types';

const notesCol = (uid: string, topicId: string) => collection(topicDoc(uid, topicId), 'notes');

const toNote = (snap: QueryDocumentSnapshot<DocumentData>): Note => {
  const data = snap.data({ serverTimestamps: 'estimate' });
  return {
    id: snap.id,
    title: data.title ?? '',
    content: data.content ?? '',
    createdAt: toDate(data.createdAt),
    updatedAt: toDate(data.updatedAt),
  };
};

// SUBSCRIBE (realtime)

export const subscribeNotes = (
  uid: string,
  topicId: string,
  onData: (notes: Note[]) => void,
  onError: (error: Error) => void,
) =>
  onSnapshot(
    query(notesCol(uid, topicId), orderBy('updatedAt', 'desc')),
    (snapshot) => onData(snapshot.docs.map(toNote)),
    onError,
  );

// CREATE — also bumps the topic's noteCount and updatedAt

export const createNote = async (uid: string, topicId: string, data: NewNoteData) => {
  try {
    const batch = writeBatch(db);
    const noteRef = doc(notesCol(uid, topicId));
    batch.set(noteRef, { ...data, createdAt: serverTimestamp(), updatedAt: serverTimestamp() });
    batch.update(topicDoc(uid, topicId), {
      noteCount: increment(1),
      updatedAt: serverTimestamp(),
    });
    await batch.commit();
    return noteRef.id;
  } catch (error) {
    console.error('Create note error:', error);
    throw error;
  }
};

// UPDATE

export const updateNote = async (
  uid: string,
  topicId: string,
  noteId: string,
  data: NewNoteData,
) => {
  try {
    const batch = writeBatch(db);
    batch.update(doc(notesCol(uid, topicId), noteId), { ...data, updatedAt: serverTimestamp() });
    batch.update(topicDoc(uid, topicId), { updatedAt: serverTimestamp() });
    await batch.commit();
  } catch (error) {
    console.error('Update note error:', error);
    throw error;
  }
};

// DELETE

export const deleteNote = async (uid: string, topicId: string, noteId: string) => {
  try {
    const batch = writeBatch(db);
    batch.delete(doc(notesCol(uid, topicId), noteId));
    batch.update(topicDoc(uid, topicId), {
      noteCount: increment(-1),
      updatedAt: serverTimestamp(),
    });
    await batch.commit();
  } catch (error) {
    console.error('Delete note error:', error);
    throw error;
  }
};
