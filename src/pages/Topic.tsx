import { useParams } from 'react-router-dom';
import { topicsDb } from '@/lib/example.ts';

export default function Topic() {
  const { id } = useParams<{ id: string }>();
  const topic = topicsDb.find((t) => t.id === Number(id));
  if (!topic) return <p>Topic not found</p>;
  return <h1>{topic.title}</h1>;
}
