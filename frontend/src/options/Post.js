import { useState } from "react";
import { useNavigate } from "react-router-dom";

function Post() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    title: "",
    description: "",
    location: "",
    image: "https://source.unsplash.com/400x300/?travel",
  });

  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState({});

  // Generate unique post ID
  const generatePostId = () => {
    return `post_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
  };

  // Validate form
  const validateForm = () => {
    const newErrors = {};
    if (!formData.title.trim()) newErrors.title = "Title is required";
    if (!formData.description.trim())
      newErrors.description = "Description is required";
    if (formData.description.trim().length < 10)
      newErrors.description = "Description must be at least 10 characters";
    return newErrors;
  };

  // Handle input change
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
    // Clear error for this field
    setErrors((prev) => ({
      ...prev,
      [name]: "",
    }));
  };

  // Handle image change
  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setFormData((prev) => ({
          ...prev,
          image: reader.result,
        }));
      };
      reader.readAsDataURL(file);
    }
  };

  // Handle submit
  const handlePost = async (e) => {
    e.preventDefault();
    setLoading(true);

    const validationErrors = validateForm();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setLoading(false);
      return;
    }

    try {
      const newPost = {
        id: generatePostId(),
        title: formData.title.trim(),
        description: formData.description.trim(),
        location: formData.location.trim() || "Unknown Location",
        image: formData.image,
        likes: 0,
        comments: [],
        createdAt: new Date().toISOString(),
      };

      // Get existing posts
      const existing = JSON.parse(localStorage.getItem("travelgramPosts")) || [];

      // Save new post at beginning
      localStorage.setItem(
        "travelgramPosts",
        JSON.stringify([newPost, ...existing])
      );

      // Reset form
      setFormData({
        title: "",
        description: "",
        location: "",
        image: "https://source.unsplash.com/400x300/?travel",
      });

      alert("🎉 Post created successfully!");
      navigate("/home");
    } catch (error) {
      alert("Error creating post. Please try again.");
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const imagePreviewSize = "100px";

  return (
    <div className="container mt-5">
      <div className="row justify-content-center">
        <div className="col-md-6">
          <div className="card p-5 shadow">
            <h2 className="text-center mb-4">✍️ Create Your Travel Story</h2>

            <form onSubmit={handlePost}>
              {/* Title Input */}
              <div className="mb-3">
                <label className="form-label fw-bold">Title</label>
                <input
                  type="text"
                  className={`form-control ${errors.title ? "is-invalid" : ""}`}
                  placeholder="e.g., Amazing Sunset in Bali"
                  name="title"
                  value={formData.title}
                  onChange={handleChange}
                  disabled={loading}
                />
                {errors.title && (
                  <div className="invalid-feedback d-block">{errors.title}</div>
                )}
              </div>

              {/* Location Input */}
              <div className="mb-3">
                <label className="form-label fw-bold">Location (Optional)</label>
                <input
                  type="text"
                  className="form-control"
                  placeholder="e.g., Bali, Indonesia"
                  name="location"
                  value={formData.location}
                  onChange={handleChange}
                  disabled={loading}
                />
              </div>

              {/* Description Input */}
              <div className="mb-3">
                <label className="form-label fw-bold">Description</label>
                <textarea
                  className={`form-control ${
                    errors.description ? "is-invalid" : ""
                  }`}
                  placeholder="Share your travel experience... (min 10 characters)"
                  rows="5"
                  name="description"
                  value={formData.description}
                  onChange={handleChange}
                  disabled={loading}
                />
                <small className="text-muted">
                  {formData.description.length} characters
                </small>
                {errors.description && (
                  <div className="invalid-feedback d-block">
                    {errors.description}
                  </div>
                )}
              </div>

              {/* Image Input */}
              <div className="mb-3">
                <label className="form-label fw-bold">Image</label>
                <div className="input-group mb-2">
                  <input
                    type="file"
                    className="form-control"
                    accept="image/*"
                    onChange={handleImageChange}
                    disabled={loading}
                  />
                </div>
                <small className="text-muted">
                  Or use a random travel image from Unsplash
                </small>

                {/* Image Preview */}
                {formData.image && (
                  <div className="mt-3">
                    <p className="form-label fw-bold">Preview:</p>
                    <img
                      src={formData.image}
                      alt="Preview"
                      style={{
                        maxWidth: "100%",
                        maxHeight: "250px",
                        borderRadius: "8px",
                        objectFit: "cover",
                      }}
                      onError={(e) => {
                        e.target.src =
                          "https://via.placeholder.com/400x300?text=Travel+Blog";
                      }}
                    />
                  </div>
                )}
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                className="btn btn-success w-100 btn-lg"
                disabled={loading}
              >
                {loading ? "🔄 Creating..." : "🚀 Create Post"}
              </button>

              {/* Cancel Button */}
              <button
                type="button"
                className="btn btn-outline-secondary w-100 mt-2"
                onClick={() => navigate("/home")}
                disabled={loading}
              >
                Cancel
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Post;