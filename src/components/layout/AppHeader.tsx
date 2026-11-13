import { NavLink } from 'react-router-dom';
import { BookOpen, User } from 'lucide-react';
import { ThemeToggle } from '@/components/ui/ThemeToggle.tsx';

export const AppHeader = () => (
  <header className="sticky w-full h-14 sm:h-16 top-0 z-40 border-b border-border bg-bg/80 backdrop-blur-md">
    <div className="mx-auto h-full flex items-center justify-between px-4 sm:px-6">
      <div>
        <NavLink
          className="flex items-center justify-center h-9 w-9 rounded-lg bg-primary-soft"
          to="/"
          aria-label="Home"
        >
          <BookOpen className="h-5 w-5 text-primary" />
        </NavLink>
      </div>
      <div className="flex items-center gap-2 sm:gap-4">
        <ThemeToggle />
        <div
          className="flex h-8 w-8 items-center justify-center rounded-full border border-border
        bg-primary-soft text-primary sm:h-9 sm:w-9 cursor-pointer"
        >
          <User />
        </div>
      </div>
    </div>
  </header>
);