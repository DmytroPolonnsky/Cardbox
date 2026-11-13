import { Clock, Layers } from 'lucide-react';
import type { Topic } from '@/types/topic.types.ts';
import { NavLink } from 'react-router-dom';

interface TopicCardProps {
  topic: Topic;
}

export const TopicCard = ({ topic }: TopicCardProps) => {
  return (
    <NavLink
      to={`/topic/${topic.id}`}
      className="group flex flex-col border
       border-border bg-surface cursor-pointer rounded-2xl
       transition-all duration-150 ease-out min-h-45 p-5 sm:p-6
       hover:-translate-y-0.75 hover:border-primary active:scale-[0.99]"
    >
      <div className="flex items-start gap-2.5">
        <span
          className="mt-2 w-2 h-2 rounded-full bg-primary shrink-0 transition-transform
        duration-200  group-hover:scale-110"
        />
        <h3 className="line-clamp-1 text-lg font-semibold leading-snug text-text">{topic.title}</h3>
      </div>

      <p className="text-muted mt-2 text-sm leading-relaxed line-clamp-2 sm:line-clamp-3">
        {topic.description}
      </p>

      <div className="mt-auto">
        <div className="mb-3 mt-4 h-px bg-border" />
        <div className="flex items-center gap-2 text-xs font-medium text-muted">
          <span className="flex items-center gap-1.5">
            <Layers className="h-3.5 w-3.5" strokeWidth={2} /> {topic.noteCount} notes
          </span>
          <span className="flex items-center gap-1.5">
            <Clock className="h-3.5 w-3.5" strokeWidth={2} /> {topic.updatedAt}
          </span>
        </div>
      </div>
    </NavLink>
  );
};
