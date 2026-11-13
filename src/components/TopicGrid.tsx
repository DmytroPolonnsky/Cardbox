import { TopicCard } from '@/components/TopicCard.tsx';
import { CreateTopicCard } from '@/components/CreateTopicCard.tsx';
import type { Topic } from '@/types/topic.types.ts';

interface TopicGridProps {
  topics: Topic[];
  onCreateClick: () => void;
}

export const TopicGrid = ({ topics, onCreateClick }: TopicGridProps) => (
  <div className="grid grid-cols-1 gap-4 sm:gap-6 lg:grid-cols-[repeat(auto-fill,minmax(280px,1fr))]">
    {topics.map((topic) => (
      <TopicCard key={topic.id} topic={topic} />
    ))}
    <CreateTopicCard onClick={onCreateClick} />
  </div>
);
