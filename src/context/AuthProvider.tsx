import { useCallback, useEffect, useMemo, useState, type ReactNode } from 'react';
import { onAuthStateChanged, type User } from 'firebase/auth';
import { auth } from '@/lib/firebase';
import { AuthContext } from '@/context/AuthContext.tsx';

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  // Firebase mutates the User object in place on profile updates,
  // so bump a counter to give consumers a new context value.
  const [version, setVersion] = useState(0);

  useEffect(() => {
    return onAuthStateChanged(auth, (user) => {
      setUser(user);
      setIsLoading(false);
    });
  }, []);

  const refreshUser = useCallback(() => setVersion((v) => v + 1), []);

  const value = useMemo(
    () => ({ user, isLoading, refreshUser, version }),
    [user, isLoading, refreshUser, version],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};
