import { useMemo, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { FileQuestion, Plus, Search } from 'lucide-react';

import { useTopic } from '@/hooks/useTopic.ts';
import { useNotes } from '@/hooks/useNotes.ts';
import { TopicHeader } from '@/components/topic/TopicHeader.tsx';
import { TopicFormModal } from '@/components/TopicFormModal.tsx';
import { NoteList } from '@/components/notes/NoteList.tsx';
import { EntryFormModal } from '@/components/ui/EntryFormModal.tsx';
import { ConfirmDialog } from '@/components/ui/ConfirmDialog.tsx';
import { Button } from '@/components/ui/Button.tsx';
import { Loader } from '@/components/ui/Loader.tsx';
import type { Note } from '@/types/topic.types.ts';
import { getFirestoreErrorMessage } from '@/utils/firestoreErrors.ts';

type NoteModal = { mode: 'create' } | { mode: 'edit'; note: Note } | null;

export default function Topic() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { topic, loading, error, editTopic, removeTopic } = useTopic(id);
  const { notes, error: notesError, addNote, editNote, removeNote } = useNotes(id);

  const [search, setSearch] = useState('');
  const [editTopicOpen, setEditTopicOpen] = useState(false);
  const [deleteTopicOpen, setDeleteTopicOpen] = useState(false);
  const [noteModal, setNoteModal] = useState<NoteModal>(null);
  const [noteToDelete, setNoteToDelete] = useState<Note | null>(null);
  const [deleting, setDeleting] = useState(false);

  const visibleNotes = useMemo(() => {
    const q = search.trim().toLowerCase();
    if (!q) return notes;
    return notes.filter(
      (n) => n.title.toLowerCase().includes(q) || n.content.toLowerCase().includes(q),
    );
  }, [notes, search]);

  if (loading || deleting) return <Loader />;

  if (!topic) {
    return (
      <div className="mx-auto flex max-w-md flex-col items-center py-16 text-center">
        <span className="mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-primary-soft text-primary">
          <FileQuestion className="h-7 w-7" />
        </span>
        <h1 className="text-xl font-semibold text-text">
          {error ? 'Could not load topic' : 'Topic not found'}
        </h1>
        <p className="mt-2 text-sm text-muted">
          {error
            ? 'Please check your connection and try again.'
            : 'It may have been deleted, or the link is wrong.'}
        </p>
        <Link
          to="/"
          className="mt-6 inline-flex items-center justify-center rounded-lg bg-primary px-5 py-2 text-sm font-semibold text-white transition-all duration-150 hover:bg-primary-hover active:scale-95"
        >
          Back to topics
        </Link>
      </div>
    );
  }

  const editingNote = noteModal?.mode === 'edit' ? noteModal.note : null;

  return (
    <div className="mx-auto w-full max-w-5xl">
      <TopicHeader
        topic={topic}
        onEdit={() => setEditTopicOpen(true)}
        onDelete={() => setDeleteTopicOpen(true)}
      />

      <section aria-labelledby="notes-heading">
        <div className="mb-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <h2 id="notes-heading" className="text-lg font-semibold text-text">
            Notes
          </h2>
          <div className="flex items-center gap-2 sm:gap-3">
            {notes.length > 0 && (
              <label className="relative flex-1 sm:w-64 sm:flex-none">
                <span className="sr-only">Search notes</span>
                <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" />
                <input
                  type="search"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Search notes…"
                  className="w-full rounded-lg border border-border bg-surface py-2 pl-9 pr-3 text-sm text-text
                    transition-all duration-150 placeholder:text-muted/70 focus:border-primary focus:outline-none
                    focus:ring-2 focus:ring-primary"
                />
              </label>
            )}
            <Button onClick={() => setNoteModal({ mode: 'create' })} className="shrink-0">
              <Plus className="h-4 w-4" /> New note
            </Button>
          </div>
        </div>

        {notesError && (
          <div className="mb-4 rounded-lg border border-red-500/30 bg-red-500/10 p-3 text-sm text-red-500">
            {getFirestoreErrorMessage(notesError, 'load notes')}
          </div>
        )}

        <NoteList
          notes={visibleNotes}
          filtered={notes.length > 0}
          onCreate={() => setNoteModal({ mode: 'create' })}
          onEdit={(note) => setNoteModal({ mode: 'edit', note })}
          onDelete={setNoteToDelete}
        />
      </section>

      {/* Topic modals */}
      <TopicFormModal
        open={editTopicOpen}
        topic={topic}
        onClose={() => setEditTopicOpen(false)}
        onSubmit={editTopic}
      />
      <ConfirmDialog
        open={deleteTopicOpen}
        onClose={() => setDeleteTopicOpen(false)}
        title="Delete topic?"
        message={`"${topic.title}" and all ${topic.noteCount} of its notes will be permanently deleted.`}
        onConfirm={async () => {
          setDeleting(true);
          try {
            await removeTopic();
            navigate('/', { replace: true });
          } catch (e) {
            setDeleting(false);
            throw e;
          }
        }}
      />

      {/* Note modals */}
      <EntryFormModal
        open={noteModal !== null}
        onClose={() => setNoteModal(null)}
        heading={editingNote ? 'Edit note' : 'New note'}
        submitLabel={editingNote ? 'Save changes' : 'Add note'}
        titleError="Please give your note a title."
        bodyLabel="Content"
        bodyPlaceholder="Question, answer, code snippet, key points…"
        bodyRows={10}
        size="lg"
        initial={editingNote ? { title: editingNote.title, body: editingNote.content } : undefined}
        onSubmit={({ title, body }) =>
          editingNote
            ? editNote(editingNote.id, { title, content: body })
            : addNote({ title, content: body })
        }
      />
      <ConfirmDialog
        open={noteToDelete !== null}
        onClose={() => setNoteToDelete(null)}
        title="Delete note?"
        message={`"${noteToDelete?.title ?? ''}" will be permanently deleted.`}
        onConfirm={async () => {
          if (noteToDelete) await removeNote(noteToDelete.id);
        }}
      />
    </div>
  );
}
