import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

function Swipe() {
  const navigate = useNavigate();
  const [blogs, setBlogs] = useState([]);
  const [index, setIndex] = useState(0);
  const [likedIds, setLikedIds] = useState(new Set());

  // Load sample blogs on mount
  useEffect(() => {
    const sampleBlogs = [
      {
        id: "sample_goa_001",
        title: "Goa Beaches",
        location: "Goa, India",
        description: "Experience the stunning beaches of Goa with golden sands and crystal-clear waters. Perfect for relaxation and water sports! 🌊",
        image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=500&h=300&fit=crop",
        likes: 0,
        comments: [],
      },
      {
        id: "sample_manali_002",
        title: "Manali Mountains",
        location: "Manali, Himachal Pradesh",
        description: "Snow-capped mountains, adventure trails, and breathtaking landscapes. Manali is a must-visit for nature lovers. 🏔️",
        image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=500&h=300&fit=crop",
        likes: 0,
        comments: [],
      },
      {
        id: "sample_rishikesh_003",
        title: "Rishikesh Adventure",
        location: "Rishikesh, Uttarakhand",
        description: "Thrilling river rafting, meditation, and yoga retreats. Rishikesh offers the perfect blend of adventure and peace! 🧘",
        image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=500&h=300&fit=crop",
        likes: 0,
        comments: [],
      },
      {
        id: "sample_kerala_004",
        title: "Kerala Backwaters",
        location: "Kerala, India",
        description: "Cruise through scenic backwaters, experience houseboat rides, and witness stunning sunsets. 🌅",
        image: "https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?w=500&h=300&fit=crop",
        likes: 0,
        comments: [],
      },
    ];

    setBlogs(sampleBlogs);

    // Load liked IDs
    const liked = JSON.parse(localStorage.getItem("travelgramLiked")) || [];
    setLikedIds(new Set(liked));
  }, []);

  const handleLike = () => {
    if (!blogs[index]) return;

    const currentPost = blogs[index];
    const newLikedIds = new Set(likedIds);
    newLikedIds.add(currentPost.id);

    // Get existing posts
    const existing = JSON.parse(localStorage.getItem("travelgramPosts")) || [];

    // Check if post already exists
    const postExists = existing.some((p) => p.id === currentPost.id);

    if (!postExists) {
      // Add to posts with proper structure
      const postToAdd = {
        ...currentPost,
        likes: 1,
        createdAt: new Date().toISOString(),
      };
      localStorage.setItem(
        "travelgramPosts",
        JSON.stringify([postToAdd, ...existing])
      );
    }

    setLikedIds(newLikedIds);
    localStorage.setItem("travelgramLiked", Array.from(newLikedIds));
    setIndex((prev) => prev + 1);
  };

  const handleDislike = () => {
    setIndex((prev) => prev + 1);
  };

  const handleSkipAll = () => {
    navigate("/home");
  };

  // End of swipe
  if (index >= blogs.length) {
    return (
      <div className="container mt-5">
        <div className="text-center py-5">
          <div style={{ fontSize: "48px", marginBottom: "20px" }}>🎉</div>
          <h2>You've reached the end!</h2>
          <p className="text-muted mb-4">
            You've swiped through all available travel stories.
          </p>
          <button className="btn btn-primary btn-lg" onClick={handleSkipAll}>
            Back to Home
          </button>
        </div>
      </div>
    );
  }

  const current = blogs[index];
  const progress = Math.round(((index + 1) / blogs.length) * 100);

  return (
    <div className="container mt-4">
      {/* Header */}
      <div className="text-center mb-4">
        <h2>🔄 Explore Travel Stories</h2>
        <p className="text-muted">
          Swipe through travel blogs and find your next adventure!
        </p>
      </div>

      {/* Progress Bar */}
      <div className="mb-3">
        <div className="progress" style={{ height: "8px" }}>
          <div
            className="progress-bar"
            role="progressbar"
            style={{ width: `${progress}%` }}
          ></div>
        </div>
        <small className="text-muted">
          {index + 1} of {blogs.length}
        </small>
      </div>

      {/* Card */}
      <div className="row justify-content-center mb-4">
        <div className="col-md-6">
          <div className="card shadow h-100" style={{ cursor: "grab" }}>
            {/* Image */}
            <div style={{ position: "relative", overflow: "hidden" }}>
              <img
                src={current.image}
                alt={current.title}
                className="card-img-top"
                style={{
                  height: "400px",
                  objectFit: "cover",
                }}
                onError={(e) => {
                  e.target.src =
                    "https://via.placeholder.com/500x400?text=Travel";
                }}
              />
              <span
                className="badge bg-primary position-absolute"
                style={{ top: "10px", right: "10px" }}
              >
                {index + 1}/{blogs.length}
              </span>
            </div>

            {/* Content */}
            <div className="card-body">
              <h2 className="card-title">{current.title}</h2>

              {current.location && (
                <p className="text-muted mb-3">
                  <strong>📍</strong> {current.location}
                </p>
              )}

              <p className="card-text" style={{ fontSize: "16px" }}>
                {current.description}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="row justify-content-center">
        <div className="col-md-6">
          <div className="d-grid gap-2 d-sm-flex justify-content-center">
            <button
              className="btn btn-lg btn-outline-danger flex-grow-1"
              onClick={handleDislike}
              title="Dislike this post"
            >
              ❌ Not Interested
            </button>

            <button
              className="btn btn-lg btn-danger flex-grow-1"
              onClick={handleLike}
              title="Like this post"
            >
              ❤️ Add to Likes
            </button>
          </div>

          <div className="d-grid gap-2 mt-2">
            <button
              className="btn btn-outline-secondary"
              onClick={handleSkipAll}
            >
              Skip All
            </button>
          </div>
        </div>
      </div>

      {/* Swipe Hint */}
      <div className="text-center mt-4">
        <small className="text-muted">
          ← Swipe left to dislike | Swipe right to like →
        </small>
      </div>
    </div>
  );
}

export default Swipe;