/**
 * Header.jsx — Sticky Navigation Bar
 * React Blog UI | Ayush Gupta
 *
 * Features:
 *  - Glassmorphism sticky navbar
 *  - Logo with gradient icon
 *  - Desktop nav links with underline hover effect
 *  - Responsive hamburger menu for mobile
 *  - Scroll-based shadow enhancement
 */

import { useState, useEffect } from 'react';
import './Header.css';

// Navigation links configuration
const NAV_LINKS = [
  { label: 'Home',       href: '#home' },
  { label: 'Blogs',      href: '#blogs' },
  { label: 'Categories', href: '#categories' },
  { label: 'About',      href: '#about' },
  { label: 'Contact',    href: '#contact', isCtA: true },
];

/**
 * Header Component
 * Renders the sticky top navigation bar with responsive mobile menu.
 */
function Header() {
  // Track if the menu is open on mobile
  const [menuOpen, setMenuOpen] = useState(false);

  // Track scroll position to add shadow on scroll
  const [scrolled, setScrolled] = useState(false);

  // Listen to scroll events and update state
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });

    // Cleanup listener on unmount
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mobile menu when a link is clicked
  const handleNavClick = () => {
    setMenuOpen(false);
  };

  // Toggle hamburger menu
  const toggleMenu = () => {
    setMenuOpen(prev => !prev);
  };

  return (
    <header className={`header ${scrolled ? 'scrolled' : ''}`} role="banner">
      {/* ── Desktop & Main Navbar ── */}
      <div className="header__inner">
        {/* Logo */}
        <a href="#home" className="header__logo" aria-label="React Blog Home">
          <div className="header__logo-icon" aria-hidden="true">RB</div>
          <span className="header__logo-text">
            React <span>Blog</span>
          </span>
        </a>

        {/* Desktop Navigation */}
        <nav className="header__nav" aria-label="Main navigation">
          {NAV_LINKS.map(({ label, href, isCtA }) => (
            <a
              key={label}
              href={href}
              className={`header__nav-link ${isCtA ? 'header__cta' : ''}`}
              onClick={handleNavClick}
            >
              {label}
            </a>
          ))}
        </nav>

        {/* Hamburger Button (mobile only) */}
        <button
          className={`header__hamburger ${menuOpen ? 'open' : ''}`}
          onClick={toggleMenu}
          aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={menuOpen}
          aria-controls="mobile-menu"
        >
          <span className="header__hamburger-line" aria-hidden="true" />
          <span className="header__hamburger-line" aria-hidden="true" />
          <span className="header__hamburger-line" aria-hidden="true" />
        </button>
      </div>

      {/* ── Mobile Menu ── */}
      <nav
        id="mobile-menu"
        className={`header__mobile-menu ${menuOpen ? 'open' : ''}`}
        aria-label="Mobile navigation"
        aria-hidden={!menuOpen}
      >
        {NAV_LINKS.map(({ label, href, isCtA }) => (
          <a
            key={label}
            href={href}
            className={`header__mobile-link ${isCtA ? 'header__mobile-cta' : ''}`}
            onClick={handleNavClick}
          >
            {label}
          </a>
        ))}
      </nav>
    </header>
  );
}

export default Header;
