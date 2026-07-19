import { useState, useEffect } from "react";
import Sidebar from "../components/Sidebar";

const Profile = () => {
  const defaultData = {
    name: "",
    email: "",
    gender: "",
    dob: "",

    height: "",
    heightUnit: "cm",
    feet: "",
    inches: "",
    weight: "",
    bloodGroup: "",

    smoking: "",
    alcohol: "",
    workType: "",
    exercise: "",

    familyHistory: "",
    conditions: "",
    stress: "",
    sleepQuality: "",
  };

  const [data, setData] = useState(defaultData);
  const [editMode, setEditMode] = useState(false);

  useEffect(() => {
  const loadProfile = async () => {
    const user = JSON.parse(localStorage.getItem("user"));
    if (!user) return;

    const res = await fetch(`http://localhost:5050/api/profile/${user._id}`);
    const data = await res.json();

    setData(data);
  };

  loadProfile();
}, []);

  const handleChange = (e) => {
    setData({ ...data, [e.target.name]: e.target.value });
  };

  const handleSave = async () => {
  const user = JSON.parse(localStorage.getItem("user"));

  if (!user || !user._id) {
    alert("User not found");
    return;
  }

  const res = await fetch("http://localhost:5050/api/profile/save-profile", {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify({
      userId: user._id,
      ...data,
      height: data.height ? Number(data.height) : undefined,
      weight: data.weight ? Number(data.weight) : undefined
    })
  });

  const updatedUser = await res.json();

  console.log("Saved:", updatedUser);

  alert(" Profile saved successfully");
};


  // AGE
  const calculateAge = () => {
    if (!data.dob) return "-";
    return new Date().getFullYear() - new Date(data.dob).getFullYear();
  };

  // HEIGHT (meters)
  const getHeightMeters = () => {
    if (data.heightUnit === "cm") return data.height / 100;
    const totalInches = data.feet * 12 + Number(data.inches || 0);
    return totalInches * 0.0254;
  };

  // BMI
  const calculateBMI = () => {
    const h = getHeightMeters();
    if (!h || !data.weight) return null;
    return data.weight / (h * h);
  };

  const bmi = calculateBMI();

  const getBMIDetails = () => {
    if (!bmi) return { value: "-", label: "", color: "" };

    const val = bmi.toFixed(1);

    if (bmi < 18.5)
      return { value: val, label: "Underweight", color: "bg-blue-500" };

    if (bmi < 25)
      return { value: val, label: "Normal", color: "bg-green-500" };

    if (bmi < 30)
      return { value: val, label: "Overweight", color: "bg-yellow-500" };

    return { value: val, label: "Obese", color: "bg-red-500" };
  };

  const bmiData = getBMIDetails();

  return (
    <div className="flex">
      <Sidebar />

      <div className="flex-1 min-h-screen bg-gradient-to-br from-[#0f172a] via-[#1e293b] to-[#020617] p-6 flex justify-center">
        <div className="w-full max-w-4xl p-6 rounded-3xl backdrop-blur-lg bg-white/10 border border-white/20 shadow-2xl">

          {/* HEADER */}
          <div className="flex justify-between items-center mb-8">
            <h1 className="text-2xl font-bold text-white">My Profile</h1>

            <button
              onClick={() => setEditMode(!editMode)}
              className="bg-gradient-to-r from-blue-500 to-indigo-500 px-4 py-2 rounded-xl text-white"
            >
              {editMode ? "Cancel" : "Edit Profile"}
            </button>
          </div>

          {/* ACCOUNT */}
          <Section title="Account Info">
            <Input label="Name" name="name" value={data.name} edit={editMode} onChange={handleChange} />
            <Input label="Email" name="email" value={data.email} edit={editMode} onChange={handleChange} />

            <Select label="Gender" name="gender" value={data.gender} edit={editMode} onChange={handleChange}
              options={["Male", "Female", "Other"]} />

            <Input label="DOB" name="dob" type="date" value={data.dob} edit={editMode} onChange={handleChange} />
            <Display label="Age" value={calculateAge()} />
          </Section>

          {/* BODY */}
          <Section title="Body Metrics">

            {/* HEIGHT FIXED */}
            <div className="col-span-2">
              <label className="text-xs text-gray-400">Height</label>

              {editMode ? (
                <>
                  <div className="flex gap-2 mt-1 mb-2">
                    <button
                      onClick={() => setData({ ...data, heightUnit: "cm" })}
                      className={`px-3 py-1 rounded-lg ${
                        data.heightUnit === "cm"
                          ? "bg-blue-500 text-white"
                          : "bg-white/10 text-gray-300"
                      }`}
                    >
                      cm
                    </button>

                    <button
                      onClick={() => setData({ ...data, heightUnit: "ft" })}
                      className={`px-3 py-1 rounded-lg ${
                        data.heightUnit === "ft"
                          ? "bg-blue-500 text-white"
                          : "bg-white/10 text-gray-300"
                      }`}
                    >
                      ft-in
                    </button>
                  </div>

                  {data.heightUnit === "cm" ? (
                    <input
                      type="number"
                      name="height"
                      value={data.height}
                      onChange={handleChange}
                      className="w-full p-2 rounded-lg bg-white/10 text-white border border-white/20"
                    />
                  ) : (
                    <div className="flex gap-2">
                      <input
                        type="number"
                        name="feet"
                        value={data.feet}
                        onChange={handleChange}
                        className="w-1/2 p-2 rounded-lg bg-white/10 text-white border border-white/20"
                      />
                      <input
                        type="number"
                        name="inches"
                        value={data.inches}
                        onChange={handleChange}
                        className="w-1/2 p-2 rounded-lg bg-white/10 text-white border border-white/20"
                      />
                    </div>
                  )}
                </>
              ) : (
                <p className="text-white mt-1">
                  {data.heightUnit === "cm"
                    ? `${data.height || "-"} cm`
                    : data.feet
                    ? `${data.feet}'${data.inches || 0}"`
                    : "-"}
                </p>
              )}
            </div>

            <Input label="Weight (kg)" name="weight" value={data.weight} edit={editMode} onChange={handleChange} />

            <Select label="Blood Group" name="bloodGroup" value={data.bloodGroup} edit={editMode} onChange={handleChange}
              options={["A+", "A-", "B+", "B-", "O+", "O-", "AB+", "AB-"]} />

            {/* BMI BADGE 🔥 */}
            <div>
              <label className="text-xs text-gray-400">BMI</label>
              <div className="flex items-center gap-2 mt-1">
                <span className="text-white font-semibold">
                  {bmiData.value}
                </span>

                {bmiData.label && (
                  <span className={`${bmiData.color} text-white text-xs px-2 py-1 rounded-full`}>
                    {bmiData.label}
                  </span>
                )}
              </div>
            </div>

          </Section>

          {/* LIFESTYLE */}
          <Section title="Lifestyle">
            <Select label="Smoking" name="smoking" value={data.smoking} edit={editMode} onChange={handleChange}
              options={["No", "Occasionally", "Regularly"]} />

            <Select label="Alcohol" name="alcohol" value={data.alcohol} edit={editMode} onChange={handleChange}
              options={["No", "Occasionally", "Regularly"]} />

            <Select label="Work Type" name="workType" value={data.workType} edit={editMode} onChange={handleChange}
              options={["Desk Job", "Active Job", "Mixed"]} />

            <Select label="Exercise" name="exercise" value={data.exercise} edit={editMode} onChange={handleChange}
              options={["0", "1-2", "3-4", "5+"]} />
          </Section>

          {/* HEALTH */}
          <Section title="Health Risk">
            <Select label="Family History" name="familyHistory" value={data.familyHistory} edit={editMode} onChange={handleChange}
              options={["No", "Yes"]} />

            <Input label="Conditions" name="conditions" value={data.conditions} edit={editMode} onChange={handleChange} />

            <Select label="Stress Level" name="stressLevel" value={data.stressLevel} edit={editMode} onChange={handleChange}
              options={["Low", "Medium", "High"]} />

            <Select label="Sleep Quality" name="sleepQuality" value={data.sleepQuality} edit={editMode} onChange={handleChange}
              options={["Good", "Average", "Poor"]} />
          </Section>

          {editMode && (
            <button
              onClick={handleSave}
              className="mt-6 w-full bg-green-500 py-2 rounded-lg text-white"
            >
              Save Changes
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

/* COMPONENTS */

const Section = ({ title, children }) => (
  <div className="mb-6 p-4 rounded-2xl bg-white/5 border border-white/10 grid grid-cols-2 gap-4">
    <h2 className="col-span-2 text-blue-300 font-semibold">{title}</h2>
    {children}
  </div>
);

const Input = ({ label, name, value, edit, onChange, type = "text" }) => (
  <div>
    <label className="text-xs text-gray-400">{label}</label>
    {edit ? (
      <input
        type={type}
        name={name}
        value={value}
        onChange={onChange}
        className="w-full mt-1 p-2 rounded-lg bg-white/10 text-white border border-white/20"
      />
    ) : (
      <p className="text-white">{value || "-"}</p>
    )}
  </div>
);

const Select = ({ label, name, value, edit, onChange, options }) => (
  <div>
    <label className="text-xs text-gray-400">{label}</label>
    {edit ? (
      <select
        name={name}
        value={value}
        onChange={onChange}
        className="w-full mt-1 p-2 rounded-lg bg-white/10 text-white border border-white/20"
      >
        <option value="">Select</option>
        {options.map((opt) => (
          <option key={opt}>{opt}</option>
        ))}
      </select>
    ) : (
      <p className="text-white">{value || "-"}</p>
    )}
  </div>
);

const Display = ({ label, value }) => (
  <div>
    <label className="text-xs text-gray-400">{label}</label>
    <p className="text-green-400 font-semibold">{value}</p>
  </div>
);

export default Profile;