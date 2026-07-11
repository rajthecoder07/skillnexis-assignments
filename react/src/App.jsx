/**
 * App.jsx — Root Application Component
 * React Blog UI | Ayush Gupta
 *
 * React Concepts Demonstrated:
 *  ✔ Functional Components
 *  ✔ useState() — search query, active category, back-to-top visibility
 *  ✔ Array.map() — render posts from JSON
 *  ✔ Array.filter() — filter posts by search & category
 *  ✔ Conditional Rendering — empty state, back-to-top button
 *  ✔ Props — passing data & callbacks to child components
 *  ✔ JSON Data Import — posts loaded directly from posts.json
 *  ✔ Component Reusability — Header, SearchBar, Filter, PostCard, Footer
 *  ✔ useEffect() — scroll listener for back-to-top button
 */

import { useState, useEffect, useMemo } from 'react';

// Component imports
import Header   from './components/Header';
import SearchBar from './components/SearchBar';
import Filter   from './components/Filter';
import PostCard  from './components/PostCard';
import Footer   from './components/Footer';

// JSON data — all blog posts
import postsData from './data/posts.json';

// Styles
import './App.css';

/**
 * App Component
 * Manages global state (search query, active category) and
 * derives filtered posts from those state values.
 */
function App() {
  // ── State ──────────────────────────────────────────────────
  /** Current search query string */
  const [searchQuery, setSearchQuery] = useState('');

  /** Currently selected category ("All" = no filter) */
  const [activeCategory, setActiveCategory] = useState('All');

  /** Whether the "back to top" button should be visible */
  const [showBackToTop, setShowBackToTop] = useState(false);

  // ── Scroll Listener ────────────────────────────────────────
  useEffect(() => {
    const handleScroll = () => {
      // Show button after scrolling down 300px
      setShowBackToTop(window.scrollY > 300);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });

    // Cleanup on unmount
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // ── Derived Data ───────────────────────────────────────────

  /**
   * Extract unique categories from all posts.
   * Computed once and memoized.
   */
  const categories = useMemo(() => {
    const unique = [...new Set(postsData.map((post) => post.category))];
    return unique.sort();
  }, []);

  /**
   * Count posts per category.
   * Used by the Filter component to show badge counts.
   */
  const categoryCounts = useMemo(() => {
    return postsData.reduce((acc, post) => {
      acc[post.category] = (acc[post.category] ?? 0) + 1;
      return acc;
    }, {});
  }, []);

  /**
   * Filtered posts — derived from searchQuery + activeCategory.
   * No side effects needed; computed on every render from state.
   */
  const filteredPosts = useMemo(() => {
    const query = searchQuery.toLowerCase().trim();

    return postsData.filter((post) => {
      // Category filter: "All" shows everything
      const matchesCategory =
        activeCategory === 'All' || post.category === activeCategory;

      // Search filter: matches title, description, category, or author
      const matchesSearch =
        query === '' ||
        post.title.toLowerCase().includes(query) ||
        post.description.toLowerCase().includes(query) ||
        post.category.toLowerCase().includes(query) ||
        post.author.toLowerCase().includes(query);

      return matchesCategory && matchesSearch;
    });
  }, [searchQuery, activeCategory]);

  // ── Handler Functions ──────────────────────────────────────

  /** Update search query state */
  const handleSearchChange = (value) => {
    setSearchQuery(value);
  };

  /** Update active category and reset search on new filter */
  const handleCategoryChange = (category) => {
    setActiveCategory(category);
  };

  /** Reset all filters to default */
  const handleResetFilters = () => {
    setSearchQuery('');
    setActiveCategory('All');
  };

  /** Smooth scroll back to the top */
  const handleBackToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // ── Computed Display Values ────────────────────────────────
  const totalPosts      = postsData.length;
  const totalCategories = categories.length;
  const matchingCount   = filteredPosts.length;

  // ── Render ─────────────────────────────────────────────────
  return (
    <div className="app">
      {/* ── Navigation Header ── */}
      <Header />

      {/* ── Hero Section ── */}
      <section className="hero" id="home" aria-labelledby="hero-title">
        <div className="hero__container">
          {/* Badge */}
          <div className="hero__badge" aria-hidden="true">
            ⚛️ Built with React 19 + Vite
          </div>

          {/* Title */}
          <h1 className="hero__title" id="hero-title">
            React{' '}
            <span className="hero__title-gradient">Blog UI</span>
          </h1>

          {/* Subtitle */}
          <p className="hero__subtitle">
            A modern blog interface built with React using reusable components,
            JSON data, search, and category filters.
          </p>

          {/* Search Bar in Hero */}
          <div className="hero__search">
            <SearchBar
              value={searchQuery}
              onChange={handleSearchChange}
              resultCount={matchingCount}
            />
          </div>

          {/* Hero Statistics Chips */}
          <div className="hero__stats" aria-label="Blog statistics">
            <div className="hero__stat">
              <span className="hero__stat-value">{totalPosts}</span>
              &nbsp;Total Posts
            </div>
            <div className="hero__stat">
              <span className="hero__stat-value">{totalCategories}</span>
              &nbsp;Categories
            </div>
            <div className="hero__stat">
              <span className="hero__stat-value">{matchingCount}</span>
              &nbsp;Showing Now
            </div>
          </div>
        </div>
      </section>

      {/* ── Statistics Bar ── */}
      <div className="stats-bar" role="status" aria-live="polite" aria-atomic="true">
        <div className="stats-bar__inner">
          <div className="stats-bar__items">
            {/* Total Posts */}
            <div className="stats-bar__item">
              <span className="stats-bar__number">{totalPosts}</span>
              <span className="stats-bar__label">Total Posts</span>
            </div>

            {/* Total Categories */}
            <div className="stats-bar__item">
              <span className="stats-bar__number">{totalCategories}</span>
              <span className="stats-bar__label">Categories</span>
            </div>

            {/* Matching Results */}
            <div className="stats-bar__item">
              <span className="stats-bar__number">{matchingCount}</span>
              <span className="stats-bar__label">Results</span>
            </div>
          </div>

          {/* Active Filter Indicator */}
          {(activeCategory !== 'All' || searchQuery) && (
            <div className="stats-bar__active-filter">
              🔎 Filtering:{' '}
              {activeCategory !== 'All' ? activeCategory : ''}
              {activeCategory !== 'All' && searchQuery ? ' + ' : ''}
              {searchQuery ? `"${searchQuery}"` : ''}
            </div>
          )}
        </div>
      </div>

      {/* ── Category Filter ── */}
      <Filter
        categories={categories}
        activeCategory={activeCategory}
        onCategoryChange={handleCategoryChange}
        categoryCounts={categoryCounts}
        totalPosts={totalPosts}
      />

      {/* ── Main Content ── */}
      <main className="main-content" id="blogs" aria-label="Blog posts">
        {/* Section Heading */}
        <div className="posts-heading">
          <h2 className="posts-heading__title">
            {activeCategory === 'All' ? (
              <>Latest <span>Articles</span></>
            ) : (
              <><span>{activeCategory}</span> Posts</>
            )}
          </h2>
          <span className="posts-heading__count">
            {matchingCount} post{matchingCount !== 1 ? 's' : ''}
          </span>
        </div>

        {/* Posts Grid or Empty State */}
        <div
          className="posts-grid"
          id="posts-grid"
          role="list"
          aria-label="Blog post cards"
        >
          {filteredPosts.length > 0 ? (
            /* Render each post using PostCard via Array.map() */
            filteredPosts.map((post) => (
              <div key={post.id} role="listitem">
                <PostCard post={post} />
              </div>
            ))
          ) : (
            /* Empty State */
            <div className="empty-state" role="status">
              <div className="empty-state__icon" aria-hidden="true">🔍</div>
              <h3 className="empty-state__title">No blog posts found.</h3>
              <p className="empty-state__subtitle">
                We couldn't find any posts matching{' '}
                {searchQuery && <strong>"{searchQuery}"</strong>}
                {searchQuery && activeCategory !== 'All' && ' in '}
                {activeCategory !== 'All' && (
                  <strong>the "{activeCategory}" category</strong>
                )}
                . Try a different search term or category.
              </p>
              <button
                className="empty-state__btn"
                onClick={handleResetFilters}
                type="button"
                aria-label="Reset all filters"
              >
                Reset Filters
              </button>
            </div>
          )}
        </div>
      </main>

      {/* ── Footer ── */}
      <Footer />

      {/* ── Back to Top Button ── */}
      <button
        className={`back-to-top ${showBackToTop ? 'visible' : ''}`}
        onClick={handleBackToTop}
        aria-label="Back to top"
        title="Back to top"
        type="button"
      >
        ↑
      </button>
    </div>
  );
}

export default App;
