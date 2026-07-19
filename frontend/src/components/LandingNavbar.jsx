import { useNavigate } from "react-router-dom";

const LandingNavbar = () => {
  const navigate = useNavigate();

  // 🔥 scroll function
  const handleScroll = (id) => {
    const section = document.getElementById(id);
    if (section) {
      section.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <div className="flex justify-between items-center px-10 py-5 bg-white shadow-md fixed top-0 w-full z-50">

      {/* LOGO */}
      <h1
        className="text-xl font-bold text-blue-600 cursor-pointer"
        onClick={() => handleScroll("hero")}
      >
        LifePredict
      </h1>

      {/* NAV LINKS */}
      <div className="flex items-center gap-8">
        <span
          onClick={() => handleScroll("hero")}
          className="cursor-pointer hover:text-blue-600 transition"
        >
          Home
        </span>

        <span
          onClick={() => handleScroll("features")}
          className="cursor-pointer hover:text-blue-600 transition"
        >
          Features
        </span>

        <span
          onClick={() => handleScroll("about")}
          className="cursor-pointer hover:text-blue-600 transition"
        >
          About
        </span>

        {/* CTA */}
        <button
          onClick={() => navigate("/auth")}
          className="bg-blue-500 text-white px-5 py-2 rounded-lg hover:bg-blue-600 transition"
        >
          Get Started
        </button>
      </div>
    </div>
  );
};

export default LandingNavbar;