import { useEffect } from 'react';
import { Menu, Moon, Sun, X } from 'lucide-react';
import appIcon from '../assets/images/appicon.png';
import { NAV_LINKS } from '../data/portfolio';

interface NavbarProps {
  isDark: boolean;
  onToggleTheme: () => void;
  isDrawerOpen: boolean;
  onOpenDrawer: () => void;
  onCloseDrawer: () => void;
}

export function Navbar({
  isDark,
  onToggleTheme,
  isDrawerOpen,
  onOpenDrawer,
  onCloseDrawer,
}: NavbarProps) {
  useEffect(() => {
    if (!isDrawerOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onCloseDrawer();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isDrawerOpen, onCloseDrawer]);

  return (
    <>
      <header className="sticky top-0 z-40 w-full border-b border-light-border dark:border-dark-border bg-light-surface/85 dark:bg-dark-surface/85 backdrop-blur-md transition-colors duration-300">
        <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between gap-8">
          {/* Zone 1: Brand Logo & Wordmark */}
          <a
            href="#top"
            className="inline-flex items-center gap-2.5 font-headline text-xl font-semibold tracking-tight text-light-on-surface dark:text-dark-on-surface whitespace-nowrap shrink-0 rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary dark:focus-visible:ring-dark-primary"
          >
            <img
              src={appIcon}
              alt=""
              aria-hidden="true"
              className="w-8 h-8 rounded-lg object-cover shrink-0 shadow-xs border border-light-border dark:border-dark-border"
            />
            <span className="inline-flex items-baseline">
              <span>Amod</span>
              <span className="text-light-primary dark:text-dark-primary">.</span>
            </span>
          </a>

          {/* Zone 2: Clean Single-Line Navigation Links */}
          <nav aria-label="Primary navigation" className="hidden md:flex items-center gap-8">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="font-label text-[13px] font-medium text-light-on-surface-secondary dark:text-dark-on-surface-secondary hover:text-light-on-surface dark:hover:text-dark-on-surface transition-colors duration-200 whitespace-nowrap shrink-0 underline-offset-4 hover:underline"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Zone 3: Primary Theme Action + Mobile Menu Trigger */}
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={onToggleTheme}
              aria-label={isDark ? 'Switch to light theme' : 'Switch to dark theme'}
              className="inline-flex items-center justify-center w-10 h-10 rounded-xl bg-light-surface-card dark:bg-dark-surface-card text-light-on-surface dark:text-dark-on-surface border border-light-border dark:border-dark-border hover:bg-light-surface-muted dark:hover:bg-dark-surface-muted transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary dark:focus-visible:ring-dark-primary cursor-pointer"
            >
              {isDark ? <Sun className="w-5 h-5" aria-hidden="true" /> : <Moon className="w-5 h-5" aria-hidden="true" />}
            </button>

            <button
              type="button"
              onClick={onOpenDrawer}
              aria-label="Open navigation menu"
              aria-expanded={isDrawerOpen}
              aria-controls="mobile-drawer"
              className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded-xl bg-light-surface-card dark:bg-dark-surface-card text-light-on-surface dark:text-dark-on-surface border border-light-border dark:border-dark-border hover:bg-light-surface-muted dark:hover:bg-dark-surface-muted transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary dark:focus-visible:ring-dark-primary cursor-pointer"
            >
              <Menu className="w-5 h-5" aria-hidden="true" />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Navigation Drawer */}
      <div
        id="mobile-drawer"
        role="dialog"
        aria-modal="true"
        aria-label="Mobile Navigation"
        className={`fixed inset-0 z-50 md:hidden transition-opacity duration-300 ${
          isDrawerOpen ? 'pointer-events-auto opacity-100' : 'pointer-events-none opacity-0'
        }`}
      >
        <div
          onClick={onCloseDrawer}
          className="fixed inset-0 bg-light-on-surface/30 dark:bg-dark-surface/75 backdrop-blur-md"
        />
        <aside
          className={`fixed top-0 right-0 bottom-0 w-72 bg-light-surface-card dark:bg-dark-surface-card border-l border-light-border dark:border-dark-border p-6 flex flex-col justify-between shadow-xl transform transition-transform duration-300 ease-out ${
            isDrawerOpen ? 'translate-x-0' : 'translate-x-full'
          }`}
        >
          <div className="flex flex-col gap-6">
            <div className="flex items-center justify-between">
              <span className="font-headline text-xl font-semibold text-light-on-surface dark:text-dark-on-surface">
                Menu
              </span>
              <button
                type="button"
                onClick={onCloseDrawer}
                aria-label="Close navigation menu"
                className="inline-flex items-center justify-center w-10 h-10 rounded-xl bg-light-surface-muted dark:bg-dark-surface-muted text-light-on-surface dark:text-dark-on-surface border border-light-border dark:border-dark-border cursor-pointer"
              >
                <X className="w-5 h-5" aria-hidden="true" />
              </button>
            </div>
            <nav className="flex flex-col gap-2" aria-label="Mobile links">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={onCloseDrawer}
                  className="px-4 py-2.5 rounded-xl font-label text-[15px] font-semibold text-light-on-surface dark:text-dark-on-surface hover:bg-light-surface-muted dark:hover:bg-dark-surface-muted transition-colors"
                >
                  {link.label}
                </a>
              ))}
            </nav>
          </div>
          <div className="pt-4 border-t border-light-border dark:border-dark-border">
            <p className="font-body text-sm text-light-on-surface-secondary dark:text-dark-on-surface-secondary">
              Kolhapur, Maharashtra, India
            </p>
          </div>
        </aside>
      </div>
    </>
  );
}
