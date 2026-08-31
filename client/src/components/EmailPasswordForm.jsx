import React from "react";

const EmailPasswordForm = ({
  handleEmailLogin,
  email,
  setEmail,
  password,
  setPassword,
  rememberMe,
  setRememberMe,
  handleForgotPassword,
  isLoading,
}) => (
  <form onSubmit={handleEmailLogin}>
    <input
      type="email"
      placeholder="Enter Email"
      value={email}
      onChange={(e) => setEmail(e.target.value)}
      disabled={isLoading}
      required
    />
    <input
      type="password"
      placeholder="Enter Password"
      value={password}
      onChange={(e) => setPassword(e.target.value)}
      disabled={isLoading}
      required
    />
    <div className="remember-me-container">
      <input
        type="checkbox"
        id="remember-me"
        checked={rememberMe}
        onChange={(e) => setRememberMe(e.target.checked)}
      />
      <label htmlFor="remember-me">Remember Me</label>
    </div>
    <button type="submit" className="otpBtn" disabled={isLoading}>
      {isLoading ? "Logging in..." : "Login with Email"}
    </button>
    <a href="#" className="forgotPassword" onClick={handleForgotPassword}>
      Forgot Password?
    </a>
  </form>
);

export default EmailPasswordForm;