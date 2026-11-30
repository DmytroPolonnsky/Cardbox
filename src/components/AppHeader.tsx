import { useState } from 'react';
import { Link } from 'react-router-dom';
import { BookOpen, LogOut } from 'lucide-react';
import { ThemeToggle } from '@/components/ui/ThemeToggle.tsx';
import { IconButton } from '@/components/ui/IconButton.tsx';
import { Avatar } from '@/components/ui/Avatar.tsx';
import { ProfileModal } from '@/components/ProfileModal.tsx';
import { useAuth } from '@/hooks/useAuth.ts';
import { useLogout } from '@/hooks/useLogout.ts';
import { useProfile } from '@/hooks/useProfile.ts';

export const AppHeader = () => {
  const { user } = useAuth();
  const logout = useLogout();
  const { avatar, setAvatar } = useProfile();
  const [profileOpen, setProfileOpen] = useState(false);
  const name = user?.displayName || user?.email || '';

  return (
    <header className="sticky w-full h-14 sm:h-16 top-0 z-40 border-b border-border bg-bg/80 backdrop-blur-md">
      <div className="mx-auto h-full flex items-center justify-between px-4 sm:px-6">
        <Link
          className="flex items-center gap-2.5 rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
          to="/"
          aria-label="Home"
        >
          <span className="flex items-center justify-center h-9 w-9 rounded-lg bg-primary-soft">
            <BookOpen className="h-5 w-5 text-primary" />
          </span>
          <span className="hidden text-sm font-semibold text-text sm:inline">Interview Prep</span>
        </Link>

        <div className="flex items-center gap-1 sm:gap-2">
          <ThemeToggle />
          <button
            type="button"
            onClick={() => setProfileOpen(true)}
            aria-label="Open profile"
            title={name}
            className="mx-1 cursor-pointer rounded-full transition-transform duration-150 hover:scale-105
              focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
          >
            <Avatar src={avatar} name={name} />
          </button>
          <IconButton label="Log out" onClick={logout}>
            <LogOut className="h-4.5 w-4.5" />
          </IconButton>
        </div>
      </div>

      <ProfileModal
        open={profileOpen}
        onClose={() => setProfileOpen(false)}
        avatar={avatar}
        setAvatar={setAvatar}
      />
    </header>
  );
};
