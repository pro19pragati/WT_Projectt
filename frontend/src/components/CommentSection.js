import { useState } from "react";
import PropTypes from "prop-types";

function CommentSection({ comments = [], onAddComment, isLoading = false }) {
  const [newComment, setNewComment] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    const trimmed = newComment.trim();

    if (!trimmed) {
      alert("Please enter a comment");
      return;
    }

    onAddComment(trimmed);
    setNewComment("");
  };

  return (
    <div className="comments-section">
      <h5 className="mb-3">💬 Comments ({comments.length})</h5>

      {/* Comments List */}
      <div className="comments-list mb-4">
        {comments && comments.length > 0 ? (
          <div
            style={{
              maxHeight: "300px",
              overflowY: "auto",
              paddingRight: "8px",
            }}
          >
            {comments.map((comment, idx) => (
              <div key={idx} className="comment-item slide-in">
                <div className="comment-author">👤 Anonymous</div>
                <div className="comment-text">{comment}</div>
              </div>
            ))}
          </div>
        ) : (
          <div className="empty-state">
            <p>No comments yet. Be the first to comment! 👇</p>
          </div>
        )}
      </div>

      {/* Add Comment Input */}
      <form onSubmit={handleSubmit} className="comment-input-group">
        <input
          type="text"
          className="form-control"
          placeholder="Add a comment..."
          value={newComment}
          onChange={(e) => setNewComment(e.target.value)}
          disabled={isLoading}
          maxLength="280"
        />
        <button
          type="submit"
          className="btn btn-primary btn-sm"
          disabled={isLoading || !newComment.trim()}
        >
          {isLoading ? "..." : "Post"}
        </button>
      </form>

      {/* Character count */}
      {newComment.length > 0 && (
        <small className="text-muted d-block mt-2">
          {newComment.length}/280 characters
        </small>
      )}
    </div>
  );
}

CommentSection.propTypes = {
  comments: PropTypes.array,
  onAddComment: PropTypes.func.isRequired,
  isLoading: PropTypes.bool,
};

export default CommentSection;
