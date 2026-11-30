import { useCallback, useEffect, useState } from 'react';
import { useAuth } from '@/hooks/useAuth';
import { createTopic, subscribeTopics } from '@/api/topicsApi';
import type { NewTopicData, Topic } from '@/types/topic.types';

interface State {
  key: string | null;
  topics: Topic[];
  error: Error | null;
}

export const useTopics = () => {
  const { user } = useAuth();
  const uid = user?.uid ?? null;
  const [state, setState] = useState<State>({ key: null, topics: [], error: null });

  useEffect(() => {
    if (!uid) return;
    return subscribeTopics(
      uid,
      (topics) => setState({ key: uid, topics, error: null }),
      (error) => setState({ key: uid, topics: [], error }),
    );
  }, [uid]);

  const addTopic = useCallback(
    async (data: NewTopicData) => {
      if (!uid) return;
      await createTopic(uid, data);
    },
    [uid],
  );

  const isCurrent = state.key === uid;

  return {
    topics: isCurrent ? state.topics : [],
    error: isCurrent ? state.error : null,
    loading: !!uid && !isCurrent,
    addTopic,
  };
};
