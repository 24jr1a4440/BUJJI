import { useNavigate } from "react-router-dom";
import { signInWithPopup } from "firebase/auth";
import { auth, provider } from "../firebase/firebase";
import "../styles/login.css";

function Login() {
  const navigate = useNavigate();

  const googleLogin = async () => {
    try {
      const result = await signInWithPopup(auth, provider);

      console.log(result.user);

      navigate("/location");

    } catch (error) {
      console.error(error);
      alert(error.message);
    }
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

          <button
            className="googleBtn"
            onClick={googleLogin}
          >
            Continue with Google
          </button>

          <div className="divider">
            <span>OR</span>
          </div>

          <input
            type="text"
            placeholder="Enter Mobile Number"
          />

          <button className="otpBtn">
            Continue
          </button>

          <p className="terms">
            By continuing you agree to our Terms & Conditions and Privacy Policy.
          </p>

        </div>
      </div>
    </div>
  );
}

export default Login;