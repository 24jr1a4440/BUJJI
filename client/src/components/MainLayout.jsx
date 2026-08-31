import { Outlet } from "react-router-dom";
import Navbar from "./Navbar";
import Notification from "./Notification";
import { useNotification } from "../context/NotificationContext";

function MainLayout() {
  const { notification, notificationType } = useNotification();
  return (
    <div>
      <main style={{ paddingBottom: "80px" }}>
        <Outlet />
      </main>
      <Notification message={notification} type={notificationType} />
      <Navbar />
    </div>
  );
}

export default MainLayout;