import React from "react";
import "./LoadingState.css";

const LoadingState = ({ message = "Loading..." }) => {
  return (
    <div className="loading-state">
      <div className="loading-state-spinner">
        <div className="loading-state-ring" />
      </div>
      <p className="loading-state-text">{message}</p>
    </div>
  );
};

export default LoadingState;
