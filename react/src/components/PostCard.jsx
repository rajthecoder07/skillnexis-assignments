/**
 * PostCard.jsx — Reusable Blog Post Card
 * React Blog UI | Ayush Gupta
 *
 * Features:
 *  - Gradient image placeholder (category-based color)
 *  - Glassmorphism category badge
 *  - Author avatar (initials)
 *  - Read time chip
 *  - Hover lift animation
 *  - Read More button with arrow
 *
 * Props:
 *  @param {Object} post — A single post object from posts.json
 *    @param {number} post.id
 *    @param {string} post.title
 *    @param {string} post.description
 *    @param {string} post.category
 *    @param {string} post.author
 *    @param {string} post.date
 *    @param {string} post.readTime
 */

import './PostCard.css';

/**
 * Derives a CSS class suffix from a category string.
 * e.g. "UI Design" → "ui-design"
 *
 * @param {string} category
 * @returns {string}
 */
function getCategoryClass(category) {
  return category.toLowerCase().replace(/\s+/g, '-');
}

/**
 * Returns the emoji icon for the image placeholder based on category.
 *
 * @param {string} category
 * @returns {string}
 */
function getCategoryIcon(category) {
  const icons = {
    'React':           '⚛️',
    'JavaScript':      '🟨',
    'CSS':             '🎨',
    'HTML':            '🏗️',
    'Frontend':        '💻',
    'UI Design':       '✨',
    'Web Development': '🌐',
  };
  return icons[category] ?? '📄';
}

/**
 * Returns the initials of an author name.
 * e.g. "Ayush Gupta" → "AG"
 *
 * @param {string} name
 * @returns {string}
 */
function getInitials(name) {
  return name
    .split(' ')
    .map((part) => part[0])
    .join('')
    .toUpperCase()
    .slice(0, 2);
}

/**
 * PostCard Component
 * Renders a single blog post as a premium card.
 *
 * @param {{ post: Object }} props
 */
function PostCard({ post }) {
  const { title, description, category, author, date, readTime } = post;

  // CSS class for category-based gradient
  const categoryClass = getCategoryClass(category);

  // Author initials for avatar
  const initials = getInitials(author);

  return (
    <article
      className="post-card"
      role="article"
      aria-label={`Blog post: ${title}`}
    >
      {/* ── Image / Illustration Placeholder ── */}
      <div className="post-card__image-wrap">
        <div
          className={`post-card__image post-card__image--${categoryClass}`}
          aria-hidden="true"
        >
          <span role="img" aria-label={category}>
            {getCategoryIcon(category)}
          </span>
        </div>

        {/* Category Badge */}
        <span className="post-card__badge">{category}</span>

        {/* Read Time Chip */}
        <span className="post-card__read-time" aria-label={`Read time: ${readTime}`}>
          ⏱ {readTime}
        </span>
      </div>

      {/* ── Card Body ── */}
      <div className="post-card__body">
        {/* Post Title */}
        <h3 className="post-card__title">{title}</h3>

        {/* Post Description */}
        <p className="post-card__description">{description}</p>

        {/* Divider */}
        <div className="post-card__divider" aria-hidden="true" />

        {/* Meta Row: Author + Read More Button */}
        <div className="post-card__meta">
          {/* Author Info */}
          <div className="post-card__author">
            {/* Avatar with initials */}
            <div className="post-card__avatar" aria-hidden="true">
              {initials}
            </div>

            <div className="post-card__author-info">
              <span className="post-card__author-name">{author}</span>
              <time className="post-card__date" dateTime={date}>
                {date}
              </time>
            </div>
          </div>

          {/* Read More Button */}
          <button
            className="post-card__btn"
            type="button"
            aria-label={`Read more about: ${title}`}
            onClick={() => alert(`Opening: "${title}"\n\n(In a real app this would navigate to the full post page.)`)}
          >
            Read More
            <span className="post-card__btn-arrow" aria-hidden="true">→</span>
          </button>
        </div>
      </div>
    </article>
  );
}

export default PostCard;
