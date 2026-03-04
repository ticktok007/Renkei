import React from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { Search, Bell, LogOut } from "lucide-react";
import useAuth from "../../hooks/useAuth";
import { generateAvatar } from "../../utils/helpers";
import "./Navbar.css";

const pageTitles = {
  "/dashboard": "Dashboard",
  "/graph": "Graph Intelligence",
  "/students": "Students",
  "/mentors": "Mentors",
  "/startups": "Startups",
  "/recommendations": "AI Recommendations",
};

const Navbar = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { user, logout } = useAuth();

  const currentTitle = pageTitles[location.pathname] || "Renkei";

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <header className="navbar" role="banner">
      <div className="navbar-left">
        <h1 className="navbar-title">{currentTitle}</h1>
      </div>

      <div className="navbar-right">
        {/* Search */}
        <div className="navbar-search">
          <Search size={16} className="navbar-search-icon" />
          <input
            type="text"
            placeholder="Search network..."
            className="navbar-search-input"
            aria-label="Search network"
          />
        </div>

        {/* Notifications */}
        <button
          className="navbar-icon-btn"
          aria-label="Notifications"
          title="Notifications"
        >
          <Bell size={18} />
          <span className="navbar-notification-dot" />
        </button>

        {/* User */}
        <div className="navbar-user">
          <img
            src={generateAvatar(user?.full_name || "User")}
            alt="User avatar"
            className="navbar-avatar"
            crossOrigin="anonymous"
          />
          <div className="navbar-user-info">
            <span className="navbar-user-name">
              {user?.full_name || "Innovator"}
            </span>
            <span className="navbar-user-role">
              {user?.role || "Member"}
            </span>
          </div>
        </div>

        {/* Logout */}
        <button
          className="navbar-logout-btn"
          onClick={handleLogout}
          title="Sign out"
          aria-label="Sign out"
        >
          <LogOut size={16} />
          <span>Sign out</span>
        </button>
      </div>
    </header>
  );
};

export default Navbar;
