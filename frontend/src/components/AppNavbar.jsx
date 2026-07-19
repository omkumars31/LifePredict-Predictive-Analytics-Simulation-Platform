import { useNavigate, useLocation } from "react-router-dom";

const AppNavbar = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const handleLogout = () => {
    localStorage.clear();
    navigate("/auth");
  };

  const linkClass = (path) =>
    `cursor-pointer transition ${
      location.pathname === path
        ? "text-blue-600 font-semibold"
        : "text-gray-600 hover:text-blue-600"
    }`;

  return (
    <div className="flex justify-between items-center px-10 py-4 bg-white border-b border-gray-200 shadow-sm">

      {/* LOGO */}
      <h1
        className="text-xl font-bold text-blue-600 cursor-pointer"
        onClick={() => navigate("/dashboard")}
      >
        LifePredict
      </h1>

      {/* NAV LINKS */}
      <div className="flex items-center gap-8 text-sm">

        <span onClick={() => navigate("/dashboard")} className={linkClass("/dashboard")}>
          Dashboard
        </span>

        <span onClick={() => navigate("/tracker")} className={linkClass("/tracker")}>
          Track
        </span>

        <span onClick={() => navigate("/prediction")} className={linkClass("/prediction")}>
          Predict
        </span>

        <span onClick={() => navigate("/profile")} className={linkClass("/profile")}>
          Profile
        </span>

        {/* LOGOUT */}
        <button
          onClick={handleLogout}
          className="bg-red-500 text-white px-4 py-2 rounded-lg hover:bg-red-600 transition"
        >
          Logout
        </button>

      </div>
    </div>
  );
};

export default AppNavbar;