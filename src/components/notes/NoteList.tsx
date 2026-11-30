import { FileText, Plus, SearchX } from 'lucide-react';
import { NoteCard } from '@/components/notes/NoteCard.tsx';
import type { Note } from '@/types/topic.types.ts';

interface NoteListProps {
  notes: Note[];
  /** True when notes exist but the search hides all of them */
  filtered: boolean;
  onCreate: () => void;
  onEdit: (note: Note) => void;
  onDelete: (note: Note) => void;
}

export const NoteList = ({ notes, filtered, onCreate, onEdit, onDelete }: NoteListProps) => {
  if (notes.length === 0 && filtered) {
    return (
      <div className="flex flex-col items-center justify-center gap-2 rounded-2xl border border-border bg-surface px-6 py-12 text-center">
        <SearchX className="h-7 w-7 text-muted" />
        <p className="text-sm text-muted">No notes match your search.</p>
      </div>
    );
  }

  if (notes.length === 0) {
    return (
      <button
        type="button"
        onClick={onCreate}
        className="group flex w-full cursor-pointer flex-col items-center justify-center gap-3 rounded-2xl
          border-2 border-dashed border-border-create-card bg-surface-2 px-6 py-14 text-center transition-all
          duration-150 ease-out hover:border-solid hover:border-primary hover:bg-primary-soft
          focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
      >
        <span className="flex h-12 w-12 items-center justify-center rounded-full bg-primary-soft text-primary transition-transform duration-200 group-hover:scale-110">
          <FileText className="h-6 w-6" />
        </span>
        <span className="text-base font-semibold text-text">No notes yet</span>
        <span className="inline-flex items-center gap-1 text-sm text-muted group-hover:text-text">
          <Plus className="h-4 w-4" /> Add your first one
        </span>
      </button>
    );
  }

  return (
    <div className="grid grid-cols-1 gap-4 md:grid-cols-2 sm:gap-5">
      {notes.map((note) => (
        <NoteCard key={note.id} note={note} onEdit={onEdit} onDelete={onDelete} />
      ))}
    </div>
  );
};
