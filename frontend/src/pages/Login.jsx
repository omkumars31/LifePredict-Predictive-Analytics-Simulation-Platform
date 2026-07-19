import { useNavigate, useSearchParams } from "react-router-dom";
import { useState, useEffect } from "react";
import { Eye, EyeOff } from "lucide-react";

const Login = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();

  const role = searchParams.get("role") || "user";
  const [isSignup, setIsSignup] = useState(false);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: ""
  });

  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);

  // ✅ FIX: Page load pe form reset (no autofill)
  useEffect(() => {
    setFormData({
      name: "",
      email: "",
      password: "",
      confirmPassword: ""
    });
  }, []);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
  e.preventDefault();
  setLoading(true);

  try {   // 👈 YAHI ADD KAR

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.email)) {
      alert("Enter a valid email");
      return;
    }

    if (isSignup) {
      if (formData.password !== formData.confirmPassword) {
        alert("Passwords do not match");
        return;
      }

      const res = await fetch("http://localhost:5050/api/auth/signup", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          password: formData.password
        })
      });

      const data = await res.json();

      if (!res.ok) {
        alert(data.msg);
        return;
      }

      alert("Account created, please login");
      setIsSignup(false);

    } else {

      const res = await fetch("http://localhost:5050/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email: formData.email,
          password: formData.password
        })
      });

      const data = await res.json();

      if (!res.ok) {
        alert(data.msg);
        return;
      }

      localStorage.setItem("token", data.token);
      localStorage.setItem("user", JSON.stringify(data.user));

      navigate("/dashboard");
    }

  } catch (err) {
    alert("Server error"); // 👈 ERROR HANDLE
  } finally {
    setLoading(false); // 👈 🔥 YEH SABSE IMPORTANT LINE
  }
};

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-[#0f172a] via-[#1e293b] to-[#0b1220] px-4">

      <div className="w-full max-w-md bg-white/10 backdrop-blur-xl border border-white/20 rounded-2xl shadow-2xl p-8">

        <div className="text-center mb-6">
          <h1 className="text-3xl font-bold text-white mb-2">
            {isSignup
              ? "Create Account"
              : role === "doctor"
              ? "Doctor Login"
              : "User Login"}
          </h1>

          <p className="text-gray-300 text-sm">
            {isSignup
              ? "Start your AI-powered health journey"
              : "Enter your credentials to continue"}
          </p>
        </div>

        {/* ✅ FIX: autocomplete OFF */}
        <form onSubmit={handleSubmit} autoComplete="off" className="space-y-4">

          {isSignup && (
            <input
              type="text"
              name="name"
              value={formData.name}
              placeholder="Enter your name"
              autoComplete="off"
              className="w-full px-4 py-2.5 rounded-lg bg-white/10 border border-white/20 text-white text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
              onChange={handleChange}
              required
            />
          )}

          <input
            type="email"
            name="email"
            value={formData.email}
            placeholder="Enter your email"
            autoComplete="new-email"
            className="w-full px-4 py-2.5 rounded-lg bg-white/10 border border-white/20 text-white text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            onChange={handleChange}
            required
          />

          <div className="relative">
            <input
              type={showPassword ? "text" : "password"}
              name="password"
              value={formData.password}
              placeholder="Enter password"
              autoComplete="new-password"
              className="w-full px-4 py-2.5 pr-10 rounded-lg bg-white/10 border border-white/20 text-white text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
              onChange={handleChange}
              required
            />

            <div
              className="absolute right-3 top-2.5 cursor-pointer text-gray-300"
              onClick={() => setShowPassword(!showPassword)}
            >
              {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
            </div>
          </div>

          {isSignup && (
            <input
              type="password"
              name="confirmPassword"
              value={formData.confirmPassword}
              placeholder="Confirm password"
              autoComplete="new-password"
              className="w-full px-4 py-2.5 rounded-lg bg-white/10 border border-white/20 text-white text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
              onChange={handleChange}
              required
            />
          )}

          <button
  type="submit"
  disabled={loading}
  className={`w-full py-2.5 rounded-lg font-medium text-sm transition ${
    role === "doctor"
      ? "bg-green-500 hover:bg-green-600"
      : "bg-blue-500 hover:bg-blue-600"
  } ${loading ? "opacity-50 cursor-not-allowed" : ""}`}
>
  {loading
    ? "Please wait..."
    : isSignup
    ? "Create Account"
    : "Login"}
</button>
        </form>

        <p className="text-center text-gray-400 mt-5 text-sm">
          {isSignup ? "Already have an account?" : "Not registered yet?"}
          <span
            onClick={() => setIsSignup(!isSignup)}
            className="ml-1 text-blue-400 cursor-pointer"
          >
            {isSignup ? "Login" : "Create Account"}
          </span>
        </p>

        <p className="text-center text-gray-400 mt-2 text-sm">
          {role === "doctor" ? "Continue as User?" : "Continue as Doctor?"}
          <span
            onClick={() =>
              navigate(`/login?role=${role === "doctor" ? "user" : "doctor"}`)
            }
            className="ml-1 text-green-400 cursor-pointer"
          >
            Switch
          </span>
        </p>

        <button
          onClick={() => navigate("/auth")}
          className="w-full py-2 rounded-md font-medium text-sm text-white 
          border border-white/20 
          hover:bg-white/20 
          transition duration-300 mt-4"
        >
          ← Go Back
        </button>

      </div>
    </div>
  );
};

export default Login;