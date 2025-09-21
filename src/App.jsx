import { Routes, Route, Link } from "react-router-dom";
import Dashboard from "./pages/Dashboard";
import Home from "./pages/Home";
import Settings from "./pages/Settings";
import "./App.css";

function App() {
  return (
    <div className="app-container">
      {/* Sidebar / Navigation */}
      <nav className="sidebar">
        <h1 className="logo">Admin Panel</h1>
        <ul className="nav-links">
          <li>
            <Link to="/" className="nav-item">
              Home
            </Link>
          </li>
          <li>
            <Link to="/dashboard" className="nav-item">
              Dashboard
            </Link>
          </li>
          <li>
            <Link to="/settings" className="nav-item">
              Settings
            </Link>
          </li>
        </ul>
      </nav>

      {/* Main Content */}
      <main className="main-content">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/settings" element={<Settings />} />
        </Routes>
      </main>
    </div>
  );
}

export default App;
