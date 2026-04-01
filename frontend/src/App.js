import { BrowserRouter, Routes, Route } from "react-router-dom";
import "bootstrap/dist/css/bootstrap.min.css";
import "./styles/designSystem.css";
import Login from "./options/login";
import Home from "./options/home";
import Swipe from "./options/swipe";
import About from "./options/about";
import Contact from "./options/contact";
import Navbar from "./options/Navbar";
import Interests from "./options/Interests";
import Post from "./options/Post";
import PostDetail from "./options/PostDetail";

function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/home" element={<Home />} />
        <Route path="/swipe" element={<Swipe />} />
        <Route path="/post" element={<Post />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/interests" element={<Interests />} />
        <Route path="/post/:id" element={<PostDetail />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;