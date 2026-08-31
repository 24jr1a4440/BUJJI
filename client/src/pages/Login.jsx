import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import {
  signInWithPopup,
  RecaptchaVerifier,
  signInWithPhoneNumber,
  signInWithEmailAndPassword,
  sendPasswordResetEmail,
  setPersistence,
  browserLocalPersistence,
  browserSessionPersistence,
} from "firebase/auth";
import { auth, provider } from "../firebase/firebase";
import "../styles/login.css";
import GoogleLoginButton from "../components/GoogleLoginButton";
import EmailPasswordForm from "../components/EmailPasswordForm";
import MobileOtpForm from "../components/MobileOtpForm";

function Login() {
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");
  const [mobileNumber, setMobileNumber] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [otp, setOtp] = useState("");
  const [rememberMe, setRememberMe] = useState(false);
  const [confirmationResult, setConfirmationResult] = useState(null);
  const [resetPasswordMessage, setResetPasswordMessage] = useState("");
  const navigate = useNavigate();

  const clearMessages = () => {
    setError("");
    setResetPasswordMessage("");
  };

  useEffect(() => {
    // Initialize RecaptchaVerifier only once when the component mounts.
    // This avoids creating a new verifier on every OTP request.
    const verifier = new RecaptchaVerifier(auth, "recaptcha-container", {
      size: "invisible",
      callback: () => {
        // reCAPTCHA solved, allow signInWithPhoneNumber.
      },
    });

    window.recaptchaVerifier = verifier;
  }, []);

  const googleLogin = async () => {
    setIsLoading(true);
    clearMessages();
    try {
      await signInWithPopup(auth, provider);
      // On successful login, you might want to save user info to a context
      // and then navigate.
      navigate("/location");
    } catch (error) {
      setError(error.message);
    } finally {
      setIsLoading(false);
    }
  };

  const handleMobileSubmit = async (e) => {
    e.preventDefault();
    clearMessages();
    setIsLoading(true);

    if (!confirmationResult) {
      if (mobileNumber.length !== 10 || !/^\d{10}$/.test(mobileNumber)) {
        setError("Please enter a valid 10-digit mobile number.");
        setIsLoading(false);
        return;
      }

      // Sending OTP
      const appVerifier = window.recaptchaVerifier;
      try {
        const result = await signInWithPhoneNumber(auth, `+91${mobileNumber}`, appVerifier);
        setConfirmationResult(result);
      } catch (err) {
        setError(err.message);
      }
    } else {
      // Verifying OTP
      try {
        await confirmationResult.confirm(otp);
        navigate("/location");
      } catch {
        setError("Invalid OTP. Please try again.");
      }
    }
    setIsLoading(false);
  };

  const handleEmailLogin = async (e) => {
    e.preventDefault();
    clearMessages();
    setIsLoading(true);
    try {
      await setPersistence(
        auth,
        rememberMe ? browserLocalPersistence : browserSessionPersistence
      );
      await signInWithEmailAndPassword(auth, email, password);
      navigate("/location");
    } catch (err) {
      setError(err.message);
    } finally {
      setIsLoading(false);
    }
  };

  const handleForgotPassword = async () => {
    if (!email) {
      setError("Please enter your email address to reset your password.");
      return;
    }
    clearMessages();
    await sendPasswordResetEmail(auth, email);
    setResetPasswordMessage(`Password reset email sent to ${email}.`);
  };

  return (
    <div className="loginPage">
      <div className="leftSide">
        <img
          src="https://images.unsplash.com/photo-1542838132-92c53300491e"
          alt="Groceries"
        />
      </div>

      <div className="rightSide">
        <div className="loginBox">

          <h1>BUJJI</h1>

          <p>Delivering groceries in minutes.</p>

          <GoogleLoginButton onClick={googleLogin} isLoading={isLoading} />

          <div className="divider">
            <span>OR</span>
          </div>

          {/* Email/Password Form */}
          <EmailPasswordForm
            handleEmailLogin={handleEmailLogin}
            email={email}
            setEmail={setEmail}
            password={password}
            setPassword={setPassword}
            rememberMe={rememberMe}
            setRememberMe={setRememberMe}
            handleForgotPassword={handleForgotPassword}
            isLoading={isLoading}
          />

          <div className="divider">
            <span>OR</span>
          </div>

          {/* Mobile OTP Form */}
          <MobileOtpForm
            handleMobileSubmit={handleMobileSubmit}
            confirmationResult={confirmationResult}
            mobileNumber={mobileNumber}
            setMobileNumber={setMobileNumber}
            otp={otp}
            setOtp={setOtp}
            isLoading={isLoading}
          />

          <div id="recaptcha-container"></div>

          {error && <p className="errorMessage">{error}</p>}
          {resetPasswordMessage && <p className="successMessage">{resetPasswordMessage}</p>}

          <p className="terms">
            By continuing you agree to our Terms & Conditions and Privacy Policy.
          </p>
        </div>
      </div>
    </div>);
}

export default Login;
