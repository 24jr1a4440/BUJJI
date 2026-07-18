import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import "../styles/splash.css";

function Splash() {
  const navigate = useNavigate();

  useEffect(() => {
    const timer = setTimeout(() => {
      navigate("/login");
    }, 3000);

    return () => clearTimeout(timer);
  }, [navigate]);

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
