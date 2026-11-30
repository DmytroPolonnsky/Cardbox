export interface Topic {
  id: string;
  title: string;
  description: string;
  noteCount: number;
  createdAt: Date | null;
  updatedAt: Date | null;
}

export type NewTopicData = Pick<Topic, 'title' | 'description'>;

export interface Note {
  id: string;
  title: string;
  content: string;
  createdAt: Date | null;
  updatedAt: Date | null;
}

export type NewNoteData = Pick<Note, 'title' | 'content'>;
