/**
 * SearchBar.jsx — Live Search Component
 * React Blog UI | Ayush Gupta
 *
 * Features:
 *  - Controlled input with useState
 *  - Instant filtering on every keystroke
 *  - Animated clear button
 *  - Search icon with focus color change
 *  - Accessible label and ARIA attributes
 *
 * Props:
 *  @param {string}   value      — Current search query (controlled)
 *  @param {Function} onChange   — Callback when query changes
 *  @param {number}   resultCount — Number of matching results to display
 */

import './SearchBar.css';

/**
 * SearchBar Component
 * Renders a pill-shaped search input with a clear button.
 *
 * @param {{ value: string, onChange: Function, resultCount: number }} props
 */
function SearchBar({ value, onChange, resultCount }) {
  // Handle input change — lift state up to parent
  const handleChange = (e) => {
    onChange(e.target.value);
  };

  // Clear the search query
  const handleClear = () => {
    onChange('');
  };

  return (
    <div className="searchbar" role="search">
      {/* Label for accessibility (visually hidden via container context) */}
      <label htmlFor="blog-search" className="sr-only">
        Search blog posts
      </label>

      {/* Search Input Container */}
      <div className="searchbar__container">
        {/* Search Icon */}
        <span className="searchbar__icon" aria-hidden="true">
          🔍
        </span>

        {/* Text Input */}
        <input
          id="blog-search"
          type="text"
          className="searchbar__input"
          placeholder="Search by title, category, or author..."
          value={value}
          onChange={handleChange}
          autoComplete="off"
          spellCheck="false"
          aria-label="Search blog posts"
          aria-controls="posts-grid"
          aria-autocomplete="none"
        />

        {/* Clear Button — visible only when there is input */}
        <button
          className={`searchbar__clear ${value.length > 0 ? 'visible' : ''}`}
          onClick={handleClear}
          aria-label="Clear search"
          tabIndex={value.length > 0 ? 0 : -1}
          type="button"
        >
          ✕
        </button>
      </div>

      {/* Result Hint — shown below the input */}
      {value.length > 0 && (
        <p className="searchbar__hint" aria-live="polite" aria-atomic="true">
          {resultCount === 0
            ? 'No results found'
            : `${resultCount} result${resultCount !== 1 ? 's' : ''} found`}
        </p>
      )}
    </div>
  );
}

export default SearchBar;
