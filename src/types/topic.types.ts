export interface Topic {
  id: number;
  title: string;
  description: string;
  noteCount: number;
  updatedAt: string;
}
export type NewTopicData = Pick<Topic, 'title' | 'description'>;