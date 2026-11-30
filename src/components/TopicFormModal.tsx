import { EntryFormModal } from '@/components/ui/EntryFormModal.tsx';
import type { NewTopicData, Topic } from '@/types/topic.types.ts';

interface TopicFormModalProps {
  open: boolean;
  onClose: () => void;
  onSubmit: (data: NewTopicData) => Promise<void>;
  /** Pass a topic to edit it; omit to create a new one */
  topic?: Topic | null;
}

export const TopicFormModal = ({ open, onClose, onSubmit, topic }: TopicFormModalProps) => (
  <EntryFormModal
    open={open}
    onClose={onClose}
    heading={topic ? 'Edit topic' : 'New topic'}
    submitLabel={topic ? 'Save changes' : 'Create topic'}
    titleError="Please give your topic a title."
    bodyLabel="Description"
    bodyPlaceholder="What will you study? Any specific goals or resources?"
    initial={topic ? { title: topic.title, body: topic.description } : undefined}
    onSubmit={({ title, body }) => onSubmit({ title, description: body })}
  />
);
