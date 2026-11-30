import { Link } from 'react-router-dom';
import { ArrowLeft, Clock, Layers, Pencil, Trash2 } from 'lucide-react';
import { IconButton } from '@/components/ui/IconButton.tsx';
import { formatRelative } from '@/utils/formatDate.ts';
import type { Topic } from '@/types/topic.types.ts';

interface TopicHeaderProps {
  topic: Topic;
  onEdit: () => void;
  onDelete: () => void;
}

export const TopicHeader = ({ topic, onEdit, onDelete }: TopicHeaderProps) => (
  <header className="mb-8">
    <Link
      to="/"
      className="mb-5 inline-flex items-center gap-1.5 rounded-md text-sm font-medium text-muted
        transition-colors duration-150 hover:text-primary focus-visible:outline-none focus-visible:ring-2
        focus-visible:ring-primary"
    >
      <ArrowLeft className="h-4 w-4" /> All topics
    </Link>

    <div className="rounded-2xl border border-border bg-surface p-5 sm:p-7">
      <div className="flex items-start justify-between gap-4">
        <div className="min-w-0 flex-1">
          <div className="flex items-start gap-3">
            <span className="mt-3 h-2.5 w-2.5 shrink-0 rounded-full bg-primary" />
            <h1 className="text-2xl font-semibold leading-tight tracking-tight text-text break-words sm:text-3xl">
              {topic.title}
            </h1>
          </div>
          {topic.description && (
            <p className="mt-3 max-w-3xl text-sm leading-relaxed text-muted whitespace-pre-wrap sm:text-base">
              {topic.description}
            </p>
          )}
        </div>

        <div className="flex shrink-0 items-center gap-1">
          <IconButton label="Edit topic" onClick={onEdit}>
            <Pencil className="h-4 w-4" />
          </IconButton>
          <IconButton label="Delete topic" tone="danger" onClick={onDelete}>
            <Trash2 className="h-4 w-4" />
          </IconButton>
        </div>
      </div>

      <div className="mt-5 flex flex-wrap items-center gap-2 border-t border-border pt-4 text-xs font-medium text-muted">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-primary-soft px-2.5 py-1 text-primary">
          <Layers className="h-3.5 w-3.5" /> {topic.noteCount} {topic.noteCount === 1 ? 'note' : 'notes'}
        </span>
        <span className="inline-flex items-center gap-1.5 rounded-full bg-surface-2 px-2.5 py-1">
          <Clock className="h-3.5 w-3.5" /> Updated {formatRelative(topic.updatedAt).toLowerCase()}
        </span>
      </div>
    </div>
  </header>
);
