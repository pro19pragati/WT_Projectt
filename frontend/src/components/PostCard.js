import { useNavigate } from "react-router-dom";
import PropTypes from "prop-types";

function PostCard({ post, index, onLike, onShare }) {
  const navigate = useNavigate();

  const handleViewPost = () => {
    navigate(`/post/${post.id}`, { state: { post, index } });
  };

  const handleLike = (e) => {
    e.stopPropagation();
    onLike(index);
  };

  const handleShare = (e) => {
    e.stopPropagation();
    if (onShare) {
      onShare(post);
    } else {
      // Default share behavior
      const text = `Check out: ${post.title} - ${window.location.origin}/post/${post.id}`;
      if (navigator.share) {
        navigator.share({ title: post.title, text });
      } else {
        navigator.clipboard.writeText(text);
        alert("Link copied to clipboard!");
      }
    }
  };

  return (
    <div className="col-lg-4 col-md-6 col-sm-12 mb-4 slide-in">
      <div className="card h-100">
        {/* Image Section */}
        <div
          onClick={handleViewPost}
          style={{ cursor: "pointer", overflow: "hidden" }}
        >
          {post.image && (
            <img
              src={post.image}
              className="card-img-top"
              alt={post.title}
              onError={(e) => {
                e.target.src =
                  "https://via.placeholder.com/400x300?text=Travel+Blog";
              }}
            />
          )}
        </div>

        {/* Content Section */}
        <div className="card-body" onClick={handleViewPost} style={{ cursor: "pointer" }}>
          <h5 className="card-title">{post.title}</h5>
          <p className="card-text ">{post.description}</p>

          {post.location && (
            <small className="text-muted">
              📍 {post.location}
            </small>
          )}
        </div>

        {/* Action Buttons Section */}
        <div className="card-footer bg-white border-top">
          <div className="action-buttons">
            <button
              className="btn btn-outline-danger btn-sm"
              onClick={handleLike}
              title="Like this post"
            >
              ❤️ {post.likes || 0}
            </button>

            <button
              className="btn btn-outline-secondary btn-sm"
              onClick={handleViewPost}
              title="View comments"
            >
              💬 {post.comments?.length || 0}
            </button>

            <button
              className="btn btn-outline-primary btn-sm"
              onClick={handleShare}
              title="Share this post"
            >
              📤
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

PostCard.propTypes = {
  post: PropTypes.shape({
    id: PropTypes.oneOfType([PropTypes.string, PropTypes.number]).isRequired,
    title: PropTypes.string.isRequired,
    description: PropTypes.string.isRequired,
    image: PropTypes.string,
    location: PropTypes.string,
    likes: PropTypes.number,
    comments: PropTypes.array,
  }).isRequired,
  index: PropTypes.number.isRequired,
  onLike: PropTypes.func.isRequired,
  onShare: PropTypes.func,
};

export default PostCard;
