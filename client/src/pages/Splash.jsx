import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import "../styles/splash.css";

function Splash() {
  const navigate = useNavigate();
  const { currentUser, loading } = useAuth();

  useEffect(() => {
    // Wait until the auth state is loaded
    if (!loading) {
      const timer = setTimeout(() => {
        navigate(currentUser ? "/home" : "/login");
      }, 1500); // Keep splash for 1.5s for branding

      return () => clearTimeout(timer);
    }
  }, [loading, currentUser, navigate]);

  return (
    <div className="splash">
      <div className="circle">
        <img
          src="https://cdn-icons-png.flaticon.com/512/3081/3081559.png"
          alt="QuickMart"
        />
      </div>

      <h1>QuickMart</h1>
      <p>Groceries Delivered in Minutes</p>
    </div>
  );
}

export default Splash;
