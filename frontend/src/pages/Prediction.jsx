import { useEffect, useState } from "react";

const Prediction = () => {
  const [healthScore, setHealthScore] = useState(0);
  const [prediction, setPrediction] = useState("");
  const [risk, setRisk] = useState("");
  const [insights, setInsights] = useState([]);
  const [doctorAdvice, setDoctorAdvice] = useState([]);
  const [explain, setExplain] = useState([]);

  // ---------------- HEALTH SCORE ----------------
  const calculateHealthScore = (data) => {
    let score = 0;

    score += Math.min(data.steps / 8000, 1) * 40;
    score += Math.min(data.sleep / 7, 1) * 30;
    score += Math.min(data.water / 3, 1) * 30;

    return Math.round(score);
  };

  // ---------------- RISK ----------------
  const getRisk = (pred) => {
    if (pred === "poor") return "High";
    if (pred === "average") return "Medium";
    return "Low";
  };

  // ---------------- AI INSIGHTS ----------------
  const generateInsights = (data, score) => {
    let tips = [];

    if (data.steps < 4000) {
      tips.push("Physical activity is below recommended levels.");
    }

    if (data.sleep < 6) {
      tips.push("Sleep duration is insufficient. Aim for 7–8 hours.");
    }

    if (data.water < 2) {
      tips.push("Hydration level is low. Increase water intake.");
    }

    if (score < 50) {
      tips.push("Overall health score indicates poor lifestyle balance.");
    }

    if (tips.length === 0) {
      tips.push("Your daily habits are well maintained.");
    }

    return tips;
  };

  // ---------------- DOCTOR INSIGHTS ----------------
  const getDoctorInsights = (tracker, risk) => {
    let advice = [];

    const bpSys = parseInt(tracker.bp?.split("/")[0]) || 120;

    if (bpSys > 130) {
      advice.push(
        "Elevated blood pressure detected. Reduce sodium intake and monitor regularly."
      );
    }

    if (tracker.sugar > 140) {
      advice.push(
        "High glucose levels observed. Consider dietary regulation and testing."
      );
    }

    if (risk === "High") {
      advice.push("Immediate clinical consultation is recommended.");
      advice.push(
        "Comprehensive blood tests and cardiovascular evaluation advised."
      );
    }

    if (risk === "Medium") {
      advice.push("Monitor key health parameters weekly.");
      advice.push(
        "Focus on improving diet, sleep, and stress management."
      );
    }

    if (risk === "Low") {
      advice.push("No immediate clinical concerns. Maintain current routine.");
    }

    return advice;
  };

  // ---------------- EXPLAINABILITY ----------------
  const explainPrediction = (tracker, score) => {
    let reasons = [];

    if (tracker.steps < 4000) {
      reasons.push(
        "Low physical activity contributed to reduced health score."
      );
    }

    if (tracker.sleep < 6) {
      reasons.push(
        "Insufficient sleep negatively impacted prediction."
      );
    }

    if (tracker.water < 2) {
      reasons.push(
        "Low hydration level affected overall health."
      );
    }

    if (tracker.sugar > 140) {
      reasons.push(
        "Elevated sugar levels increased health risk."
      );
    }

    const bpSys = parseInt(tracker.bp?.split("/")[0]) || 120;
    if (bpSys > 130) {
      reasons.push(
        "High blood pressure influenced risk classification."
      );
    }

    if (score > 80) {
      reasons.push(
        "High health score helped reduce predicted risk."
      );
    }

    return reasons;
  };

  // ---------------- ML API ----------------
  const getPrediction = async (tracker, profile, score) => {
    try {
      const payload = {
        age: profile.age || 25,
        income: 500000,
        health_score: score,
        cholesterol: tracker.sugar || 180,
        blood_pressure_sys:
          parseInt(tracker.bp?.split("/")[0]) || 120,
        gender: profile.gender || "Male",
      };

      const res = await fetch("http://localhost:8000/predict", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
      });

      const data = await res.json();
      return data.prediction;
    } catch (err) {
      console.error(err);
      return "Unavailable";
    }
  };

  // ---------------- MAIN ----------------
  useEffect(() => {
    const userId = localStorage.getItem("userEmail");

    const tracker =
      JSON.parse(localStorage.getItem(`trackerData_${userId}`)) || {};
    const profile =
      JSON.parse(localStorage.getItem(`profile_${userId}`)) || {};

    const score = calculateHealthScore(tracker);
    setHealthScore(score);

    getPrediction(tracker, profile, score).then((pred) => {
      setPrediction(pred);

      const r = getRisk(pred);
      setRisk(r);

      setInsights(generateInsights(tracker, score));
      setDoctorAdvice(getDoctorInsights(tracker, r));
      setExplain(explainPrediction(tracker, score));
    });
  }, []);

  const riskColor =
    risk === "High"
      ? "bg-red-500"
      : risk === "Medium"
      ? "bg-yellow-500"
      : "bg-green-500";

  return (
    <div className="p-6 space-y-6">

      <h1 className="text-2xl font-semibold">Health Prediction</h1>

      {/* HEALTH SCORE (CIRCULAR) */}
      <div className="card flex items-center justify-between">

        <div>
          <p className="text-sm text-gray-500">Health Score</p>
          <h2 className="text-3xl font-bold">{healthScore}</h2>
        </div>

        <div className="relative w-20 h-20">
          <svg className="w-full h-full transform -rotate-90">
            <circle
              cx="40"
              cy="40"
              r="35"
              stroke="#e5e7eb"
              strokeWidth="6"
              fill="none"
            />
            <circle
              cx="40"
              cy="40"
              r="35"
              stroke="#4f46e5"
              strokeWidth="6"
              fill="none"
              strokeDasharray={2 * Math.PI * 35}
              strokeDashoffset={
                2 * Math.PI * 35 * (1 - healthScore / 100)
              }
              strokeLinecap="round"
            />
          </svg>
          <div className="absolute inset-0 flex items-center justify-center text-sm font-semibold">
            {healthScore}%
          </div>
        </div>

      </div>

      {/* RISK + PREDICTION */}
      <div className="grid grid-cols-2 gap-4">

        <div className="card">
          <p className="text-sm text-gray-500 mb-2">Risk Level</p>

          <div className="flex items-center justify-between">
            <span className={`px-3 py-1 rounded text-white ${riskColor}`}>
              {risk}
            </span>

            <div className="text-xs text-gray-400">
              {risk === "High" && "Immediate attention required"}
              {risk === "Medium" && "Moderate risk detected"}
              {risk === "Low" && "Stable condition"}
            </div>
          </div>
        </div>

        <div className="card">
          <p className="text-sm text-gray-500">Prediction</p>
          <p className="text-lg font-semibold">{prediction}</p>
        </div>

      </div>

      {/* AI INSIGHTS */}
      <div className="card">
        <h3 className="font-semibold mb-2">AI Insights</h3>
        <ul className="space-y-2 text-gray-700">
          {insights.map((item, i) => (
            <li key={i}>• {item}</li>
          ))}
        </ul>
      </div>

      {/* EXPLANATION */}
      <div className="card">
        <h3 className="font-semibold mb-2">Prediction Explanation</h3>
        <p className="text-xs text-gray-400 mb-2">
          Key factors influencing the prediction
        </p>
        <ul className="space-y-2 text-gray-700">
          {explain.map((item, i) => (
            <li key={i}>• {item}</li>
          ))}
        </ul>
      </div>

      {/* DOCTOR INSIGHTS */}
      <div className="card border-l-4 border-blue-500">
        <h3 className="font-semibold mb-2">Doctor Insights</h3>
        <p className="text-xs text-gray-400 mb-2">
          Based on clinical guidelines and health parameters
        </p>
        <ul className="space-y-2 text-gray-700">
          {doctorAdvice.map((item, i) => (
            <li key={i}>• {item}</li>
          ))}
        </ul>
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

export default Prediction;