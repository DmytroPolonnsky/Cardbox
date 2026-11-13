import { useState } from 'react';
import { Button } from '@/components/ui/Button.tsx';
import { ButtonCancel } from '@/components/ui/ButtonCancel.tsx';
import { Input } from '@/components/ui/Input.tsx';
import type { NewTopicData } from '@/types/topic.types.ts';

interface CreateModalProps {
  active: boolean;
  onClose: () => void;
  addTopic: (data: NewTopicData) => void;
}

export const CreateTopicModal = ({ active, onClose, addTopic }: CreateModalProps) => {
  const [title, setTitle] = useState<string>('');
  const [description, setDescription] = useState<string>('');
  const [titleTouched, setTitleTouched] = useState<boolean>(false);

  const handleClose = (): void => {
    setTitle('');
    setDescription('');
    setTitleTouched(false);
    onClose();
  };

  const handleSubmit = () => {
    setTitleTouched(true);
    if (title.trim().length === 0) return;

    addTopic({
      title: title.trim(),
      description: description.trim(),
    });
    handleClose();
  };
  const titleError = titleTouched && title.trim().length === 0;

  if (!active) return null;

  return (
    <div
      onClick={handleClose}
      className={
        'fixed items-end sm:items-center z-50 top-0 left-0 h-screen w-screen bg-black/40 flex justify-center backdrop-blur-sm'
      }
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="border border-border-create-card bg-surface w-full max-w-lg rounded-t-2xl sm:rounded-2xl"
      >
        <div className="flex items-center justify-center px-5 py-4 sm:px-6">
          <h2 className="text-lg font-semibold text-text">New topic</h2>
        </div>

        <form
          onSubmit={(e) => {
            e.preventDefault();
            handleSubmit();
          }}
          className="space-y-5 p-5 pt-0 sm:p-6 sm:pt-1"
        >
          <div>
            <label htmlFor="title" className="block mb-1 text-sm font-medium text-text">
              Title
            </label>
            <Input
              id="title"
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              onBlur={() => setTitleTouched(true)}
            />
            {titleError && (
              <p className="text-xs font-medium text-red-500">Please give your topic a title.</p>
            )}
          </div>
          <div>
            <label htmlFor="description" className="block mb-1 text-sm font-medium text-text">
              Description
            </label>
            <textarea
              id="description"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="What will you study? Any specific goals or resources?"
              className="resize-none w-full rounded-lg border border-border bg-bg px-3.5 py-2.5
            text-text transition-all duration-150 focus:outline-none focus:ring-2 focus:ring-primary"
            />
          </div>
          <div className="w-full flex items-center justify-end gap-3 pt-2">
            <ButtonCancel onClick={handleClose} className="backdrop-blur-2xl">
              Cancel
            </ButtonCancel>
            <Button type="submit">Create topic</Button>
          </div>
        </form>
      </div>
    </div>
  );
};
