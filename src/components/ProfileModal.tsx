import { useRef, useState, type ChangeEvent } from 'react';
import { Camera, LogOut, Trash2, Upload } from 'lucide-react';
import { Modal } from '@/components/ui/Modal.tsx';
import { Avatar } from '@/components/ui/Avatar.tsx';
import { Button } from '@/components/ui/Button.tsx';
import { useAuth } from '@/hooks/useAuth.ts';
import { useLogout } from '@/hooks/useLogout.ts';
import { ImageValidationError, resizeImageToSquare } from '@/utils/resizeImage.ts';
import { getFirestoreErrorMessage } from '@/utils/firestoreErrors.ts';

interface ProfileModalProps {
  open: boolean;
  onClose: () => void;
  avatar: string | null;
  setAvatar: (avatar: string | null) => Promise<void>;
}

export const ProfileModal = ({ open, onClose, avatar, setAvatar }: ProfileModalProps) => {
  const { user } = useAuth();
  const logout = useLogout();
  const fileRef = useRef<HTMLInputElement>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');

  const name = user?.displayName || user?.email || '';
  const shown = preview ?? avatar;

  const handleClose = () => {
    setError('');
    onClose();
  };

  const handleFile = async (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = ''; // allow picking the same file again
    if (!file) return;

    setError('');
    setBusy(true);
    try {
      const dataUrl = await resizeImageToSquare(file);
      setPreview(dataUrl);
      await setAvatar(dataUrl);
    } catch (err) {
      setError(
        err instanceof ImageValidationError
          ? err.message
          : getFirestoreErrorMessage(err, 'save your photo'),
      );
    } finally {
      setPreview(null);
      setBusy(false);
    }
  };

  const handleRemove = async () => {
    setError('');
    setBusy(true);
    try {
      await setAvatar(null);
    } catch (err) {
      setError(getFirestoreErrorMessage(err, 'remove your photo'));
    } finally {
      setBusy(false);
    }
  };

  return (
    <Modal open={open} onClose={handleClose} title="Your profile">
      <div className="flex flex-col items-center text-center">
        <button
          type="button"
          onClick={() => fileRef.current?.click()}
          disabled={busy}
          aria-label="Change profile photo"
          className="group relative cursor-pointer rounded-full focus-visible:outline-none focus-visible:ring-2
            focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-surface disabled:cursor-wait"
        >
          <Avatar src={shown} name={name} size="lg" className={busy ? 'opacity-60' : ''} />
          <span
            className="absolute inset-0 flex items-center justify-center rounded-full bg-black/45 text-white
              opacity-0 transition-opacity duration-150 group-hover:opacity-100 group-focus-visible:opacity-100"
          >
            <Camera className="h-6 w-6" />
          </span>
          {busy && (
            <span className="absolute inset-0 flex items-center justify-center">
              <span className="h-7 w-7 animate-spin rounded-full border-2 border-white/40 border-t-white" />
            </span>
          )}
        </button>

        <input
          ref={fileRef}
          type="file"
          accept="image/jpeg,image/png,image/webp,image/gif"
          className="hidden"
          onChange={handleFile}
        />

        <p className="mt-4 text-base font-semibold text-text">{user?.displayName || 'No name'}</p>
        <p className="text-sm text-muted">{user?.email}</p>

        <div className="mt-5 flex flex-wrap items-center justify-center gap-2">
          <Button onClick={() => fileRef.current?.click()} disabled={busy}>
            <Upload className="h-4 w-4" /> {avatar ? 'Change photo' : 'Upload photo'}
          </Button>
          {avatar && (
            <Button variant="outline" onClick={handleRemove} disabled={busy}>
              <Trash2 className="h-4 w-4" /> Remove
            </Button>
          )}
        </div>
        <p className="mt-2 text-xs text-muted">JPG, PNG, WebP or GIF · up to 10 MB · cropped to a square</p>

        {error && (
          <div className="mt-4 w-full rounded-lg border border-red-500/30 bg-red-500/10 p-3 text-sm text-red-500">
            {error}
          </div>
        )}

        <div className="mt-6 flex w-full items-center justify-between border-t border-border pt-4">
          <Button variant="ghost" onClick={logout} className="text-red-500 hover:text-red-600">
            <LogOut className="h-4 w-4" /> Log out
          </Button>
          <Button variant="outline" onClick={handleClose}>
            Done
          </Button>
        </div>
      </div>
    </Modal>
  );
};
