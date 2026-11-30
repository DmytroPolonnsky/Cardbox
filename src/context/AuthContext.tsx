import { createContext } from 'react';
import type { User } from 'firebase/auth';

export interface AuthContextValue {
  user: User | null;
  isLoading: boolean;
  /** Re-render consumers after the current user's profile was changed (e.g. displayName) */
  refreshUser: () => void;
}

export const AuthContext = createContext<AuthContextValue>({
  user: null,
  isLoading: true,
  refreshUser: () => {},
});
