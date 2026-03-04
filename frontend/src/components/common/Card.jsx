import React from "react";
import "./Card.css";

const Card = ({
  children,
  className = "",
  onClick,
  hover = false,
  padding = true,
}) => {
  return (
    <div
      onClick={onClick}
      className={`rk-card ${hover ? "rk-card-interactive" : ""} ${!padding ? "rk-card-no-pad" : ""} ${className}`}
      role={onClick ? "button" : undefined}
      tabIndex={onClick ? 0 : undefined}
    >
      {children}
    </div>
  );
};

export default Card;
