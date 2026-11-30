import { useState } from 'react';
import { useGreeting } from '@/hooks/useGreeting.ts';
import { useTopics } from '@/hooks/useTopics.ts';
import { TopicGrid } from '@/components/TopicGrid.tsx';
import { TopicCardSkeleton } from '@/components/TopicCard.tsx';
import { TopicFormModal } from '@/components/TopicFormModal.tsx';
import { getFirestoreErrorMessage } from '@/utils/firestoreErrors.ts';

export default function Home() {
  const { topics, loading, error, addTopic } = useTopics();
  const [modalOpen, setModalOpen] = useState(false);
  const greeting = useGreeting();
  const count = topics.length;

  return (
    <>
      <section className="mb-8">
        <h1 className="text-xl font-semibold text-text sm:text-2xl">{greeting}</h1>
        <p className="mt-1 text-sm text-muted">
          {loading
            ? 'Loading your topics…'
            : count > 0
              ? `You have ${count} ${count === 1 ? 'topic' : 'topics'} in progress.`
              : "Let's start your first topic."}
        </p>
      </section>

      {error && (
        <div className="mb-6 rounded-lg border border-red-500/30 bg-red-500/10 p-3 text-sm text-red-500">
          {getFirestoreErrorMessage(error, 'load topics')}
        </div>
      )}

      {loading ? (
        <div className="grid grid-cols-1 gap-4 sm:gap-6 lg:grid-cols-[repeat(auto-fill,minmax(280px,1fr))]">
          {Array.from({ length: 3 }, (_, i) => (
            <TopicCardSkeleton key={i} />
          ))}
        </div>
      ) : (
        <TopicGrid topics={topics} onCreateClick={() => setModalOpen(true)} />
      )}

      <TopicFormModal open={modalOpen} onClose={() => setModalOpen(false)} onSubmit={addTopic} />
    </>
  );
}
