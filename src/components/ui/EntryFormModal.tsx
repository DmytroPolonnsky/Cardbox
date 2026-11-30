import { useState, type FormEvent } from 'react';
import { Modal } from '@/components/ui/Modal.tsx';
import { Button } from '@/components/ui/Button.tsx';
import { Input } from '@/components/ui/Input.tsx';
import { Textarea } from '@/components/ui/Textarea.tsx';
import { getFirestoreErrorMessage } from '@/utils/firestoreErrors.ts';

export interface EntryValues {
  title: string;
  body: string;
}

interface EntryFormModalProps {
  open: boolean;
  onClose: () => void;
  onSubmit: (values: EntryValues) => Promise<void>;
  heading: string;
  submitLabel: string;
  titleError: string;
  bodyLabel: string;
  bodyPlaceholder?: string;
  bodyRows?: number;
  initial?: EntryValues;
  size?: 'md' | 'lg';
}

/** Title + body form in a modal. Used for creating/editing topics and notes. */
export const EntryFormModal = (props: EntryFormModalProps) => (
  <Modal open={props.open} onClose={props.onClose} title={props.heading} size={props.size}>
    {/* Mounted only while open, so the form state resets on every open */}
    <EntryForm {...props} />
  </Modal>
);

const EntryForm = ({
  onClose,
  onSubmit,
  submitLabel,
  titleError: titleErrorText,
  bodyLabel,
  bodyPlaceholder,
  bodyRows = 4,
  initial,
}: EntryFormModalProps) => {
  const [title, setTitle] = useState(initial?.title ?? '');
  const [body, setBody] = useState(initial?.body ?? '');
  const [titleTouched, setTitleTouched] = useState(false);
  const [saving, setSaving] = useState(false);
  const [submitError, setSubmitError] = useState('');

  const titleError = titleTouched && title.trim().length === 0 ? titleErrorText : undefined;

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setTitleTouched(true);
    if (title.trim().length === 0) return;

    try {
      setSaving(true);
      setSubmitError('');
      await onSubmit({ title: title.trim(), body: body.trim() });
      onClose();
    } catch (error) {
      setSubmitError(getFirestoreErrorMessage(error, 'save'));
      setSaving(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-5">
      <div>
        <label htmlFor="entry-title" className="mb-1 block text-sm font-medium text-text">
          Title
        </label>
        <Input
          id="entry-title"
          type="text"
          autoFocus
          maxLength={120}
          value={title}
          error={titleError}
          onChange={(e) => setTitle(e.target.value)}
          onBlur={() => setTitleTouched(true)}
        />
        {titleError && <p className="mt-1 text-xs font-medium text-red-500">{titleError}</p>}
      </div>

      <div>
        <label htmlFor="entry-body" className="mb-1 block text-sm font-medium text-text">
          {bodyLabel}
        </label>
        <Textarea
          id="entry-body"
          rows={bodyRows}
          value={body}
          placeholder={bodyPlaceholder}
          onChange={(e) => setBody(e.target.value)}
        />
      </div>

      {submitError && (
        <div className="rounded-lg border border-red-500/30 bg-red-500/10 p-3 text-sm text-red-500">
          {submitError}
        </div>
      )}

      <div className="flex items-center justify-end gap-3 pt-1">
        <Button variant="ghost" onClick={onClose}>
          Cancel
        </Button>
        <Button type="submit" disabled={saving}>
          {saving ? 'Saving…' : submitLabel}
        </Button>
      </div>
    </form>
  );
};
