/**
 * Footer.jsx — Professional Site Footer
 * React Blog UI | Ayush Gupta
 *
 * Features:
 *  - Dark themed footer with gradient accent line
 *  - Brand column with logo and description
 *  - Social media links (GitHub, LinkedIn, Twitter, Instagram)
 *  - Quick Links and Categories columns
 *  - Tech stack tags
 *  - Bottom copyright bar
 *  - Animated heart
 */

import './Footer.css';

// Quick navigation links
const QUICK_LINKS = [
  { label: 'Home',       href: '#home' },
  { label: 'Blogs',      href: '#blogs' },
  { label: 'Categories', href: '#categories' },
  { label: 'About',      href: '#about' },
  { label: 'Contact',    href: '#contact' },
];

// Category links for footer
const CATEGORY_LINKS = [
  { label: 'React',           href: '#' },
  { label: 'JavaScript',      href: '#' },
  { label: 'CSS',             href: '#' },
  { label: 'HTML',            href: '#' },
  { label: 'Frontend',        href: '#' },
  { label: 'UI Design',       href: '#' },
  { label: 'Web Development', href: '#' },
];

// Social media config
const SOCIAL_LINKS = [
  { label: 'GitHub',    href: 'https://github.com',    icon: '🐙' },
  { label: 'LinkedIn',  href: 'https://linkedin.com',  icon: '💼' },
  { label: 'Twitter',   href: 'https://twitter.com',   icon: '🐦' },
  { label: 'Instagram', href: 'https://instagram.com', icon: '📸' },
];

// Tech stack tags
const TECH_TAGS = [
  'React 19', 'Vite', 'JSX', 'CSS3', 'ES6+', 'Hooks', 'JSON',
];

/**
 * Footer Component
 * Renders the professional site footer with links, socials, and copyright.
 */
function Footer() {
  return (
    <footer className="footer" role="contentinfo">
      <div className="footer__inner">
        {/* ── Top Grid ── */}
        <div className="footer__grid">
          {/* Brand Column */}
          <div className="footer__brand">
            <div className="footer__brand-logo">
              <div className="footer__brand-icon" aria-hidden="true">RB</div>
              <span className="footer__brand-name">
                React <span>Blog</span>
              </span>
            </div>

            <p className="footer__brand-desc">
              A modern, production-quality blog UI built with React 19 and Vite.
              Demonstrating reusable components, JSON-driven rendering,
              live search, and category filtering.
            </p>

            {/* Social Links */}
            <div className="footer__socials" aria-label="Social media links">
              {SOCIAL_LINKS.map(({ label, href, icon }) => (
                <a
                  key={label}
                  href={href}
                  className="footer__social-link"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Visit ${label}`}
                  title={label}
                >
                  {icon}
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links Column */}
          <nav aria-label="Quick links">
            <h3 className="footer__col-title">Quick Links</h3>
            <ul className="footer__links">
              {QUICK_LINKS.map(({ label, href }) => (
                <li key={label}>
                  <a href={href} className="footer__link">
                    <span className="footer__link-arrow">›</span>
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          {/* Categories Column */}
          <nav aria-label="Category links">
            <h3 className="footer__col-title">Categories</h3>
            <ul className="footer__links">
              {CATEGORY_LINKS.map(({ label, href }) => (
                <li key={label}>
                  <a href={href} className="footer__link">
                    <span className="footer__link-arrow">›</span>
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          {/* Tech Stack Column */}
          <div>
            <h3 className="footer__col-title">Built With</h3>
            <div className="footer__tags" aria-label="Technologies used">
              {TECH_TAGS.map((tag) => (
                <span key={tag} className="footer__tag">{tag}</span>
              ))}
            </div>
          </div>
        </div>

        {/* ── Bottom Bar ── */}
        <div className="footer__bottom">
          <p className="footer__copyright">
            © 2026 <strong>Ayush Gupta</strong>. All rights reserved.
          </p>

          <p className="footer__made-with">
            Made with <span className="footer__heart" aria-label="love">❤️</span> using React
          </p>

          <div className="footer__bottom-links">
            <a href="#" className="footer__bottom-link">Privacy Policy</a>
            <a href="#" className="footer__bottom-link">Terms of Use</a>
            <a href="#" className="footer__bottom-link">Sitemap</a>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
