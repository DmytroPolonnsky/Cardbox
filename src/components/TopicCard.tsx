import { Clock, Layers } from 'lucide-react';
import { Link } from 'react-router-dom';
import type { Topic } from '@/types/topic.types.ts';
import { formatRelative } from '@/utils/formatDate.ts';

interface TopicCardProps {
  topic: Topic;
}

export const TopicCard = ({ topic }: TopicCardProps) => {
  return (
    <Link
      to={`/topic/${topic.id}`}
      className="group flex flex-col border
       border-border bg-surface cursor-pointer rounded-2xl
       transition-all duration-150 ease-out min-h-45 p-5 sm:p-6
       hover:-translate-y-0.75 hover:border-primary active:scale-[0.99]
       focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
    >
      <div className="flex items-start gap-2.5">
        <span
          className="mt-2 w-2 h-2 rounded-full bg-primary shrink-0 transition-transform
        duration-200  group-hover:scale-110"
        />
        <h3 className="line-clamp-1 text-lg font-semibold leading-snug text-text">{topic.title}</h3>
      </div>

      {topic.description && (
        <p className="text-muted mt-2 text-sm leading-relaxed line-clamp-2 sm:line-clamp-3">
          {topic.description}
        </p>
      )}

      <div className="mt-auto">
        <div className="mb-3 mt-4 h-px bg-border" />
        <div className="flex items-center gap-3 text-xs font-medium text-muted">
          <span className="flex items-center gap-1.5">
            <Layers className="h-3.5 w-3.5" strokeWidth={2} /> {topic.noteCount}{' '}
            {topic.noteCount === 1 ? 'note' : 'notes'}
          </span>
          <span className="flex items-center gap-1.5">
            <Clock className="h-3.5 w-3.5" strokeWidth={2} /> {formatRelative(topic.updatedAt)}
          </span>
        </div>
      </div>
    </Link>
  );
};

export const TopicCardSkeleton = () => (
  <div className="min-h-45 animate-pulse rounded-2xl border border-border bg-surface p-5 sm:p-6">
    <div className="h-5 w-2/3 rounded bg-surface-2" />
    <div className="mt-4 h-3 w-full rounded bg-surface-2" />
    <div className="mt-2 h-3 w-4/5 rounded bg-surface-2" />
    <div className="mt-10 h-3 w-1/3 rounded bg-surface-2" />
  </div>
);
