import { useAuth } from '@/hooks/useAuth.ts';

export const useGreeting = () => {
  const { user } = useAuth();

  if (!user) return 'Hi!';

  const name = user.displayName || 'friend';
  return `Hi, ${name}!`;
};
