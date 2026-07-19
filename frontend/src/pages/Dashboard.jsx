import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

const Dashboard = () => {
  const navigate = useNavigate();

  const [user, setUser] = useState(null);
  const [userData, setUserData] = useState([]);
  const [todayData, setTodayData] = useState(null);

  // ✅ CLEAN + FINAL useEffect (ONLY ONE)
  useEffect(() => {
  const loadData = async () => {
    const currentUser = JSON.parse(localStorage.getItem("user"));
    if (!currentUser) return;

    // PROFILE
    const resUser = await fetch(
      `http://localhost:5050/api/profile/${currentUser._id}`
    );
    const userDataRes = await resUser.json();

    if (!userDataRes.profileCompleted) {
      alert("⚠️ Please complete your profile first");
      navigate("/profile");
      return;
    }

    setUser(userDataRes);

    // TRACKER DATA (TODAY)
    const today = new Date().toISOString().split("T")[0];

    const res = await fetch(
      `http://localhost:5050/api/tracker/${currentUser._id}/${today}`
    );

    const tracker = await res.json();

    setTodayData(tracker);
    setUserData(tracker ? [tracker] : []);
  };

  loadData();
}, []);

  const firstName = user?.name?.split(" ")[0] || "User";

  const steps = todayData?.steps || 0;
  const sleep = todayData?.sleep || 0;
  const water = todayData?.water || 0;

  // ✅ HEALTH SCORE

  const healthScore = todayData
    ? Math.round(
        Math.min(steps / 8000, 1) * 40 +
          Math.min(sleep / 7, 1) * 30 +
          Math.min(water / 3, 1) * 30
      )
    : 0;

  // ✅ STREAK
  const getStreak = () => {
    let streak = 0;
    let d = new Date();

    while (true) {
      const dateStr = d.toISOString().split("T")[0];
      const found = userData.some((x) => x.date === dateStr);
      if (!found) break;
      streak++;
      d.setDate(d.getDate() - 1);
    }

    return streak;
  };

  const streak = getStreak();

  // ✅ AI INSIGHTS
  const getInsights = () => {
  if (!todayData)
    return [
      "Start tracking your daily habits to receive personalized insights ",
    ];
  let tips = [];
  // Steps
  if (steps < 4000) {
    tips.push("Low activity detected Increase your daily steps.");
  } else if (steps > 8000) {
    tips.push("Great job staying active!");
  }
  // Sleep
  if (sleep < 6) {
    tips.push("You are sleep deprived Aim for 7-8 hours.");
  } else if (sleep >= 7) {
    tips.push("Good sleep pattern maintained ");
  }
  // Water
  if (water < 2) {
    tips.push("Hydration is low Drink more water.");
  } else {
    tips.push("Well hydrated! Keep it up");
  }
  // Health Score based insight
  if (healthScore < 50) {
    tips.push("Overall health score is low Focus on improving habits.");
  } else if (healthScore > 80) {
    tips.push("Excellent health score! Maintain this consistency.");
  }
  return tips;
};

  const insights = getInsights();

  // ✅ GRAPH DATA
  const last7Days = Array.from({ length: 7 }).map((_, i) => {
    const d = new Date();
    d.setDate(d.getDate() - (6 - i));

    const dateStr = d.toISOString().split("T")[0];
    const entry = userData.find((e) => e.date === dateStr);

    return {
      day: d.toLocaleDateString("en-US", { weekday: "short" }),
      steps: entry?.steps || 0,
    };
  });

  // ✅ CALENDAR
  const calendar = (() => {
    const today = new Date();
    const year = today.getFullYear();
    const month = today.getMonth();

    const totalDays = new Date(year, month + 1, 0).getDate();

    return Array.from({ length: totalDays }, (_, i) => {
      const day = i + 1;

      const dateStr = new Date(year, month, day)
        .toLocaleDateString("en-CA");

      const active = userData.some((d) => d.date === dateStr);

      return {
        day,
        active,
        isToday: day === today.getDate(),
      };
    });
  })();

  return (
    <div className="p-6">

      {/* HEADER */}
      <div className="flex justify-between mb-6">
        <div>
          <h1 className="text-2xl font-semibold">
            Welcome, {firstName}
          </h1>
          <p className="text-gray-500 text-sm">
            Today's health summary
          </p>
        </div>

        <button
          onClick={() => navigate("/tracker")}
          className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700"
        >
          Add Data
        </button>
      </div>

      {/* HEALTH SCORE */}
      <div className="bg-gradient-to-r from-green-400 to-blue-500 p-6 rounded-xl text-white mb-6 shadow">
        <h2 className="text-sm opacity-90">Health Score</h2>
        <h1 className="text-4xl font-bold">{healthScore}</h1>
        <p className="text-sm">{streak} day streak</p>
      </div>

      {/* WARNING */}
      {!todayData && (
        <div className="bg-yellow-100 text-yellow-800 p-3 rounded mb-6 text-sm">
          You have not logged today's data yet.
        </div>
      )}

      {/* STATS */}
      <div className="grid grid-cols-3 gap-4 mb-6">
        <StatCard title="Steps" value={steps || "--"} />
        <StatCard title="Sleep" value={sleep ? `${sleep} hrs` : "--"} />
        <StatCard title="Water" value={water ? `${water} L` : "--"} />
      </div>

      <div className="grid grid-cols-3 gap-6">

        {/* LEFT */}
        <div className="col-span-2 space-y-6">

          <div className="card">
            <h3 className="font-semibold mb-2">Appointments</h3>
            <p className="text-gray-600">
              {todayData?.appointment || "No upcoming appointments"}
            </p>
          </div>

          <div className="card">
            <h3 className="font-semibold mb-2">Weekly Activity</h3>
            <ResponsiveContainer width="100%" height={200}>
              <LineChart data={last7Days}>
                <XAxis dataKey="day" />
                <YAxis />
                <Tooltip />
                <Line dataKey="steps" stroke="#6366f1" strokeWidth={2} />
              </LineChart>
            </ResponsiveContainer>
          </div>

          <div className="card">
            <h3 className="font-semibold mb-1">AI Insights</h3>
<p className="text-xs text-gray-400 mb-2">
  Personalized recommendations based on your daily activity
</p>
            <ul className="space-y-2 text-gray-600">
  {insights.map((item, index) => (
    <li key={index}>• {item}</li>
  ))}
</ul>
          </div>

        </div>

        {/* RIGHT */}
        <div className="space-y-6">

          <div className="card">
            <h3 className="font-semibold">Stay Consistent</h3>
            <p className="text-sm text-gray-500 mb-2">
              Track your daily habits regularly
            </p>
            <button
              onClick={() => navigate("/tracker")}
              className="bg-blue-500 text-white px-3 py-1 rounded"
            >
              Add Data
            </button>
          </div>

          <div className="card">
            <h3 className="font-semibold mb-2"> Activity Calendar </h3>
            <p className="text-xs text-gray-500 mb-2">
              {new Date().toLocaleString("default", {
                month: "long",
                year: "numeric",
              })}
            </p>

            <div className="grid grid-cols-7 gap-2 text-center text-sm">
              {calendar.map((d, i) => (
                <div
                  key={i}
                  className={`p-2 rounded transition-all
                  ${d.active ? "bg-green-500 text-white font-semibold" : "bg-gray-200 text-gray-700"}
                  ${d.isToday ? "ring-2 ring-blue-500 scale-105" : ""}
                  `}
                >
                  {d.day}
                </div>
              ))}
            </div>
          </div>

        </div>
      </div>

      <style>{`
        .card {
          background: white;
          padding: 16px;
          border-radius: 12px;
          box-shadow: 0 5px 15px rgba(0,0,0,0.05);
        }
      `}</style>
    </div>
  );
};

const StatCard = ({ title, value }) => (
  <div className="bg-white p-4 rounded shadow text-center">
    <p className="text-gray-500 text-sm">{title}</p>
    <h2 className="text-lg font-semibold">{value}</h2>
  </div>
);

export default Dashboard;
