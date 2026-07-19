import React, { useState, useEffect } from "react";
import Sidebar from "../components/Sidebar";
import MiniGames from "../components/MiniGames";

const today = new Date().toISOString().split("T")[0];

export default function Tracker() {
  const [isEditing, setIsEditing] = useState(true);

  const [form, setForm] = useState({
    date: today,
    stepsType: "exact",
    steps: "",
    stepsRange: "",
    activity: "None",
    sleepType: "exact",
    sleep: "",
    sleepRange: "",
    waterType: "exact",
    water: "",
    waterRange: "",
    bp: "",
    sugar: "",
    mood: "Happy",
    screenTime: "",
    appointment: "",
    reminder: "",
    notes: "",

    // ✅ added
    dietBreakfast: "None",
    dietLunch: "None",
    dietDinner: "None",
  });
  
   const handleChange = (e) => {
  setForm({
    ...form,
    [e.target.name]: e.target.value,
  });
};

const handleSave = async () => {
  try {
    const token = localStorage.getItem("token");
    const user = JSON.parse(localStorage.getItem("user"));

    if (!user || !token) {
      alert("Login again");
      return;
    }

    const today = new Date().toISOString().split("T")[0];

    const res = await fetch("http://localhost:5050/api/tracker/save", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({
  date: today,
  steps: form.steps,
  sleep: form.sleep,
  water: form.water,
  mood: form.mood,
  screenTime: form.screenTime,

  diet: {
    breakfast: form.dietBreakfast,
    lunch: form.dietLunch,
    dinner: form.dietDinner,
  },

  bp: form.bp,
  sugar: form.sugar,
  appointment: form.appointment,
  reminder: form.reminder,
  notes: form.notes,
}),
    });

    const data = await res.json();
    console.log(data);

    if (res.ok) {
      alert("Saved successfully ✅");
    } else {
      alert(data.error || "Server error ❌");
    }
  } catch (err) {
    console.error(err);
    alert("Error saving data ❌");
  }
};

  return (
    <div className="flex">
      <Sidebar />

      <div className="flex-1 p-8 bg-gray-50 min-h-screen">
        <h1 className="text-2xl font-bold mb-1">Daily Tracker</h1>
        <p className="text-gray-500 mb-6">
          Track your daily health habits
        </p>

        <div className="grid grid-cols-3 gap-6">
          {/* LEFT */}
          <div className="col-span-2 space-y-5">

            {/* DATE */}
            <div className="text-sm text-gray-500 mb-1">Today's Date</div>
            <div className="input bg-gray-100 cursor-not-allowed">
              {new Date().toLocaleDateString("en-GB")}
            </div>

            {/* PHYSICAL */}
            <div className="card bg-blue-50">
              <h2 className="section-title text-blue-600">Physical</h2>

              <label>Steps</label>
              <Toggle
                value={form.stepsType}
                onChange={(val) =>
                  setForm({ ...form, stepsType: val })
                }
              />

              <input
                name="steps"
                value={form.steps}
                onChange={handleChange}
                disabled={!isEditing}
                className="input"
              />

              <label className="mt-3 block">Activity</label>
              <select
                name="activity"
                value={form.activity}
                onChange={handleChange}
                disabled={!isEditing}
                className="input"
              >
                <option>None</option>
                <option>Walk</option>
                <option>Run</option>
                <option>Gym</option>
              </select>

              <label className="mt-3">Sleep</label>
              <Toggle
                value={form.sleepType}
                onChange={(val) =>
                  setForm({ ...form, sleepType: val })
                }
              />

              <input
                name="sleep"
                value={form.sleep}
                onChange={handleChange}
                disabled={!isEditing}
                className="input"
              />

              <label className="mt-3">Water</label>
              <Toggle
                value={form.waterType}
                onChange={(val) =>
                  setForm({ ...form, waterType: val })
                }
              />

              <input
                name="water"
                value={form.water}
                onChange={handleChange}
                disabled={!isEditing}
                className="input"
              />
            </div>

            {/* HEALTH */}
            <div className="card bg-red-50">
              <h2 className="section-title text-red-500">Health</h2>

              <label className="block mt-2">Blood Pressure</label>
              <input
                name="bp"
                value={form.bp}
                onChange={handleChange}
                disabled={!isEditing}
                className="input"
              />

              <label className="block mt-3">Sugar Level</label>
              <input
                name="sugar"
                value={form.sugar}
                onChange={handleChange}
                disabled={!isEditing}
                className="input"
              />
            </div>

            {/* LIFESTYLE */}
            <div className="card bg-purple-50">
              <h2 className="section-title text-purple-600">Lifestyle</h2>

              <label className="block mt-2">Mood</label>
              <select
                name="mood"
                value={form.mood}
                onChange={handleChange}
                disabled={!isEditing}
                className="input"
              >
                <option>Happy</option>
                <option>Sad</option>
                <option>Stressed</option>
              </select>

              <label className="block mt-3">Screen Time (hrs)</label>
              <input
                name="screenTime"
                value={form.screenTime}
                onChange={handleChange}
                disabled={!isEditing}
                className="input"
              />

              <label className="block mt-4">Diet</label>

              <div className="grid grid-cols-3 gap-2 mt-2">

                <select
                  name="dietBreakfast"
                  value={form.dietBreakfast}
                  onChange={handleChange}
                  disabled={!isEditing}
                  className="input"
                >
                  <option value="None">Breakfast: None</option>
                  <option value="Light">Breakfast: Light</option>
                  <option value="Heavy">Breakfast: Heavy</option>
                </select>

                <select
                  name="dietLunch"
                  value={form.dietLunch}
                  onChange={handleChange}
                  disabled={!isEditing}
                  className="input"
                >
                  <option value="None">Lunch: None</option>
                  <option value="Light">Lunch: Light</option>
                  <option value="Heavy">Lunch: Heavy</option>
                </select>

                <select
                  name="dietDinner"
                  value={form.dietDinner}
                  onChange={handleChange}
                  disabled={!isEditing}
                  className="input"
                >
                  <option value="None">Dinner: None</option>
                  <option value="Light">Dinner: Light</option>
                  <option value="Heavy">Dinner: Heavy</option>
                </select>

              </div>
            </div>

            {/* PLANNING */}
            <div className="card bg-green-50">
              <h2 className="section-title text-green-600">Planning</h2>

              <label className="block mt-2">Doctor / Time</label>
              <input
                name="appointment"
                value={form.appointment}
                onChange={handleChange}
                disabled={!isEditing}
                className="input"
              />

              <label className="block mt-3">Medicine / Task</label>
              <input
                name="reminder"
                value={form.reminder}
                onChange={handleChange}
                disabled={!isEditing}
                className="input"
              />

              <label className="block mt-3">Notes</label>
              <textarea
                name="notes"
                value={form.notes}
                onChange={handleChange}
                disabled={!isEditing}
                className="input"
              />
            </div>

            {/* BUTTON */}
            <div className="mt-4">
              {isEditing ? (
                <button onClick={handleSave} className="btn-primary">
                  Save Data
                </button>
              ) : (
                <button
                  onClick={() => setIsEditing(true)}
                  className="btn-secondary"
                >
                  Edit Data
                </button>
              )}
            </div>
          </div>

          {/* RIGHT */}
          <div className="space-y-4">
            <MiniGames />
          </div>
        </div>
      </div>
    </div>
  );
}

