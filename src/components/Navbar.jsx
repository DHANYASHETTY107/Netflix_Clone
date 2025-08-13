import React, { useContext } from "react";
import { NavLink } from "react-router-dom";
import { ThemeContext } from "../context/ThemeContext";


function Navbar() {
  const { isDarkMode, toggleTheme } = useContext(ThemeContext);

  // Dynamic navbar classes based on theme
  const navClass = isDarkMode ? "navbar-dark bg-dark" : "navbar-light bg-light";

  return (
    <nav className={`navbar navbar-expand-lg ${navClass}`}>
      <div className="container-fluid">
        <NavLink className="navbar-brand" to="/">Netflix Clone</NavLink>

        <div className="collapse navbar-collapse" id="navbarNav">
          <ul className="navbar-nav me-auto">
            <li className="nav-item">
              <NavLink
                to="/"
                className={({ isActive }) => `nav-link${isActive ? " fw-bold" : ""}`}
              >
                Home
              </NavLink>
            </li>
            <li className="nav-item">
              <NavLink
                to="/favorites"
                className={({ isActive }) => `nav-link${isActive ? " fw-bold" : ""}`}
              >
                Favorites
              </NavLink>
            </li>
          </ul>

          <button
            className="btn btn-outline-secondary"
            onClick={toggleTheme}
          >
            {isDarkMode ? "Light Mode" : "Dark Mode"}
          </button>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
