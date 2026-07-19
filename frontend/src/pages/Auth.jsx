import { useNavigate } from "react-router-dom";

const Auth = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-[#0f172a] via-[#1e293b] to-[#0b1220] px-4">

      {/* MAIN CARD */}
      <div className="w-full max-w-3xl bg-white/10 backdrop-blur-xl border border-white/20 rounded-2xl shadow-2xl p-8">

        {/* HEADING */}
        <div className="text-center mb-10">
          <h1 className="text-3xl md:text-4xl font-bold text-white mb-3">
            Welcome to LifePredict
          </h1>

          <p className="text-white/80 text-sm md:text-base max-w-md mx-auto leading-relaxed">
            Start your journey with personalized insights and intelligent health tracking powered by AI.
          </p>
        </div>

        {/* CARDS */}
        <div className="grid md:grid-cols-2 gap-6 mb-8">

          {/* USER CARD */}
          <div className="p-6 rounded-xl bg-gradient-to-br from-blue-500/20 to-blue-700/10 border border-blue-400/30 shadow-md hover:shadow-blue-500/20 transition duration-300">

            <h2 className="text-xl font-semibold text-white mb-2">
              User
            </h2>

            <p className="text-gray-300 text-sm mb-6">
              Track your health and get AI insights
            </p>

            <button
              onClick={() => navigate("/login?role=user")}
              className="w-full py-2 rounded-md bg-blue-500 hover:bg-blue-600 transition text-sm text-white font-medium"
            >
              Continue as User
            </button>
          </div>

          {/* DOCTOR CARD */}
          <div className="p-6 rounded-xl bg-gradient-to-br from-green-500/20 to-green-700/10 border border-green-400/30 shadow-md hover:shadow-green-500/20 transition duration-300">

            <h2 className="text-xl font-semibold text-white mb-2">
              Doctor
            </h2>

            <p className="text-gray-300 text-sm mb-6">
              Monitor patients and receive alerts
            </p>

            <button
              onClick={() => navigate("/login?role=doctor")}
              className="w-full py-2 rounded-md bg-green-500 hover:bg-green-600 transition text-sm text-white font-medium"
            >
              Continue as Doctor
            </button>
          </div>

        </div>

        {/* 🔥 BACK BUTTON (BOTTOM FULL WIDTH - PREMIUM STYLE) */}
       <button
        onClick={() => navigate(-1)}
        className="w-full py-2 rounded-md font-medium text-sm text-white/80 
       bg-white/10 hover:bg-white/20 
        transition duration-300 mt-2" >
        ← Go Back
       </button>

      </div>
    </div>
  );
};

export default Auth;