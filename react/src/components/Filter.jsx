/**
 * Filter.jsx — Category Filter Buttons
 * React Blog UI | Ayush Gupta
 *
 * Features:
 *  - "All" button + one button per unique category
 *  - Active state with gradient background
 *  - Post count badge inside each button
 *  - Rendered dynamically from posts data (no hardcoded category list)
 *
 * Props:
 *  @param {string[]}  categories       — List of unique category names
 *  @param {string}    activeCategory   — Currently active filter
 *  @param {Function}  onCategoryChange — Callback when a filter is clicked
 *  @param {Object}    categoryCounts   — Map of category => count
 *  @param {number}    totalPosts       — Total number of posts for "All" badge
 */

import './Filter.css';

/**
 * Filter Component
 * Renders category filter buttons derived from the posts data.
 *
 * @param {{ categories: string[], activeCategory: string, onCategoryChange: Function, categoryCounts: Object, totalPosts: number }} props
 */
function Filter({
  categories,
  activeCategory,
  onCategoryChange,
  categoryCounts,
  totalPosts,
}) {
  return (
    <section className="filter" id="categories" aria-label="Category filters">
      <div className="filter__container">
        {/* Label */}
        <p className="filter__label">Filter by Category</p>

        {/* Button Row */}
        <div className="filter__buttons" role="group" aria-label="Category filter options">
          {/* "All" Button */}
          <button
            className={`filter__btn ${activeCategory === 'All' ? 'active' : ''}`}
            onClick={() => onCategoryChange('All')}
            aria-pressed={activeCategory === 'All'}
            type="button"
          >
            📚 All
            <span className="filter__count">{totalPosts}</span>
          </button>

          {/* Dynamic Category Buttons */}
          {categories.map((category) => (
            <button
              key={category}
              className={`filter__btn ${activeCategory === category ? 'active' : ''}`}
              onClick={() => onCategoryChange(category)}
              aria-pressed={activeCategory === category}
              type="button"
            >
              {/* Category emoji map */}
              {getCategoryEmoji(category)} {category}
              <span className="filter__count">
                {categoryCounts[category] ?? 0}
              </span>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}

/**
 * Returns an emoji icon for each category.
 * Falls back to a generic icon for unknown categories.
 *
 * @param {string} category
 * @returns {string}
 */
function getCategoryEmoji(category) {
  const map = {
    'React':           '⚛️',
    'JavaScript':      '🟨',
    'CSS':             '🎨',
    'HTML':            '🏗️',
    'Frontend':        '💻',
    'UI Design':       '✨',
    'Web Development': '🌐',
  };
  return map[category] ?? '📄';
}

export default Filter;
