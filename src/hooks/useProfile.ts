import { useCallback, useEffect, useState } from 'react';
import { useAuth } from '@/hooks/useAuth';
import { subscribeProfile, updateAvatar, type Profile } from '@/api/profileApi';

interface State {
  key: string | null;
  profile: Profile;
}

export const useProfile = () => {
  const { user } = useAuth();
  const uid = user?.uid ?? null;
  const [state, setState] = useState<State>({ key: null, profile: { avatar: null } });

  useEffect(() => {
    if (!uid) return;
    return subscribeProfile(
      uid,
      (profile) => setState({ key: uid, profile }),
      (error) => {
        console.error('Profile subscribe error:', error);
        setState({ key: uid, profile: { avatar: null } });
      },
    );
  }, [uid]);

  const setAvatar = useCallback(
    async (avatar: string | null) => {
      if (!uid) return;
      await updateAvatar(uid, avatar);
    },
    [uid],
  );

  const isCurrent = state.key === uid;
  // Fall back to the auth provider's photo (e.g. Google) if no custom avatar
  const avatar = (isCurrent ? state.profile.avatar : null) ?? user?.photoURL ?? null;

  return { avatar, setAvatar };
};
