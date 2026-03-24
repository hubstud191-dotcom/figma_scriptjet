import { useState } from "react";
import axios from "../api/axios";
import { Link, useNavigate } from "react-router-dom";

export default function Register() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
  });

  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const { data } = await axios.post("/auth/register", form);
      localStorage.setItem("user", JSON.stringify(data));
      navigate("/");
    } catch (error) {
      alert(error.response?.data?.message || "Registration failed");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#f4f6fb]">
      <div className="bg-white p-10 rounded-2xl shadow-lg w-[400px] text-center">
        <div className="mb-6">
          <div className="w-10 h-10 bg-indigo-500 rounded-full mx-auto mb-4"></div>
          <h2 className="text-xl font-semibold">
            Get Started with <span className="text-indigo-600">Metrix</span>
          </h2>
          <p className="text-gray-500 text-sm">Create your free account</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <input
            type="text"
            placeholder="Your Full Name"
            required
            className="w-full px-4 py-3 rounded-lg bg-gray-100 outline-none"
            onChange={(e) => setForm({ ...form, name: e.target.value })}
          />

          <input
            type="email"
            placeholder="Your Email Address"
            required
            className="w-full px-4 py-3 rounded-lg bg-gray-100 outline-none"
            onChange={(e) => setForm({ ...form, email: e.target.value })}
          />

          <input
            type="password"
            placeholder="Create a Strong Password"
            required
            className="w-full px-4 py-3 rounded-lg bg-gray-100 outline-none"
            onChange={(e) => setForm({ ...form, password: e.target.value })}
          />

          <button className="w-full bg-indigo-600 text-white py-3 rounded-lg hover:bg-indigo-700 transition">
            Register
          </button>
        </form>

        <p className="text-sm mt-4">
          Already have an account?{" "}
          <Link to="/" className="text-indigo-600">
            Login
          </Link>
        </p>
      </div>
    </div>
  );
}
