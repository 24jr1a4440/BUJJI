import React from "react";

const MobileOtpForm = ({
  handleMobileSubmit,
  confirmationResult,
  mobileNumber,
  setMobileNumber,
  otp,
  setOtp,
  isLoading,
}) => (
  <form onSubmit={handleMobileSubmit}>
    {!confirmationResult ? (
      <div className="inputGroup">
        <input type="tel" placeholder="Enter Mobile Number" value={mobileNumber} onChange={(e) => setMobileNumber(e.target.value)} disabled={isLoading} required />
        <button type="submit" className="otpBtn" disabled={isLoading}>
          {isLoading ? "..." : "Send OTP"}
        </button>
      </div>
    ) : (
      <div className="inputGroup">
        <input type="text" placeholder="Enter OTP" value={otp} onChange={(e) => setOtp(e.target.value)} disabled={isLoading} required />
        <button type="submit" className="otpBtn" disabled={isLoading}>
          {isLoading ? "..." : "Verify"}
        </button>
      </div>
    )}
  </form>
);

export default MobileOtpForm;