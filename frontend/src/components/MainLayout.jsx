import Sidebar from "./Sidebar";
import { Outlet } from "react-router-dom";

const MainLayout = () => {
  return (
    <div>
      <Sidebar />

      {/* IMPORTANT: margin-left */}
      <div className="ml-64 min-h-screen bg-gray-50">
        <Outlet />
      </div>
    </div>
  );
};

export default MainLayout;