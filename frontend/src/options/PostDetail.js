import React, { useState, useEffect } from "react";
import { useParams, useLocation, useNavigate } from "react-router-dom";
import CommentSection from "../components/CommentSection";

function PostDetail() {
  const { id } = useParams();
  const location = useLocation();
  const navigate = useNavigate();
  const [post, setPost] = useState(null);
  const [isLiked, setIsLiked] = useState(false);
  const [loading, setLoading] = useState(false);

  // Load post from localStorage
  useEffect(() => {
    try {
      const posts = JSON.parse(localStorage.getItem("travelgramPosts")) || [];
      const foundPost = posts.find((p) => p.id === id);

      if (foundPost) {
        setPost(foundPost);
        // Check if user has liked this post
        const likedIds = JSON.parse(localStorage.getItem("travelgramLiked")) || [];
        setIsLiked(likedIds.includes(id));
      }
    } catch (error) {
      console.error("Error loading post:", error);
    }
  }, [id]);

  // Handle like button
  const handleLike = () => {
    if (!post) return;

    try {
      const posts = JSON.parse(localStorage.getItem("travelgramPosts")) || [];
      const likedIds = JSON.parse(localStorage.getItem("travelgramLiked")) || [];
      const likedSet = new Set(likedIds);

      let updatedPosts = posts.map((p) => {
        if (p.id === id) {
          if (isLiked) {
            // Unlike
            likedSet.delete(id);
            return { ...p, likes: Math.max(0, (p.likes || 1) - 1) };
          } else {
            // Like
            likedSet.add(id);
            return { ...p, likes: (p.likes || 0) + 1 };
          }
        }
        return p;
      });

      localStorage.setItem("travelgramPosts", JSON.stringify(updatedPosts));
      localStorage.setItem("travelgramLiked", JSON.stringify(Array.from(likedSet)));

      const updatedPost = updatedPosts.find((p) => p.id === id);
      setPost(updatedPost);
      setIsLiked(!isLiked);
    } catch (error) {
      console.error("Error liking post:", error);
      localStorage.removeItem("travelgramLiked");
      setIsLiked(false);
    }
  };

  // Handle add comment
  const handleAddComment = (commentText) => {
    setLoading(true);

    try {
      const posts = JSON.parse(localStorage.getItem("travelgramPosts")) || [];

      const updatedPosts = posts.map((p) => {
        if (p.id === id) {
          return {
            ...p,
            comments: p.comments ? [...p.comments, commentText] : [commentText],
          };
        }
        return p;
      });

      localStorage.setItem("travelgramPosts", JSON.stringify(updatedPosts));

      const updatedPost = updatedPosts.find((p) => p.id === id);
      setPost(updatedPost);

      // Brief success feedback
      setTimeout(() => {
        setLoading(false);
      }, 300);
    } catch (error) {
      console.error("Error adding comment:", error);
      alert("Failed to add comment");
      setLoading(false);
    }
  };

  if (!post) {
    return (
      <div className="container mt-5">
        <div className="text-center py-5">
          <h3>📸 Post not found</h3>
          <p className="text-muted mb-3">The post you're looking for doesn't exist or has been deleted.</p>
          <button
            className="btn btn-primary"
            onClick={() => navigate("/home")}
          >
            ← Back to Home
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="container mt-4">
      <button
        className="btn btn-outline-secondary mb-3"
        onClick={() => navigate(-1)}
      >
        ← Back
      </button>

      <div className="row">
        {/* Main Content */}
        <div className="col-lg-8">
          <div className="card shadow">
            {/* Image */}
            <img
              src={post.image || "https://via.placeholder.com/600x400?text=Travel+Blog"}
              className="card-img-top"
              alt={post.title}
              style={{
                maxHeight: "500px",
                objectFit: "cover",
              }}
              onError={(e) => {
                e.target.src =
                  "https://via.placeholder.com/600x400?text=Travel+Blog";
              }}
            />

            {/* Post Info */}
            <div className="card-body">
              <h2 className="card-title">{post.title}</h2>

              {/* Location & Date */}
              {(post.location || post.createdAt) && (
                <div className="mb-3">
                  {post.location && (
                    <small className="text-muted d-block">
                      <strong>📍</strong> {post.location}
                    </small>
                  )}
                  {post.createdAt && (
                    <small className="text-muted d-block">
                      📅 {new Date(post.createdAt).toLocaleDateString()}
                    </small>
                  )}
                </div>
              )}

              <p className="card-text">{post.description}</p>

              <hr />

              {/* Like Section */}
              <div className="d-flex align-items-center gap-3 mb-3">
                <button
                  className={`btn ${
                    isLiked
                      ? "btn-danger"
                      : "btn-outline-danger"
                  }`}
                  onClick={handleLike}
                  disabled={loading}
                >
                  {isLiked ? "❤️" : "🤍"} {post.likes || 0} Like{post.likes !== 1 ? "s" : ""}
                </button>
                <span className="text-muted">
                  💬 {post.comments?.length || 0} Comment{post.comments?.length !== 1 ? "s" : ""}
                </span>
              </div>
            </div>
          </div>

          {/* Comments Section */}
          <div className="card shadow mt-4">
            <div className="card-body">
              <CommentSection
                comments={post.comments || []}
                onAddComment={handleAddComment}
                isLoading={loading}
              />
            </div>
          </div>
        </div>

        {/* Sidebar (Optional - Related Info) */}
        <div className="col-lg-4">
          <div className="card shadow sticky-top" style={{ top: "20px" }}>
            <div className="card-body">
              <h5>📊 Post Stats</h5>
              <hr />
              <div className="row text-center">
                <div className="col-6">
                  <h6>{post.likes || 0}</h6>
                  <small className="text-muted">Likes</small>
                </div>
                <div className="col-6">
                  <h6>{post.comments?.length || 0}</h6>
                  <small className="text-muted">Comments</small>
                </div>
              </div>
            </div>
          </div>

          {/* Share Card */}
          <div className="card shadow mt-3">
            <div className="card-body">
              <h5>📤 Share</h5>
              <hr />
              <button
                className="btn btn-primary w-100 mb-2"
                onClick={() => {
                  const shareText = `Check out "${post.title}"! 🌍`;
                  navigator.clipboard.writeText(
                    `${shareText} ${window.location.href}`
                  );
                  alert("Link copied! 🎉");
                }}
              >
                Copy Link
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default PostDetail;