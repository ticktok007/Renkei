import React from "react";
import { NavLink, useLocation } from "react-router-dom";
import {
  LayoutDashboard,
  Network,
  GraduationCap,
  Users,
  Rocket,
  Sparkles,
  ChevronRight,
} from "lucide-react";
import "./Sidebar.css";

const navItems = [
  {
    to: "/dashboard",
    label: "Dashboard",
    icon: LayoutDashboard,
  },
  {
    to: "/graph",
    label: "Graph Intelligence",
    icon: Network,
  },
  {
    to: "/students",
    label: "Students",
    icon: GraduationCap,
  },
  {
    to: "/mentors",
    label: "Mentors",
    icon: Users,
  },
  {
    to: "/startups",
    label: "Startups",
    icon: Rocket,
  },
  {
    to: "/recommendations",
    label: "AI Recommendations",
    icon: Sparkles,
  },
];

const Sidebar = () => {
  const location = useLocation();

  return (
    <aside className="sidebar" role="navigation" aria-label="Main navigation">
      {/* Logo */}
      <div className="sidebar-header">
        <div className="sidebar-logo">
          <div className="sidebar-logo-mark">R</div>
          <div className="sidebar-logo-text">
            <span className="sidebar-logo-name">Renkei</span>
            <span className="sidebar-logo-sub">Innovation Intelligence</span>
          </div>
        </div>
      </div>

      {/* Navigation */}
      <nav className="sidebar-nav">
        <div className="sidebar-nav-label">Navigation</div>
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = location.pathname === item.to;

          return (
            <NavLink
              key={item.to}
              to={item.to}
              className={`sidebar-link ${isActive ? "sidebar-link-active" : ""}`}
            >
              <div className="sidebar-link-icon">
                <Icon size={18} />
              </div>
              <span className="sidebar-link-label">{item.label}</span>
              {isActive && (
                <ChevronRight size={14} className="sidebar-link-arrow" />
              )}
            </NavLink>
          );
        })}
      </nav>

      {/* Footer */}
      <div className="sidebar-footer">
        <div className="sidebar-footer-card">
          <div className="sidebar-footer-dot" />
          <div className="sidebar-footer-info">
            <span className="sidebar-footer-status">System Online</span>
            <span className="sidebar-footer-version">v1.0.0</span>
          </div>
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;
