import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import PostCard from "../components/PostCard";

function Home() {
  const navigate = useNavigate();
  const [posts, setPosts] = useState([]);
  const [likedPostIds, setLikedPostIds] = useState(new Set());

  // Load posts from localStorage
  useEffect(() => {
    try {
      const allPosts = JSON.parse(localStorage.getItem("travelgramPosts")) || [];
      const cleanedPosts = allPosts.filter((item) => item && item.title && item.id);
      setPosts(cleanedPosts);
    } catch (e) {
      localStorage.removeItem("travelgramPosts");
      setPosts([]);
    }

    // Load liked post IDs
    try {
      const liked = JSON.parse(localStorage.getItem("travelgramLiked")) || [];
      setLikedPostIds(new Set(liked));
    } catch (e) {
      localStorage.removeItem("travelgramLiked");
      setLikedPostIds(new Set());
    }
  }, []);
const handleLike = (index) => {
  const post = posts[index];
  const newLikedIds = new Set(likedPostIds);
  const isAlreadyLiked = newLikedIds.has(post.id);

  const updatedPosts = posts.map((p, i) => {
    if (i !== index) return p;

    const currentLikes = p.likes || 0;

    return {
      ...p,
      likes: isAlreadyLiked
        ? Math.max(0, currentLikes - 1)
        : currentLikes + 1,
    };
  });

  if (isAlreadyLiked) {
    newLikedIds.delete(post.id);
  } else {
    newLikedIds.add(post.id);
  }

  setPosts(updatedPosts);
  setLikedPostIds(newLikedIds);

  localStorage.setItem("travelgramPosts", JSON.stringify(updatedPosts));
  localStorage.setItem(
    "travelgramLiked",
    JSON.stringify(Array.from(newLikedIds))
  );
};

  // 📤 SHARE FUNCTION
  const handleShare = (post) => {
    const shareText = `Check out "${post.title}"! 🌍 ${window.location.origin}/post/${post.id}`;

    if (navigator.share) {
      navigator.share({
        title: "TravelGram - " + post.title,
        text: shareText,
      }).catch(() => {});
    } else {
      navigator.clipboard.writeText(shareText);
      alert("Post link copied! Share it anywhere 🎉");
    }
  };

  return (
    <div className="container mt-4">
      <div className="text-center mb-4">
        <h2>✈️ Recommended For You</h2>
        <p className="text-muted">Explore amazing travel stories</p>
      </div>

      <div className="text-center mb-4">
        <button
          className="btn btn-primary btn-lg"
          onClick={() => navigate("/post")}
        >
          ➕ Create Your Story
        </button>
      </div>

      {posts.length === 0 ? (
        <div className="empty-state">
          <div className="empty-state-icon">📸</div>
          <h3>No posts yet</h3>
          <p className="mb-3">Be the first to share your travel story!</p>
          <button
            className="btn btn-primary"
            onClick={() => navigate("/post")}
          >
            Create a Post
          </button>
        </div>
      ) : (
        <div className="row">
          {posts.map((post, i) => (
            <PostCard
              key={post.id}
              post={post}
              index={i}
              onLike={handleLike}
              onShare={handleShare}
            />
          ))}
        </div>
      )}
    </div>
  );
}

export default Home;