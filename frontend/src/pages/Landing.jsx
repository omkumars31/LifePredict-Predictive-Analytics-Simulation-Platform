import { useNavigate } from "react-router-dom";

const Landing = () => {
  const navigate = useNavigate();

  return (
    <div className="bg-white text-gray-900">

      {/* HERO */}
      <section
        id="hero"
        className="px-6 md:px-20 pt-32 pb-12 bg-gradient-to-b from-blue-50 to-white"
      >
        <div className="grid md:grid-cols-2 gap-10 items-center">

          <div>
            <h1 className="text-4xl md:text-5xl font-bold leading-tight mb-5">
              Track Your Daily Health. <br />
              <span className="text-blue-600">
                Predict Your Future.
              </span>
            </h1>

            <p className="text-gray-600 text-base md:text-lg mb-8 max-w-md">
              Monitor habits, detect risks early, and unlock AI-powered insights
              to build a smarter, healthier future.
            </p>

            <button
              onClick={() => navigate("/auth")}
              className="bg-gradient-to-r from-blue-600 to-indigo-500 text-white px-6 py-3 rounded-lg shadow-md hover:scale-105 transition"
            >
              Begin Your Health Journey
            </button>
          </div>

          <div className="flex justify-center">
            <img
              src="https://cdni.iconscout.com/illustration/premium/thumb/fitness-app-4487264-3723271.png"
              alt="health app"
              className="w-[65%]"
            />
          </div>

        </div>
      </section>

      {/* FEATURES */}
      <section
        id="features"
        className="px-6 md:px-20 py-14 text-center bg-white"
      >
        <h2 className="text-3xl md:text-4xl font-bold mb-10">
          What LifePredict Helps You Do
        </h2>

        <div className="grid md:grid-cols-4 gap-6">

          <div className="p-6 rounded-xl bg-gradient-to-br from-blue-100 via-white to-blue-50 shadow-sm hover:shadow-md transition">
            <h3 className="font-semibold text-lg mb-2">
              Smart Habit Tracking
            </h3>
            <p className="text-gray-600 text-sm">
              Seamlessly track sleep, steps, diet, hydration.
            </p>
          </div>

          <div className="p-6 rounded-xl bg-gradient-to-br from-indigo-100 via-white to-indigo-50 shadow-sm hover:shadow-md transition">
            <h3 className="font-semibold text-lg mb-2">
              AI Health Analysis
            </h3>
            <p className="text-gray-600 text-sm">
              ML models detect patterns & predict risks.
            </p>
          </div>

          <div className="p-6 rounded-xl bg-gradient-to-br from-purple-100 via-white to-purple-50 shadow-sm hover:shadow-md transition">
            <h3 className="font-semibold text-lg mb-2">
              Personalized Insights
            </h3>
            <p className="text-gray-600 text-sm">
              Actionable recommendations tailored to you.
            </p>
          </div>

          <div className="p-6 rounded-xl bg-gradient-to-br from-pink-100 via-white to-red-50 shadow-sm hover:shadow-md transition">
            <h3 className="font-semibold text-lg mb-2">
              Doctor Alerts
            </h3>
            <p className="text-gray-600 text-sm">
              Instant alerts for abnormal patterns.
            </p>
          </div>

        </div>
      </section>

      {/* HOW IT WORKS */}
      <section
        id="about"
        className="px-6 md:px-20 py-16 text-center bg-blue-50"
      >
        <h2 className="text-3xl md:text-4xl font-bold mb-4">
          How It Works
        </h2>

        <p className="text-gray-600 max-w-2xl mx-auto mb-10 text-sm md:text-base">
          LifePredict helps you move from random checkups to continuous health monitoring — powered by AI and guided by doctors.
        </p>

        <div className="grid md:grid-cols-3 gap-6">

          <div className="bg-white p-6 rounded-xl shadow-sm hover:shadow-md transition">
            <h3 className="text-lg font-semibold mb-2">
              1. Build Your Health Profile
            </h3>
            <p className="text-sm text-gray-600">
              Add your lifestyle, habits, and daily health inputs like BP, sugar, activity and more.
            </p>
          </div>

          <div className="bg-white p-6 rounded-xl shadow-sm hover:shadow-md transition">
            <h3 className="text-lg font-semibold mb-2">
              2. Get AI Health Insights
            </h3>
            <p className="text-sm text-gray-600">
              Our system analyzes your patterns to generate a health score and predict future risks.
            </p>
          </div>

          <div className="bg-white p-6 rounded-xl shadow-sm hover:shadow-md transition">
            <h3 className="text-lg font-semibold mb-2">
              3. Stay Connected with Your Doctor
            </h3>
            <p className="text-sm text-gray-600">
              Doctors monitor your progress, give recommendations, and help you prevent diseases early.
            </p>
          </div>

        </div>
      </section>

      {/* CTA */}
      <section className="px-6 md:px-20 py-16 text-center bg-white">
        <h2 className="text-3xl md:text-4xl font-bold mb-3">
          Small daily habits → Big health impact
        </h2>

        <p className="text-gray-600 mb-6 text-base">
          Start today. Your future self will thank you.
        </p>

        <button
          onClick={() => navigate("/auth")}
          className="bg-gradient-to-r from-blue-600 to-indigo-500 text-white px-6 py-3 rounded-lg shadow-md hover:scale-105 transition"
        >
          Your Health, One Tap Away
        </button>
      </section>

      {/* FOOTER */}
      <footer className="px-6 md:px-20 py-6 text-center bg-gray-50 border-t">
        <p className="text-gray-500 text-sm">
          © 2026 <span className="font-semibold text-blue-600">LifePredict</span>. Built for healthier lives.
        </p>
      </footer>

    </div>
  );
};

export default Landing;