import { useCallback, useEffect, useState } from 'react';
import { useAuth } from '@/hooks/useAuth';
import { deleteTopic, subscribeTopic, updateTopic } from '@/api/topicsApi';
import type { NewTopicData, Topic } from '@/types/topic.types';

interface State {
  key: string | null;
  topic: Topic | null;
  error: Error | null;
}

export const useTopic = (topicId: string | undefined) => {
  const { user } = useAuth();
  const uid = user?.uid ?? null;
  const key = uid && topicId ? `${uid}/${topicId}` : null;
  const [state, setState] = useState<State>({ key: null, topic: null, error: null });

  useEffect(() => {
    if (!uid || !topicId) return;
    const currentKey = `${uid}/${topicId}`;
    return subscribeTopic(
      uid,
      topicId,
      (topic) => setState({ key: currentKey, topic, error: null }),
      (error) => setState({ key: currentKey, topic: null, error }),
    );
  }, [uid, topicId]);

  const editTopic = useCallback(
    async (data: NewTopicData) => {
      if (!uid || !topicId) return;
      await updateTopic(uid, topicId, data);
    },
    [uid, topicId],
  );

  const removeTopic = useCallback(async () => {
    if (!uid || !topicId) return;
    await deleteTopic(uid, topicId);
  }, [uid, topicId]);

  const isCurrent = state.key === key;

  return {
    topic: isCurrent ? state.topic : null,
    error: isCurrent ? state.error : null,
    loading: !!key && !isCurrent,
    editTopic,
    removeTopic,
  };
};
