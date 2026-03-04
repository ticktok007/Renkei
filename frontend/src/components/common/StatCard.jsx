import React from "react";
import "./StatCard.css";

const StatCard = ({ icon: Icon, label, value, accent = false, subtitle }) => {
  return (
    <div className={`stat-card ${accent ? "stat-card-accent" : ""}`}>
      <div className="stat-card-header">
        <div className="stat-card-icon">
          {Icon && <Icon size={18} />}
        </div>
        <span className="stat-card-label">{label}</span>
      </div>
      <div className="stat-card-value">{value}</div>
      {subtitle && (
        <div className="stat-card-subtitle">{subtitle}</div>
      )}
    </div>
  );
};

export default StatCard;
