import { Link, useLocation } from "react-router-dom";

function Navbar() {
  const location = useLocation();

  const isActive = (path) => {
    return location.pathname === path ? "active" : "";
  };

  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-dark sticky-top">
      <div className="container-fluid px-3">
        {/* Brand */}
        <Link className="navbar-brand fw-bold fs-5" to="/home">
          ✈️ TravelGram
        </Link>

        {/* Toggler for mobile */}
        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarNav"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        {/* Nav Links */}
        <div className="collapse navbar-collapse" id="navbarNav">
          <div className="navbar-nav ms-auto">
            <Link
              className={`nav-link ${isActive("/home")}`}
              to="/home"
              title="View recommended posts"
            >
              🏠 Home
            </Link>
            <Link
              className={`nav-link ${isActive("/swipe")}`}
              to="/swipe"
              title="Explore travel blogs"
            >
              📱 Explore
            </Link>
            <Link
              className={`nav-link ${isActive("/post")}`}
              to="/post"
              title="Create a new post"
            >
              ➕ Create
            </Link>
            <Link
              className={`nav-link ${isActive("/interests")}`}
              to="/interests"
              title="Manage your interests"
            >
              🎯 Interests
            </Link>
            <Link
              className={`nav-link ${isActive("/about")}`}
              to="/about"
              title="About us"
            >
              ℹ️ About
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;