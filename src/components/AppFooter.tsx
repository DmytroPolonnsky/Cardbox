export const AppFooter = () => (
  <footer className="border-t border-border px-4 py-4 text-center text-xs text-muted sm:px-6">
    CardBox · {new Date().getFullYear()} · by{' '}
    <a
      href="https://business-card-2d0.pages.dev/"
      target="_blank"
      rel="noopener noreferrer"
      className="underline underline-offset-2 hover:text-text"
    >
      Dmytro Polonnsky
    </a>
  </footer>
);
