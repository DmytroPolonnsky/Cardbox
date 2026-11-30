import { useCallback, useEffect, useState } from 'react';
import { useAuth } from '@/hooks/useAuth';
import { createNote, deleteNote, subscribeNotes, updateNote } from '@/api/notesApi';
import type { NewNoteData, Note } from '@/types/topic.types';

interface State {
  key: string | null;
  notes: Note[];
  error: Error | null;
}

export const useNotes = (topicId: string | undefined) => {
  const { user } = useAuth();
  const uid = user?.uid ?? null;
  const key = uid && topicId ? `${uid}/${topicId}` : null;
  const [state, setState] = useState<State>({ key: null, notes: [], error: null });

  useEffect(() => {
    if (!uid || !topicId) return;
    const currentKey = `${uid}/${topicId}`;
    return subscribeNotes(
      uid,
      topicId,
      (notes) => setState({ key: currentKey, notes, error: null }),
      (error) => setState({ key: currentKey, notes: [], error }),
    );
  }, [uid, topicId]);

  const addNote = useCallback(
    async (data: NewNoteData) => {
      if (!uid || !topicId) return;
      await createNote(uid, topicId, data);
    },
    [uid, topicId],
  );

  const editNote = useCallback(
    async (noteId: string, data: NewNoteData) => {
      if (!uid || !topicId) return;
      await updateNote(uid, topicId, noteId, data);
    },
    [uid, topicId],
  );

  const removeNote = useCallback(
    async (noteId: string) => {
      if (!uid || !topicId) return;
      await deleteNote(uid, topicId, noteId);
    },
    [uid, topicId],
  );

  const isCurrent = state.key === key;

  return {
    notes: isCurrent ? state.notes : [],
    error: isCurrent ? state.error : null,
    loading: !!key && !isCurrent,
    addNote,
    editNote,
    removeNote,
  };
};
