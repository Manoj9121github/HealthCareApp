import { useState } from "react";
import axios from "axios";

export default function LoginForm() {
  const [formData, setFormData] = useState({
    email: "",
    password: ""
  });
  const [loading, setLoading] = useState(false);
  

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

 const handleSubmit = async (e) => {
  e.preventDefault();
  setLoading(true);

  try {
    const res = await axios.post("http://localhost:5000/login", formData); // correct state
    alert("Login successful! Welcome " + res.data.user.name);

    // Store user info in localStorage
    localStorage.setItem("user", JSON.stringify(res.data.user));

    // Redirect to dashboard or home
    window.location.href = "/";

    // Reset form
    setFormData({ email: "", password: "" });
  } catch (err) {
    alert("Error: " + (err.response?.data?.error || err.message));
  }

  setLoading(false);
};


  return (
    <div className="flex justify-center items-center py-10">
      <form
        onSubmit={handleSubmit}
        className=" shadow-lg rounded-lg p-6 w-full max-w-md"
      >
        <h2 className="text-2xl font-bold text-center text-blue-700 mb-4">
          Login to Healthify
        </h2>

        <div className="mb-4">
          <label className="block text-blue-700 font-semibold mb-1">Email</label>
          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            placeholder="Enter your email"
            className="w-full border rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
            required
          />
        </div>

        <div className="mb-6">
          <label className="block text-blue-700 font-semibold mb-1">Password</label>
          <input
            type="password"
            name="password"
            value={formData.password}
            onChange={handleChange}
            placeholder="Enter your password"
            className="w-full border rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
            required
          />
        </div>

        <button
          type="submit"
          className={`w-full text-white py-2 rounded shadow-md transition ${
            loading ? "bg-blue-300 cursor-not-allowed" : "bg-blue-500 hover:bg-blue-600"
          }`}
          disabled={loading}
        >
          {loading ? "Logging in..." : "Login"}
        </button>

        <p className="text-center text-gray-600 mt-4">
          Not registered yet?{" "}
          <a href="/register" className="text-blue-600 hover:underline">
            Create an account
          </a>
        </p>
      </form>
    </div>
  );
}
