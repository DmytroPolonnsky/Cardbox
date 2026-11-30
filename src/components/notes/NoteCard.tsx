import { useState } from 'react';
import { ChevronDown, Clock, Pencil, Trash2 } from 'lucide-react';
import { IconButton } from '@/components/ui/IconButton.tsx';
import { formatRelative } from '@/utils/formatDate.ts';
import type { Note } from '@/types/topic.types.ts';

interface NoteCardProps {
  note: Note;
  onEdit: (note: Note) => void;
  onDelete: (note: Note) => void;
}

const isLong = (text: string) => text.length > 240 || text.split('\n').length > 4;

export const NoteCard = ({ note, onEdit, onDelete }: NoteCardProps) => {
  const [expanded, setExpanded] = useState(false);
  const long = isLong(note.content);

  return (
    <article
      className="group flex flex-col rounded-2xl border border-border bg-surface p-5 transition-colors
        duration-150 hover:border-primary/60 sm:p-6"
    >
      <div className="flex items-start justify-between gap-3">
        <h3 className="min-w-0 text-base font-semibold leading-snug text-text break-words">
          {note.title}
        </h3>
        <div
          className="-mr-2 -mt-1.5 flex shrink-0 items-center opacity-100 transition-opacity duration-150
            sm:opacity-0 sm:group-hover:opacity-100 sm:group-focus-within:opacity-100"
        >
          <IconButton label="Edit note" onClick={() => onEdit(note)}>
            <Pencil className="h-4 w-4" />
          </IconButton>
          <IconButton label="Delete note" tone="danger" onClick={() => onDelete(note)}>
            <Trash2 className="h-4 w-4" />
          </IconButton>
        </div>
      </div>

      {note.content && (
        <p
          className={`mt-2 text-sm leading-relaxed text-muted whitespace-pre-wrap break-words ${
            expanded ? '' : 'line-clamp-4'
          }`}
        >
          {note.content}
        </p>
      )}

      <div className="mt-auto flex items-center justify-between gap-2 pt-4 text-xs font-medium text-muted">
        <span className="flex items-center gap-1.5">
          <Clock className="h-3.5 w-3.5" /> {formatRelative(note.updatedAt)}
        </span>
        {long && (
          <button
            type="button"
            onClick={() => setExpanded((v) => !v)}
            aria-expanded={expanded}
            className="inline-flex cursor-pointer items-center gap-1 rounded-md text-primary
              hover:text-primary-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
          >
            {expanded ? 'Show less' : 'Show more'}
            <ChevronDown
              className={`h-3.5 w-3.5 transition-transform duration-200 ${expanded ? 'rotate-180' : ''}`}
            />
          </button>
        )}
      </div>
    </article>
  );
};
