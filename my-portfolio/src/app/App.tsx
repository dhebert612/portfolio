import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { Home } from "../pages/Home";
import { Project } from "../pages/Project";
import { Experience } from "../pages/Experience";
import { Contact } from "../pages/Contact";
import { Navbar } from "../components/NavBar";
import "../style/App.css";

export default function App() {
  return (
    <Router>
      <div className="app-container">
        <div className="app-content">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/projects" element={<Project />} />
            <Route path="/experience" element={<Experience />} />
            <Route path="/contact" element={<Contact />} />
          </Routes>
        </div>
        <Navbar />
      </div>
    </Router>
  );
}
