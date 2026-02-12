import React, { useState } from 'react';
import '../styles/InstagramCard.css';

function InstagramCard({ author, caption, image }) {
  const [count, setCount] = useState(0);

  const handleLike = () => {
    setCount(count + 1);
  };

  const handleDislike = () => {
    setCount(count - 1);
  };

  return (
    <div className="instagram-card">
      {/* Header */}
      <div className="card-header">
        <div className="author-info">
          <div className="avatar">{author.charAt(0).toUpperCase()}</div>
          <span className="author-name">{author}</span>
        </div>
        <span className="more-options">...</span>
      </div>

      {/* Image */}
      <div className="card-image">
        <img src={image} alt="Post" />
      </div>

      {/* Actions */}
      <div className="card-actions">
        <button
          className="like-button"
          onClick={handleLike}
          title="Like"
        >
          <span className="heart-icon">👍</span> Like
        </button>
        <button
          className="dislike-button"
          onClick={handleDislike}
          title="Dislike"
        >
          <span className="dislike-icon">👎</span> Dislike
        </button>
      </div>

      {/* Count */}
      <div className="likes-count">
        <strong>Count: {count}</strong>
      </div>

      {/* Caption */}
      <div className="card-caption">
        <strong>{author}:</strong> {caption}
      </div>

      {count >= 10 && (
        <div className="engagement-message">
          🎉 Your post is getting good reach
          🎉 Your post is getting good engagement!
        </div>
      )}
    </div>
  );
}

export default InstagramCard;
