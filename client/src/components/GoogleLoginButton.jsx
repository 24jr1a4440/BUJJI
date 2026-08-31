import React from "react";

const GoogleLoginButton = ({ onClick, isLoading }) => (
  <button
    className="googleBtn"
    onClick={onClick}
    disabled={isLoading}
  >
    {isLoading ? "Signing in..." : "Continue with Google"}
  </button>
);

export default GoogleLoginButton;