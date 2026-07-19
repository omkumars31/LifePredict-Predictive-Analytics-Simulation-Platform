import { useNavigate, useLocation } from "react-router-dom";

const Sidebar = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const isActive = (path) => location.pathname === path;

  const handleLogout = () => {
    localStorage.clear();
    navigate("/");
  };

  return (
    <div className="fixed left-0 top-0 w-64 h-screen bg-[#0f172a] text-white px-5 py-6 flex flex-col justify-between">

      <div>
        <h1
          onClick={() => navigate("/dashboard")}
          className="text-xl font-semibold text-blue-400 mb-6 cursor-pointer"
        >
          LifePredict
        </h1>

        <div className="flex flex-col gap-2 text-sm">
          {[
            { name: "Dashboard", path: "/dashboard" },
            { name: "Track", path: "/tracker" },
            { name: "Predict", path: "/prediction" },
            { name: "Profile", path: "/profile" },
          ].map((item) => (
            <div
              key={item.path}
              onClick={() => navigate(item.path)}
              className={`cursor-pointer px-3 py-2 rounded-md transition ${
                isActive(item.path)
                  ? "bg-gradient-to-r from-blue-600 to-indigo-600 text-white"
                  : "text-gray-400 hover:text-white hover:bg-white/10"
              }`}
            >
              {item.name}
            </div>
          ))}
        </div>
      </div>

      <button
        onClick={handleLogout}
        className="w-full px-3 py-2 rounded-md bg-red-500/10 text-red-400 hover:bg-red-500 hover:text-white transition"
      >
        Logout
      </button>
    </div>
  );
};

export default Sidebar;