/* TOGGLE */
const Toggle = ({ value, onChange }) => (
  <div className="flex bg-gray-100 rounded-lg p-1 w-fit mb-2">
    <button
      onClick={() => onChange("exact")}
      className={`px-3 py-1 rounded ${
        value === "exact" ? "bg-white shadow text-blue-600" : ""
      }`}
    >
      Exact
    </button>
    <button
      onClick={() => onChange("range")}
      className={`px-3 py-1 rounded ${
        value === "range" ? "bg-white shadow text-blue-600" : ""
      }`}
    >
      Range
    </button>
  </div>
);

/* STYLES */
const styles = `
.card {
  background: linear-gradient(135deg, #ffffff, #eef2ff);
  padding: 16px;
  border-radius: 14px;
  border: 1px solid rgba(0,0,0,0.06);
  box-shadow: 
    0 6px 18px rgba(0,0,0,0.08),
    0 1px 4px rgba(0,0,0,0.04);
  transition: all 0.25s ease;
}

.card:hover {
  transform: translateY(-2px);
  box-shadow: 
    0 10px 24px rgba(0,0,0,0.10),
    0 2px 6px rgba(0,0,0,0.05);
}

.bg-blue-50 {
  background: linear-gradient(135deg, #dbeafe, #bfdbfe);
  border: 1px solid #93c5fd;
}

.bg-red-50 {
  background: linear-gradient(135deg, #fee2e2, #fecaca);
  border: 1px solid #fca5a5;
}

.bg-purple-50 {
  background: linear-gradient(135deg, #f3e8ff, #e9d5ff);
  border: 1px solid #d8b4fe;
}

.bg-green-50 {
  background: linear-gradient(135deg, #dcfce7, #bbf7d0);
  border: 1px solid #86efac;
}

.input {
  width: 100%;
  padding: 8px;
  border: 1px solid #d1d5db;
  border-radius: 8px;
  margin-top: 5px;
  background: rgba(255,255,255,0.9);
}

.btn-primary {
  background: linear-gradient(to right, #2563eb, #7c3aed);
  color: white;
  padding: 10px 20px;
  border-radius: 12px;
}

.btn-secondary {
  background: #e5e7eb;
  padding: 10px 20px;
  border-radius: 10px;
}
`;

document.head.insertAdjacentHTML("beforeend", `<style>${styles}</style>`);