import ThemeToggle from './ThemeToggle';

const navLinks = [
  { href: '#projects', label: 'Projects' },
  { href: '#skills', label: 'Skills' },
  { href: '#experience', label: 'Experience' },
  { href: '#contact', label: 'Contact' },
];

export default function Nav() {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 border-b border-[var(--border)] bg-[#FAFAF9]/80 dark:bg-[#0A0A0A]/80 backdrop-blur-md transition-colors">
      <div className="mx-auto max-w-5xl px-6 h-14 flex items-center justify-between">
        <a
          href="#hero"
          aria-label="Back to top"
          className="text-sm font-semibold tracking-tight text-[var(--fg)] hover:text-[var(--accent)] transition-colors"
        >
          ZQ
        </a>

        <nav aria-label="Site navigation" className="flex items-center gap-1">
          {navLinks.map(({ href, label }) => (
            <a
              key={href}
              href={href}
              className="hidden sm:inline-flex px-3 py-1.5 text-sm text-[var(--fg-muted)] hover:text-[var(--fg)] rounded-md hover:bg-[var(--bg-secondary)] transition-colors"
            >
              {label}
            </a>
          ))}
          <div className="ml-2">
            <ThemeToggle />
          </div>
        </nav>
      </div>
    </header>
  );
}
