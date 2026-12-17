import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, Menu, Moon, Sun, X } from 'lucide-react';
import { COMPANY_INFO } from '../data/siteData';

interface NavbarProps {
  currentPath: string;
  onNavigate: (path: string, hash?: string) => void;
}

function getSystemScheme(): 'light' | 'dark' {
  if (typeof window === 'undefined') return 'light';
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
}

function getEffectiveScheme(): 'light' | 'dark' {
  if (typeof document === 'undefined') return 'light';
  const meta = document.querySelector('meta[name="color-scheme"]')?.getAttribute('content');
  if (meta === 'light' || meta === 'dark') return meta;
  return getSystemScheme();
}

export function Navbar({ currentPath, onNavigate }: NavbarProps) {
  const drawerRef = useRef<HTMLDialogElement>(null);
  const [drawerOpen, setDrawerOpen] = useState(false);

  // Sync cross-tab localStorage theme overrides
  useEffect(() => {
    const onStorage = (event: StorageEvent) => {
      if (event.key !== 'color-scheme') return;
      const meta = document.querySelector('meta[name="color-scheme"]');
      if (!meta) return;
      meta.setAttribute(
        'content',
        event.newValue === 'light' || event.newValue === 'dark' ? event.newValue : 'light dark'
      );
    };
    window.addEventListener('storage', onStorage);
    return () => window.removeEventListener('storage', onStorage);
  }, []);

  const handleToggleTheme = () => {
    const currentRendered = getEffectiveScheme();
    const target: 'light' | 'dark' = currentRendered === 'dark' ? 'light' : 'dark';
    const system = getSystemScheme();
    const meta = document.querySelector('meta[name="color-scheme"]');

    try {
      if (target === system) {
        localStorage.removeItem('color-scheme');
        meta?.setAttribute('content', 'light dark');
      } else {
        localStorage.setItem('color-scheme', target);
        meta?.setAttribute('content', target);
      }
    } catch {
      meta?.setAttribute('content', target);
    }
  };

  const openDrawer = () => {
    drawerRef.current?.showModal();
    setDrawerOpen(true);
  };

  const closeDrawer = () => {
    drawerRef.current?.close();
    setDrawerOpen(false);
  };

  const handleNavClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    path: string,
    hash?: string
  ) => {
    e.preventDefault();
    closeDrawer();
    onNavigate(path, hash);
  };

  const isContact = currentPath === '/contact';

  return (
    <>
      <header className="site-header">
        <div className="container header-inner">
          <a
            href="/"
            className="brand-lockup"
            aria-label="S.R. Sungrid Home"
            onClick={(e) => handleNavClick(e, '/')}
          >
            <img
              src="/images/sr-sungrid-logo.svg"
              alt=""
              width={38}
              height={41}
              className="brand-logo-img"
            />
            <div>
              <span className="brand-wordmark">{COMPANY_INFO.brandName}</span>
              <span className="brand-wordmark-sub">Solar &amp; Grid EPC</span>
            </div>
          </a>

          <nav className="desktop-nav" aria-label="Primary">
            <a
              href="/#capabilities"
              onClick={(e) => handleNavClick(e, '/', 'capabilities')}
            >
              Capabilities
            </a>
            <a
              href="/#portfolio"
              onClick={(e) => handleNavClick(e, '/', 'portfolio')}
            >
              Portfolio
            </a>
            <a
              href="/#about"
              onClick={(e) => handleNavClick(e, '/', 'about')}
            >
              About
            </a>
            <a
              href="/contact"
              aria-current={isContact ? 'page' : undefined}
              onClick={(e) => handleNavClick(e, '/contact')}
            >
              Contact Us
            </a>
          </nav>

          <div className="header-actions">
            <button
              type="button"
              className="icon-btn"
              onClick={handleToggleTheme}
              aria-label="Toggle color theme"
            >
              <span className="theme-icon-to-light" aria-hidden="true">
                <Sun size={19} />
                <span className="visually-hidden">Switch to light mode</span>
              </span>
              <span className="theme-icon-to-dark" aria-hidden="true">
                <Moon size={19} />
                <span className="visually-hidden">Switch to dark mode</span>
              </span>
            </button>

            <a
              href="/contact"
              className="btn btn-primary header-cta"
              onClick={(e) => handleNavClick(e, '/contact')}
            >
              Get Proposal <ArrowUpRight size={16} aria-hidden="true" />
            </a>

            <button
              type="button"
              className="icon-btn mobile-menu-btn"
              onClick={openDrawer}
              aria-label="Open navigation menu"
              aria-expanded={drawerOpen}
              aria-controls="mobile-nav-drawer"
            >
              <Menu size={20} aria-hidden="true" />
            </button>
          </div>
        </div>
      </header>

      <dialog
        id="mobile-nav-drawer"
        ref={drawerRef}
        className="nav-drawer"
        aria-label="Mobile Navigation"
        onCancel={() => setDrawerOpen(false)}
        onClick={(e) => {
          if (e.target === drawerRef.current) closeDrawer();
        }}
      >
        <div className="nav-drawer-panel">
          <div className="nav-drawer-head">
            <div className="brand-lockup">
              <img
                src="/images/sr-sungrid-logo.svg"
                alt=""
                width={32}
                height={35}
                className="brand-logo-img"
              />
              <span className="brand-wordmark">{COMPANY_INFO.brandName}</span>
            </div>
            <button
              type="button"
              className="icon-btn"
              onClick={closeDrawer}
              aria-label="Close navigation menu"
              autoFocus
            >
              <X size={20} aria-hidden="true" />
            </button>
          </div>

          <nav aria-label="Mobile">
            <ul className="nav-drawer-links">
              <li>
                <a
                  href="/"
                  aria-current={!isContact ? 'page' : undefined}
                  onClick={(e) => handleNavClick(e, '/')}
                >
                  <span>Home</span>
                  <ArrowUpRight size={16} aria-hidden="true" />
                </a>
              </li>
              <li>
                <a
                  href="/#capabilities"
                  onClick={(e) => handleNavClick(e, '/', 'capabilities')}
                >
                  <span>Capabilities</span>
                  <ArrowUpRight size={16} aria-hidden="true" />
                </a>
              </li>
              <li>
                <a
                  href="/#portfolio"
                  onClick={(e) => handleNavClick(e, '/', 'portfolio')}
                >
                  <span>Portfolio</span>
                  <ArrowUpRight size={16} aria-hidden="true" />
                </a>
              </li>
              <li>
                <a
                  href="/#about"
                  onClick={(e) => handleNavClick(e, '/', 'about')}
                >
                  <span>About</span>
                  <ArrowUpRight size={16} aria-hidden="true" />
                </a>
              </li>
              <li>
                <a
                  href="/contact"
                  aria-current={isContact ? 'page' : undefined}
                  onClick={(e) => handleNavClick(e, '/contact')}
                >
                  <span>Contact Us</span>
                  <ArrowUpRight size={16} aria-hidden="true" />
                </a>
              </li>
            </ul>
          </nav>

          <a
            href="/contact"
            className="btn btn-primary"
            onClick={(e) => handleNavClick(e, '/contact')}
          >
            Get Project Proposal
          </a>
        </div>
      </dialog>
    </>
  );
}
