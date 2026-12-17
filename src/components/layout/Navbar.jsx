import { useState } from 'react';
import { NavLink } from 'react-router-dom';
import { FiMenu, FiX, FiArrowUpRight } from 'react-icons/fi';
import { siteConfig } from '../../data/siteConfig';
import Container from '../ui/Container';
import BrandLogo from '../ui/BrandLogo';
import Button from '../ui/Button';

export default function Navbar() {
  const [open, setOpen] = useState(false);

  const linkClass = ({ isActive }) =>
    `relative py-1 text-sm transition-colors duration-200 after:absolute after:left-0 after:bottom-0 after:h-[2px] after:w-full after:origin-left after:transition-transform after:duration-200 ${
      isActive
        ? 'font-bold text-ink after:scale-x-100 after:bg-brand'
        : 'font-medium text-ink-muted hover:text-ink after:scale-x-0 hover:after:scale-x-100 after:bg-ink'
    }`;

  return (
    <header className="sticky top-0 z-50 border-b border-line-light bg-canvas/90 backdrop-blur-md">
      <Container>
        <div className="flex h-16 sm:h-20 items-center justify-between">
          <BrandLogo theme="light" size="lg" />

          {/* Desktop nav + CTA aligned to the right */}
          <div className="hidden md:flex items-center gap-9">
            <nav className="flex items-center gap-8" aria-label="Primary">
              {siteConfig.navLinks.map((link) => (
                <NavLink key={link.to} to={link.to} className={linkClass}>
                  {link.label}
                </NavLink>
              ))}
            </nav>

            <Button to="/contact" variant="primary" className="px-5 py-2.5">
              Start a Project
              <FiArrowUpRight className="w-4 h-4" />
            </Button>
          </div>

          {/* Mobile toggle */}
          <button
            type="button"
            onClick={() => setOpen((prev) => !prev)}
            className="md:hidden p-2 rounded-lg text-ink hover:bg-canvas-sand transition-colors"
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
          >
            {open ? <FiX className="w-5 h-5" /> : <FiMenu className="w-5 h-5" />}
          </button>
        </div>

        {/* Mobile menu */}
        {open && (
          <div className="md:hidden border-t border-line-light py-6 space-y-5">
            <nav className="flex flex-col gap-3" aria-label="Mobile">
              {siteConfig.navLinks.map((link) => (
                <NavLink
                  key={link.to}
                  to={link.to}
                  onClick={() => setOpen(false)}
                  className={({ isActive }) =>
                    `py-1.5 text-lg ${
                      isActive
                        ? 'font-bold text-brand underline decoration-2 underline-offset-4'
                        : 'font-medium text-ink-muted hover:text-ink'
                    }`
                  }
                >
                  {link.label}
                </NavLink>
              ))}
            </nav>

            <div className="pt-4 border-t border-line-light">
              <Button
                to="/contact"
                variant="primary"
                className="w-full"
                onClick={() => setOpen(false)}
              >
                Start a Project
                <FiArrowUpRight className="w-4 h-4" />
              </Button>
            </div>
          </div>
        )}
      </Container>
    </header>
  );
}
