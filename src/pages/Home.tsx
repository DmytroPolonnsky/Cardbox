import { useState } from 'react';
import { useGreeting } from '@/hooks/useGreeting.ts';
import { TopicGrid } from '@/components/TopicGrid.tsx';
import { CreateTopicModal } from '@/components/CreateTopicModal.tsx';
import { topicsDb } from '@/lib/example.ts';
import type { Topic, NewTopicData } from '@/types/topic.types.ts';

export default function Home() {
  const [topics, setTopics] = useState<Topic[]>(topicsDb);
  const [modalOpen, setModalOpen] = useState(false);
  const greeting = useGreeting();
  const inProgressCount = topics.length;

  const addTopic = ({ title, description }: NewTopicData) => {
    setTopics((prevState) => [
      {
        id: Date.now(),
        title,
        description,
        noteCount: 0,
        updatedAt: 'Just now',
      },
      ...prevState,
    ]);
    console.log(title, description);
  };

  return (
    <>
      <section className="mb-8">
        <h1 className="text-xl font-semibold text-text sm:text-2xl">{greeting}</h1>
        <p className="mt-1 text-sm text-muted">
          {inProgressCount > 0
            ? `You have ${inProgressCount} ${inProgressCount === 1 ? 'topic' : 'topics'} in progress.`
            : "Let's start your first topic."}
        </p>
      </section>
      <TopicGrid topics={topics} onCreateClick={() => setModalOpen(true)} />

      <CreateTopicModal
        active={modalOpen}
        addTopic={addTopic}
        onClose={() => setModalOpen(false)}
      />
    </>
  );
}
