import { Link } from 'react-router-dom';

export default function NotFound() {
  return (
    <div className="flex min-h-screen w-full flex-col items-center justify-center px-5 py-10 text-center text-text sm:px-6">
      <h1 className="mb-2 text-6xl font-bold tracking-tight sm:text-7xl md:text-8xl">404</h1>

      <p className="mb-6 text-base text-muted sm:text-lg">Page Not Found</p>

      <Link
        to="/"
        className="inline-flex items-center justify-center rounded-lg bg-primary px-6 py-2.5 text-sm font-semibold text-white transition-all duration-150 hover:bg-primary-hover active:scale-95"
      >
        Go Home
      </Link>
    </div>
  );
}
